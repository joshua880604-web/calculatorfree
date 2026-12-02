import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {adsensePublisher,validateAdSense} from './check-adsense-build.mjs';
const {chromium}=await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs');
const terms=JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e','import {glossaryTerms} from "./src/lib/glossary.ts"; console.log(JSON.stringify(glossaryTerms));'],{encoding:'utf8',maxBuffer:16*1024*1024}));
assert.equal(new Set(terms.map(term=>term.slug)).size,terms.length,'Production glossary slugs must be unique');
const sourceNotes=JSON.parse(await fs.readFile('src/lib/source-use-notes.json','utf8'));
const catalog=JSON.parse(await fs.readFile('src/lib/catalog-data.json','utf8'));
const base=process.env.QA_BASE_URL??'http://127.0.0.1:3001',origin=process.env.QA_EXPECT_ORIGIN;
const screenshotDirectory=process.env.QA_OUTPUT_DIR??'/workspace/work/glossary-preview';
const layoutSource=await fs.readFile('src/app/layout.tsx','utf8');
const layoutLoaders=[...layoutSource.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*\/>/g)];
assert.equal(layoutLoaders.length,1,'Review the production layout if its external script configuration changes');
const [loaderTag,expectedAdsURL]=layoutLoaders[0];
validateAdSense('<head>'+loaderTag.replace(/\/>$/,'></script>')+'</head>','Production layout loader');
const configuredAdsURL=new URL(expectedAdsURL),localOrigin=new URL(base).origin;
assert.equal(configuredAdsURL.href,expectedAdsURL,'Production loader URL must be explicit and canonical');
assert.deepEqual([...configuredAdsURL.searchParams],[['client',adsensePublisher]],'Exact production publisher and query');
assert.equal(configuredAdsURL.hash,'');
assert.equal(configuredAdsURL.username+configuredAdsURL.password,'');
const adsenseConfiguration={source:'src/app/layout.tsx',validator:'scripts/check-adsense-build.mjs',url:expectedAdsURL,publisher:adsensePublisher};
// Run the real parser, models and rendering predicate in the existing TS runtime.
// Reading the component's predicate avoids maintaining another field-name list.
const replayInspector=String.raw`
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {calculators,routeFor,runCalculation} from './src/lib/calculators/index.ts';
import {sharedInputs,calculationLink} from './src/lib/sharing.ts';
import {hasShareTools} from './src/lib/share-tools.ts';
import {expansionFieldVisible} from './src/lib/expansion-field-visibility.ts';
import {coastFieldVisible} from './src/lib/coast-household.ts';
import {mortgageInputVisible} from './src/lib/mortgage-inputs.ts';
import {mortgagePmiFieldVisible} from './src/lib/mortgage-pmi.ts';
const request=JSON.parse(process.argv[1]),calc=calculators.find(c=>c.id===request.id);
assert.ok(calc,'Unknown preset calculator: '+request.id);
const url=new URL(request.url),restored=sharedInputs(calc,url.search,url.hash);
assert.ok(restored,'The production parser must restore this preset');
const source=fs.readFileSync('src/components/CalculatorClient.tsx','utf8');
const start='    visible = ',end=',\n    optionalPlanning = ';
assert.equal(source.split(start).length,2,'Calculator visibility expression moved; review the test adapter');
const tail=source.split(start)[1];
assert.equal(tail.split(end).length,2,'Calculator visibility expression changed; review the test adapter');
const expression=tail.split(end)[0];
assert.ok(expression.startsWith('mode.fields.filter('));
const visible=Function('mode','id','values','expansionFieldVisible','coastFieldVisible','mortgageInputVisible','mortgagePmiFieldVisible','return '+expression+';')(
 restored.mode,calc.id,restored.values,expansionFieldVisible,coastFieldVisible,mortgageInputVisible,mortgagePmiFieldVisible);
function typed(value){
 if(value===undefined)return {__qaType:'undefined'};
 if(typeof value==='number'){
  if(!Number.isFinite(value))return {__qaType:String(value)};
  if(Object.is(value,-0))return {__qaType:'negative-zero'};
 }
 if(Array.isArray(value))return value.map(typed);
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,typed(item)]));
 return value;
}
console.log(JSON.stringify({mode:restored.mode.id,values:restored.values,
 fields:restored.mode.fields.map(f=>f.key),visible:visible.map(f=>f.key),
 result:typed(runCalculation(calc.id,restored.mode.id,{...restored.values})),
 shareLink:calculationLink(url.origin,routeFor(calc.id),restored.mode,restored.values,true),
 hasShareTools:hasShareTools(calc.id)}));
`;
function inspectReplay(id,url){
 return JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',replayInspector,JSON.stringify({id,url})],{encoding:'utf8',maxBuffer:16*1024*1024}));
}
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']}),context=await browser.newContext({serviceWorkers:'block'});
const checks=[],errors=[],expectedAdsRequests=[],unexpectedExternalRequests=[],blockedLocalFailures=[],requestLog=[];
function isExpectedAdsRequest(request){
 return request.url()===expectedAdsURL&&request.method()==='GET'&&request.resourceType()==='script';
}
async function trackContext(ctx,label,options={}){
 const entries=new WeakMap();
 function entry(request){
  if(entries.has(request))return entries.get(request);
  const url=new URL(request.url()),classification=url.origin===localOrigin?'local':
   ['data:','blob:'].includes(url.protocol)?'inline':isExpectedAdsRequest(request)?'expectedAds':'unexpectedExternal';
  const item={sequence:requestLog.length+1,context:label,url:request.url(),method:request.method(),resourceType:request.resourceType(),classification};
  entries.set(request,item);requestLog.push(item);
  if(classification==='expectedAds')expectedAdsRequests.push(item);
  if(classification==='unexpectedExternal')unexpectedExternalRequests.push(item);
  return item;
 }
 ctx.on('page',page=>page.on('pageerror',error=>errors.push(error.message)));
 ctx.on('request',entry);
 ctx.on('response',response=>{
  const item=entry(response.request());item.status=response.status();
  if(item.classification==='local'&&response.status()>=400)blockedLocalFailures.push({...item,event:'http-error'});
 });
 ctx.on('requestfailed',request=>{
  const item=entry(request);item.failure=request.failure()?.errorText??'Unknown network failure';
  if(item.classification==='local'){
   if(options.javaScriptEnabled===false&&item.resourceType==='script'&&item.failure==='csp'){
    item.blockedByTestJavaScriptDisabled=true;item.documentURL=request.frame().url();
   }else blockedLocalFailures.push({...item,event:'requestfailed'});
  }
 });
 await ctx.route('**/*',async route=>{
  const item=entry(route.request());
  item.routeAction=item.classification==='local'?'continue':'abort';
  if(item.routeAction==='continue')await route.continue();else await route.abort();
 });
}
await trackContext(context,'javascript');
const page=await context.newPage();
async function localGet(url,options={},expectedStatus=200){
 assert.equal(new URL(url).origin,localOrigin,'API checks must stay local');
 const item={sequence:requestLog.length+1,context:'api',url,method:'GET',resourceType:'api',classification:'local',expectedStatus};
 requestLog.push(item);
 try{
  // APIRequestContext is not intercepted by BrowserContext.route; never follow an unchecked redirect.
  const response=await page.request.get(url,{...options,maxRedirects:0});item.status=response.status();
  if(item.status!==expectedStatus)blockedLocalFailures.push({...item,event:'api-status'});
  return response;
 }catch(error){item.failure=error.message;blockedLocalFailures.push({...item,event:'api-requestfailed'});throw error;}
}
function networkEvidence(){return {adsenseConfiguration,expectedAdsRequests,unexpectedExternalRequests,blockedLocalFailures,requestLog};}
await fs.mkdir(screenshotDirectory,{recursive:true});
async function assertDate(label,paragraph,expected){
 assert.equal(await paragraph.count(),expected?1:0,label+' paragraph must be unique when present');
 if(expected){
  const time=paragraph.locator('time');assert.equal(await time.count(),1,label+' must have one date');
  assert.equal(await time.getAttribute('datetime'),expected,label+' date');
 }
}
try{
 for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:844});
  for(const term of [null,...terms]){
   const path=term?'/glossary/'+term.slug+'/':'/glossary/';
   const response=await page.goto(base+path);assert.equal(response.status(),200,path);
   assert.equal(await page.locator('h1').count(),1);assert.ok(await page.locator('h1').innerText());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' overflow at '+width);
   const robots=await page.locator('meta[name="robots"]').getAttribute('content');assert.equal(robots.includes('noindex'),!origin);
   if(origin)assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),origin+path);
   const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
   assert.equal(schema['@graph'][0]['@type'],term?'DefinedTerm':'DefinedTermSet');
   if(term){
    assert.equal(await page.locator('.glossary-definition').innerText(),term.definition);
    assert.ok((await page.locator('.glossary-example').innerText()).includes(term.example.answer));
    const sourcePage=sourceNotes.pages['glossary:'+term.slug];
    const sourceDate=sourcePage?(sourcePage.updatedOn??sourceNotes.updatedOn):undefined;
    assert.match(term.checkedOn,/^\d{4}-\d{2}-\d{2}$/,'Definition/example check date must be present');
    await assertDate('Source-use notes updated',page.locator('.glossary-sources .source-note-date').filter({hasText:/^Source-use notes updated /}),sourceDate);
    await assertDate('Wording updated',page.locator('.glossary-sources > p.content-date').filter({hasText:/^Wording updated /}),term.updatedOn);
    await assertDate('Definition and example arithmetic checked',page.locator('.glossary-sources > p.content-date').filter({hasText:/^Definition and example arithmetic checked /}),term.checkedOn);
   }else{
    assert.equal(await page.locator('.glossary-grid article').count(),terms.length);
    assert.deepEqual((await page.locator('.glossary-grid h3 a').evaluateAll(links=>links.map(link=>link.getAttribute('href')))).sort(),terms.map(term=>'/glossary/'+term.slug+'/').sort());
   }
   const anchors=await page.locator('main a[href^="#"]').evaluateAll(links=>links.map(link=>link.getAttribute('href').slice(1)));
   for(const id of anchors)assert.equal(await page.locator('[id="'+id+'"]').count(),1,path+' anchor '+id);
   if(width===390&&(!term||term.slug==='dollar-cost-averaging'))await page.screenshot({path:screenshotDirectory+'/'+(term?.slug??'index')+'-390.png',fullPage:!!term});
   checks.push({path,width,staticContent:true,noOverflow:true,metadataAndSchema:true});
  }
 }
 // All in-article internal links resolve, including canonical directories and calculator presets.
 for(const term of terms){
  await page.goto(base+'/glossary/'+term.slug+'/');
  const hrefs=await page.locator('main a[href^="/"]').evaluateAll(links=>[...new Set(links.map(link=>link.getAttribute('href')))]);
  for(const href of hrefs)assert.equal((await localGet(base+href)).status(),200,href);
  if(term.example.calculator){
   console.log('Checking preset:',term.slug);
   const example=term.example.calculator;
   const presetURL=new URL(await page.getByRole('link',{name:'Try these example inputs',exact:false}).getAttribute('href'),base).href;
   const expectedState=inspectReplay(example.id,presetURL);
   assert.equal(expectedState.mode,example.mode,term.slug+' original preset mode');
   await page.getByRole('link',{name:'Try these example inputs',exact:false}).click();
   await page.waitForURL(presetURL);
   const restored=inspectReplay(example.id,page.url());
   assert.deepEqual(restored,expectedState,term.slug+' clicked link restores the complete original state');
   const renderedInputs=[],hiddenInputs=[];
   for(const [key,value] of Object.entries(example.values)){
    assert.ok(restored.fields.includes(key),term.slug+' known preset field '+key);
    assert.equal(restored.values[key],String(value),term.slug+' original share value '+key);
    if(restored.visible.includes(key)){
     await page.waitForFunction(({key,value})=>document.querySelector(`form [id$="-${key}"]`)?.value===value,{key,value:String(value)});
     assert.equal(await page.locator(`form [id$="-${key}"]`).count(),1,term.slug+' unique rendered field '+key);
     renderedInputs.push(key);
    }else hiddenInputs.push(key);
   }
   for(const key of hiddenInputs)assert.equal(await page.locator(`form [id$="-${key}"]`).count(),0,term.slug+' field hidden by the production predicate: '+key);
   await page.getByRole('button',{name:'Calculate',exact:true}).click();await page.locator('.result h2').waitFor();
   const breakdown=page.locator('.workspace-breakdown');
   if(await breakdown.count()&&!await breakdown.evaluate(el=>el.open))await breakdown.locator(':scope > summary').click();
   for(const expected of example.expected){
    const modelMetrics=restored.result.metrics.filter(metric=>metric.label===expected.label);
    assert.equal(modelMetrics.length,1,term.slug+' unique model metric '+expected.label);
    const modelMetric=modelMetrics[0];
    assert.ok(Math.abs(modelMetric.value-expected.value)<Math.max(.005,expected.tolerance??0),term.slug+' raw model value '+expected.label);
    const metric=page.locator('.result .metric').filter({has:page.getByText(expected.label,{exact:true})});
    const displayed=await metric.locator('strong').innerText();
    if(modelMetric.displayValue!==undefined){
     assert.equal(displayed,modelMetric.displayValue,term.slug+' production displayValue '+expected.label);
    }else{
     const actual=Number(displayed.replace(/[^0-9.+-]/g,''));
     assert.ok(Math.abs(actual-expected.value)<Math.max(.005,expected.tolerance??0),term.slug+' '+expected.label);
    }
   }
   // Serialize the actual React state through the existing production share UI.
   assert.ok(restored.hasShareTools,term.slug+' production state-sharing UI is available');
   const shareButton=page.locator('.result').getByRole('button',{name:/^(Share \/ Export|Share your results)$/});
   assert.equal(await shareButton.count(),1);await shareButton.click();
   const dialog=page.locator('dialog.calculator-share-dialog');await dialog.waitFor({state:'visible'});assert.equal(await dialog.count(),1);
   await dialog.getByRole('checkbox',{name:'Include my inputs in the share link',exact:true}).check();
   await page.waitForFunction(expected=>document.querySelector('#calculator-share-link')?.value===expected,restored.shareLink);
   const clientLink=await dialog.locator('#calculator-share-link').inputValue();
   const clientState=inspectReplay(example.id,clientLink);
   assert.equal(clientState.mode,restored.mode,term.slug+' method/mode preserved');
   assert.deepEqual(clientState.values,restored.values,term.slug+' complete client state, including hidden inputs');
   assert.deepEqual(clientState.result,restored.result,term.slug+' complete typed Result stays identical');
   await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
   console.log('Preset passed:',term.slug);
   checks.push({term:term.slug,example:'loads inputs and reproduces published result',mode:restored.mode,renderedInputs,hiddenInputs,
    restoredValues:clientState.values,presetURL,clientLink,completeResult:clientState.result,completeResultEqual:true});
  }else{
   assert.equal(await page.getByRole('link',{name:'Try these example inputs',exact:false}).count(),0);
   if(term.slug==='dollar-cost-averaging')assert.ok((await page.locator('main').innerText()).includes('does not replay share prices'));
   else assert.ok(await page.locator('.glossary-assumptions').count()>0);
   if(term.tools.length===0){assert.equal(await page.locator('.glossary-calculators').count(),0);assert.equal(await page.locator('a[href="#calculators"]').count(),0);}
   checks.push({term:term.slug,scope:'Independent example does not imply exact calculator replay'});
  }
 }
 const toolIds=[...new Set(terms.flatMap(term=>term.tools.map(tool=>tool.id)))];
 await page.setViewportSize({width:390,height:844});
 for(const id of toolIds){
  await page.goto(base+catalog.find(tool=>tool.id===id).local_route,{waitUntil:'networkidle'});
  for(const term of terms.filter(term=>term.tools.some(tool=>tool.id===id)))assert.equal(await page.locator('.guide-terms a[href="/glossary/'+term.slug+'/"]').count(),1,id+' backlink');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' mobile guide overflow');
 }
 checks.push({calculatorPagesWithBacklinks:toolIds.length});
 // Filtering is local to the directory; abbreviations and names remain keyboard-accessible.
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/glossary/');
 const search=page.getByRole('searchbox',{name:'Find a finance term'});
 for(const [query,slug] of [['APY','apy'],['401k','401k'],['tax deduction','deduction-vs-credit'],['eCPM','ecpm'],['margin trading','margin-and-leverage']]){
  await search.fill(query);await page.locator('.glossary-grid a[href="/glossary/'+slug+'/"]').first().waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const anchors=await page.locator('.glossary-topics a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href').slice(1)));
  for(const id of anchors)assert.equal(await page.locator('[id="'+id+'"]').count(),1);
  checks.push({search:query,finds:slug,validTopicAnchors:true});
 }
 await search.fill('no-such-financial-term-12345');await page.locator('.glossary-no-results').waitFor();assert.equal(await page.locator('.glossary-grid article').count(),0);
 await page.getByRole('button',{name:'Clear search',exact:true}).click();assert.equal(await page.locator('.glossary-grid article').count(),terms.length);assert.equal(await search.inputValue(),'');await search.press('Enter');assert.ok(page.url().endsWith('/glossary/'));checks.push({noResultsAndClear:true,enterKeepsDirectory:true});
 for(const path of ['/glossary','/glossary/cagr']){
  const response=await localGet(base+path+'?from=test',{maxRedirects:0},301);assert.equal(response.status(),301);assert.equal(response.headers().location,path+'/?from=test');
 }
 assert.equal((await localGet(base+'/glossary/not-a-term/',{},404)).status(),404);
 const plainOptions={javaScriptEnabled:false,serviceWorkers:'block',viewport:{width:390,height:844}};
 const plainContext=await browser.newContext(plainOptions);
 await trackContext(plainContext,'no-javascript',plainOptions);const plain=await plainContext.newPage();
 await plain.goto(base+'/glossary/');assert.equal(await plain.locator('.glossary-grid article').count(),terms.length);await plain.getByRole('link',{name:'Dollar-cost averaging',exact:true}).click();assert.ok((await plain.locator('main').innerText()).includes('$64 loss'));
 const cta=await plain.getByRole('link',{name:'Investment Calculator',exact:true}).getAttribute('href');assert.ok(cta);await plain.waitForLoadState('networkidle');await plainContext.close();
 checks.push({directoryRedirects:true,unknownTerm404:true,noJSReadingAndToolLinks:true});
 await page.waitForLoadState('networkidle');
 // Chromium may report script preloads as CSP-blocked when this test disables JavaScript.
 // Verify each exact resource and its declaring document; other local failures remain fatal.
 for(const request of requestLog.filter(item=>item.blockedByTestJavaScriptDisabled)){
  assert.equal(request.context,'no-javascript');assert.equal(plainOptions.javaScriptEnabled,false);
  assert.equal(request.resourceType,'script');assert.equal(request.failure,'csp');
  const document=await localGet(request.documentURL),html=await document.text();
  assert.equal(document.headers()['content-security-policy'],undefined,'Do not mask a document CSP failure');
  assert.ok(!/<meta\b[^>]*http-equiv=["']content-security-policy["']/i.test(html));
  const declared=[...html.matchAll(/<(?:script|link)\b[^>]*>/gi)].some(([tag])=>{
   const attribute=tag.match(/\b(?:src|href)="([^"]+)"/i);
   return attribute&&(/^<script\b/i.test(tag)||/\bas="script"/i.test(tag))&&new URL(attribute[1].replace(/&amp;/g,'&'),request.documentURL).href===request.url;
  });
  assert.ok(declared,'The intentionally disabled script must be declared in this HTML');
  const resource=await localGet(request.url);assert.match(resource.headers()['content-type'],/javascript/i);
  request.verifiedResourceStatus=resource.status();request.verifiedDocumentStatus=document.status();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(unexpectedExternalRequests,[]);assert.deepEqual(blockedLocalFailures,[]);
 assert.ok(expectedAdsRequests.length>0,'The production AdSense loader must be observed');
 for(const request of expectedAdsRequests){
  assert.equal(request.url,expectedAdsURL);assert.equal(new URL(request.url).searchParams.get('client'),adsensePublisher);
  assert.equal(request.method,'GET');assert.equal(request.resourceType,'script');assert.equal(request.routeAction,'abort');
  assert.equal(request.status,undefined,'The external loader must not receive a network response');assert.ok(request.failure,'The intercepted loader must fail locally');
 }
 await fs.writeFile('docs/financial-clone/evidence/browser-glossary-qa.json',JSON.stringify({tested_at:new Date().toISOString(),passed:true,configuration:origin?'local build with production metadata':'local noindex preview',checks,errors,...networkEvidence()},null,2));
 console.log({passed:true,checks:checks.length,errors:errors.length,expectedAdsRequests:expectedAdsRequests.length,unexpectedExternalRequests:unexpectedExternalRequests.length,blockedLocalFailures:blockedLocalFailures.length});
}catch(error){
 await fs.writeFile('docs/financial-clone/evidence/browser-glossary-qa.failure.json',JSON.stringify({
  tested_at:new Date().toISOString(),passed:false,checks,errors,...networkEvidence(),
  failure:{name:error.name,message:error.message,stack:error.stack}
 },null,2));
 throw error;
}finally{await browser.close();}
