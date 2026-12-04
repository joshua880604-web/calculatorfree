import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {adsensePublisher,validateAdSense} from './check-adsense-build.mjs';

// This adapter reads actual models, serializers, visibility rules and export
// tables. It does not maintain a second calculator or share parser.
const adapter=String.raw`
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {calculators,defaults,runCalculation,routeFor} from './src/lib/calculators/index.ts';
import {calculationLink,sharedInputs,formatMetric} from './src/lib/sharing.ts';
import {expansionFieldVisible} from './src/lib/expansion-field-visibility.ts';
import {resultTables,tableText} from './src/lib/share-formats.ts';
import {guides} from './src/lib/guides.ts';
import embedTools from './src/lib/embed-tools.json' with {type:'json'};
const c=calculators.find(c=>c.id==='investment-fee'),m=c.modes.find(m=>m.id==='planning');
const request=JSON.parse(process.argv[1]);
if(request.action==='parse'){
 const u=new URL(request.url),r=sharedInputs(c,u.search,u.hash);assert.ok(r);console.log(JSON.stringify({mode:r.mode.id,values:r.values}));
}else{
 function pack(name,mode,values){values=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,String(v)]));const r=runCalculation(c.id,mode.id,values);return {name,mode:mode.id,title:mode.title,values,fields:mode.fields.map(f=>({...f,visible:expansionFieldVisible(c.id,values,f.key)})),url:calculationLink(request.origin,routeFor(c.id),mode,values,true),metrics:r.metrics.map(x=>({label:x.label,text:formatMetric(x)})),rows:r.rows.length,tables:resultTables(r).map(t=>({...t,csv:tableText(t,'csv')}))};}
 const types=['Percentage of assets','Flat annual amount','Tiered percentages'];
 const v={...defaults(m),balance:'750000',years:'2',plan_advisor_rate_a:'.5',plan_advisor_rate_b:'1',plan_advisor_flat_a:'1000',plan_advisor_flat_b:'2000',plan_tier_count_a:'3',plan_tier_count_b:'3'};
 const scenes=c.modes.slice(0,2).map(mode=>pack('legacy-'+mode.id,mode,defaults(mode)));
 for(const a of types)scenes.push(pack('single-'+a,m,{...v,plan_advisor_type_a:a}));
 for(const a of types)for(const b of types)scenes.push(pack('compare-'+a+'-'+b,m,{...v,compare_options:'Yes',plan_advisor_type_a:a,plan_advisor_type_b:b}));
 const old=JSON.parse(fs.readFileSync('tests/fixtures/investment-fee-legacy-baseline.json','utf8')).map(row=>pack(row.caseName,c.modes.find(m=>m.id===row.mode),row.values));
 const examples=guides[c.id].examples.map(e=>({...e,...pack(e.title,c.modes.find(m=>m.id===e.mode),e.values)}));
 const hidden=pack('hidden-settings',m,{...defaults(m),years:'2',plan_advisor_flat_a:'1100',plan_tier2_limit_a:'765432',plan_advisor_type_b:'Flat annual amount',plan_advisor_flat_b:'1234'});
 const negative=pack('negative-return-growth-effect',m,{...defaults(m),balance:'10000',years:'2',rate:'-10',frequency:'Annually',contribution:'0',plan_fund_a:'0',plan_advisor_type_a:'Flat annual amount',plan_advisor_flat_a:'100'});
 const errors=[
 {name:'insufficient-a',v:{...defaults(m),balance:'0',years:'1',frequency:'Annually',contribution:'1200',plan_fund_a:'0',plan_advisor_type_a:'Flat annual amount',plan_advisor_flat_a:'100'},text:'Option A, year 1'},
 {name:'insufficient-b',v:{...defaults(m),years:'1',compare_options:'Yes',plan_advisor_type_b:'Flat annual amount',plan_advisor_flat_b:'1000000'},text:'Option B, year 1'},
 {name:'invalid-tiers',v:{...v,plan_advisor_type_a:'Tiered percentages',plan_tier2_limit_a:'500000'},text:'second tier upper limit must exceed'}
 ].map(e=>({...e,url:calculationLink(request.origin,routeFor(c.id),m,e.v,true)}));
 const embedDefaults=embedTools.map(t=>{const tool=calculators.find(c=>c.id===t.id),mode=tool.modes[0],values=defaults(mode),result=runCalculation(tool.id,mode.id,values);return {id:tool.id,path:t.slug,metrics:result.metrics.map(m=>({label:m.label,text:m.displayValue??(m.format==='money'?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(m.value):new Intl.NumberFormat('en-US',{maximumFractionDigits:m.format==='percent'?5:6}).format(m.value)+(m.format==='percent'?'%':''))}))};});
 console.log(JSON.stringify({scenes,old,examples,hidden,negative,errors,embedDefaults}));
}
`;
function model(request){return JSON.parse(execFileSync(process.execPath,['--import','tsx','--input-type=module','-e',adapter,JSON.stringify(request)],{encoding:'utf8',maxBuffer:24*1024*1024}));}
const base=process.env.QA_BASE_URL??'http://127.0.0.1:3027',origin=new URL(base).origin;
const output=process.env.QA_OUTPUT_DIR??'/tmp/investment-fee-planning-qa';
await fs.mkdir(output,{recursive:true});
const data=model({origin}),checks=[],pageerrors=[],expectedAdsRequests=[],unexpectedExternalRequests=[],blockedLocalFailures=[],requests=[];
const layout=await fs.readFile('src/app/layout.tsx','utf8'),loaders=[...layout.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*\/>/g)];
assert.equal(loaders.length,1);
const [tag,adsURL]=loaders[0];
validateAdSense('<head>'+tag.replace(/\/>$/,'></script>')+'</head>','Production loader');
assert.deepEqual([...new URL(adsURL).searchParams],[['client',adsensePublisher]]);
const {chromium}=await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
async function context(options={}){
 const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',acceptDownloads:true,...options});
 ctx.on('page',p=>p.on('pageerror',e=>pageerrors.push(e.message)));
 ctx.on('response',r=>{if(new URL(r.url()).origin===origin&&r.status()>=400)blockedLocalFailures.push({url:r.url(),status:r.status()});});
 ctx.on('requestfailed',r=>{if(new URL(r.url()).origin===origin&&!(options.javaScriptEnabled===false&&r.resourceType()==='script'&&r.failure()?.errorText==='csp'))blockedLocalFailures.push({url:r.url(),error:r.failure()});});
 await ctx.route('**/*',async route=>{
  const r=route.request(),local=new URL(r.url()).origin===origin,expected=r.url()===adsURL&&r.method()==='GET'&&r.resourceType()==='script';
  const record={url:r.url(),method:r.method(),type:r.resourceType(),classification:local?'local':expected?'expectedAds':'unexpectedExternal',action:local?'continue':'abort'};requests.push(record);
  if(!local)(expected?expectedAdsRequests:unexpectedExternalRequests).push(record);
  if(local)await route.continue();else await route.abort();
 });
 return ctx;
}
const ctx=await context(),page=await ctx.newPage();
const field=(p,mode,key)=>p.locator('#investment-fee-'+mode+'-'+key);
async function fields(p,c){
 for(const f of c.fields){const el=field(p,c.mode,f.key);assert.equal(await el.count(),f.visible?1:0,c.name+': '+f.key+' visibility');if(f.visible){assert.equal(await el.inputValue(),c.values[f.key],c.name+': '+f.key+' value');assert.equal(await el.isVisible(),true);assert.equal(await p.locator('label[for="investment-fee-'+c.mode+'-'+f.key+'"]').count(),1);}}
}
async function calculate(p,c){
 await p.getByRole('button',{name:'Calculate',exact:true}).click();
 await p.locator('.result').waitFor();await p.waitForTimeout(100);await p.waitForLoadState('networkidle');
 const shown=await p.locator('.result .metric').evaluateAll(els=>els.map(el=>({label:el.querySelector('span,dt')?.textContent?.trim(),text:el.querySelector('strong')?.textContent?.trim()})));
 for(const m of c.metrics)assert.ok(shown.some(x=>x.label===m.label&&x.text===m.text),c.name+': missing metric '+JSON.stringify(m)+'; '+JSON.stringify(shown));
 assert.equal(await p.locator('.error[role="alert"]').count(),0);
}
async function navigate(p,url){await p.waitForTimeout(100);await p.waitForLoadState('networkidle');await p.goto('about:blank');return p.goto(url,{waitUntil:'networkidle'});}
async function load(p,c){const r=await navigate(p,c.url);assert.equal(r.status(),200);await p.waitForFunction(title=>[...document.querySelectorAll('.mode-tabs [role="tab"]')].some(e=>e.textContent===title&&e.getAttribute('aria-selected')==='true'),c.title);await fields(p,c);await calculate(p,c);}
let failure;
try{
 // 14 distinct configurations at each of four widths, including legacy modes.
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:844});
  for(const c of data.scenes){
   await load(page,c);
   const geometry=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
   assert.ok(geometry.document<=width+1,c.name+' page overflow at '+width);
   if(c.name===data.scenes.at(-1).name)await page.screenshot({path:output+'/compare-tiered-'+width+'.png',fullPage:true});
   if(width===390&&c.name.startsWith('single-'))await page.screenshot({path:output+'/'+c.name.replaceAll(' ','-')+'-390.png',fullPage:true});
   checks.push({kind:'viewport',name:c.name,width,geometry,allVisibleInputs:true,allMetrics:true,passed:true});
  }
 }
 await page.setViewportSize({width:390,height:844});
 for(const c of data.old){await load(page,c);checks.push({kind:'legacy-replay',name:c.name,passed:true});}
 for(const c of data.examples){await load(page,c);checks.push({kind:'worked-example-replay',name:c.name,passed:true});}
 // Verify hidden values through the production-generated UI link and parser.
 await load(page,data.hidden);
 await page.getByRole('button',{name:'Share your results',exact:true}).click();
 await page.getByLabel('Include my inputs in the share link').check();
 const link=await page.getByLabel('Share link',{exact:true}).inputValue();
 assert.deepEqual(model({action:'parse',url:link}),{mode:'planning',values:data.hidden.values});
 await page.getByRole('button',{name:'Close share dialog'}).click();
 await field(page,'planning','plan_advisor_type_a').selectOption('Flat annual amount');
 assert.equal(await field(page,'planning','plan_advisor_flat_a').inputValue(),'1100');
 await field(page,'planning','compare_options').selectOption('Yes');
 assert.equal(await field(page,'planning','plan_advisor_flat_b').inputValue(),'1234');
 await field(page,'planning','plan_advisor_type_a').selectOption('Tiered percentages');
 await field(page,'planning','plan_tier_count_a').selectOption('3');
 assert.equal(await field(page,'planning','plan_tier2_limit_a').inputValue(),'765432');
 checks.push({kind:'hidden-values-share-and-reactivation',all27Values:true,passed:true});
 // Frequency is a unit selection, never a silent amount conversion.
 await load(page,data.scenes[2]);
 await field(page,'planning','frequency').selectOption('Annually');assert.equal(await field(page,'planning','contribution').inputValue(),'100');
 await field(page,'planning','frequency').selectOption('Monthly');assert.equal(await field(page,'planning','contribution').inputValue(),'100');
 await field(page,'planning','timing').selectOption('Beginning of period');
 await page.getByRole('button',{name:'Calculate',exact:true}).click();await page.locator('.result').waitFor();
 checks.push({kind:'frequency-no-rescale-and-beginning-timing',passed:true});
 for(const c of data.errors){await navigate(page,c.url);await page.waitForFunction(()=>document.querySelector('[aria-selected="true"]')?.textContent==='Flexible Fee Plan');await page.getByRole('button',{name:'Calculate',exact:true}).click();await page.getByRole('alert').filter({hasText:c.text}).waitFor();assert.equal(await page.locator('.result').count(),0);checks.push({kind:'validation-error',name:c.name,passed:true});}
 await load(page,data.negative);checks.push({kind:'negative-growth-effect-not-a-refund',passed:true});
 // Native mode tabs retain keyboard navigation and do not import new defaults
 // into either original mode. Home/End are existing production behavior.
 await page.getByRole('tab',{name:'Flexible Fee Plan',exact:true}).focus();await page.keyboard.press('Home');
 assert.equal(await page.getByRole('tab',{name:'Fee Impact',exact:true}).getAttribute('aria-selected'),'true');
 await page.keyboard.press('End');assert.equal(await page.getByRole('tab',{name:'Flexible Fee Plan',exact:true}).getAttribute('aria-selected'),'true');
 checks.push({kind:'keyboard-mode-tabs',passed:true});
 // Download every row of each new table and check against production exporter.
 const exporting=data.scenes.at(-1);await load(page,exporting);
 await page.getByRole('button',{name:'Share your results',exact:true}).click();
 await page.getByRole('tab',{name:'Export',exact:true}).click();
 for(const t of exporting.tables){
  await page.getByLabel('Table to export',{exact:true}).selectOption(t.key);
  const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Download CSV',exact:true}).click();const download=await pending;
  const file=output+'/'+download.suggestedFilename();await download.saveAs(file);
  assert.equal((await fs.readFile(file,'utf8')).replace(/^\uFEFF/,''),t.csv);
  checks.push({kind:'csv-export',table:t.title,rows:t.rows.length,passed:true});
 }
 await page.getByLabel('PNG format',{exact:true}).selectOption('detailed');
 const pngPending=page.waitForEvent('download');await page.getByRole('button',{name:'Download result PNG',exact:true}).click();const png=await pngPending;await png.saveAs(output+'/planning-detailed.png');
 const bytes=await fs.readFile(output+'/planning-detailed.png');assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.ok(bytes.length>10000);
 checks.push({kind:'detailed-png-export',bytes:bytes.length,passed:true});
 await page.evaluate(()=>{window.__qaPrintCount=0;window.print=()=>{window.__qaPrintCount++;};});
 await page.getByRole('button',{name:'Save as PDF',exact:true}).click();
 await page.locator('.calculator-share-print-root').waitFor({state:'attached'});
 assert.equal(await page.evaluate(()=>window.__qaPrintCount),1);
 const printed=await page.locator('.calculator-share-print-root').textContent();assert.ok(printed.includes('Flexible Fee Plan'));assert.ok(printed.includes('Annual advisor fee detail'));
 await page.pdf({path:output+'/planning-print.pdf',format:'A4',printBackground:true});
 await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
 checks.push({kind:'print-pdf-headless-output',passed:true,note:'Native OS Save-as-PDF dialog is not automated; production print report and Chromium PDF verified.'});
 await page.getByRole('button',{name:'Close share dialog'}).click();
 const nojs=await context({javaScriptEnabled:false});const staticPage=await nojs.newPage();await staticPage.goto(base+'/investment-fee-calculator',{waitUntil:'networkidle'});
 const text=await staticPage.locator('main').textContent();for(const e of data.examples){assert.ok(text.includes(e.name));assert.ok(text.includes(e.inputs));assert.ok(text.includes(e.answer));}
 assert.equal(await staticPage.locator('.worked-example').count(),data.examples.length);
 assert.equal(await staticPage.locator('.worked-example a').count(),data.examples.length,'All worked-example links must exist in static HTML, including closed disclosures');
 const more=staticPage.locator('summary').filter({hasText:'More worked examples ('+(data.examples.length-1)+')'});await more.click();
 for(const anchor of await staticPage.locator('.worked-example a').all())assert.equal(await anchor.isVisible(),true);
 await more.focus();await staticPage.keyboard.press('Space');assert.equal(await staticPage.locator('.worked-example a:visible').count(),1);
 await staticPage.keyboard.press('Enter');assert.equal(await staticPage.locator('.worked-example a:visible').count(),data.examples.length);
 await nojs.close();checks.push({kind:'no-javascript-all-static-examples',passed:true});
 // The new mode is automatically included in the existing embed catalog.
 // Verify the specifically authorized embed visibility adapter as well.
 async function embedMetrics(c){
  await page.getByRole('button',{name:'Calculate',exact:true}).click();
  await page.locator('#embed-status').filter({hasText:'Calculation updated.'}).waitFor();
  const shown=await page.locator('#embed-result .metrics > div').evaluateAll(els=>els.map(el=>({label:el.querySelector('dt').textContent,text:el.querySelector('dd').textContent})));
  for(const m of c.metrics)assert.ok(shown.some(x=>x.label===m.label&&x.text===m.text),'Embed '+c.name+': '+JSON.stringify(m));
  await page.waitForTimeout(100);await page.waitForLoadState('networkidle');
 }
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:844});
  for(const c of data.scenes){
   await navigate(page,base+'/embed/investment-fee-calculator/');
   await page.locator('#embed-form button[type="submit"]').waitFor({state:'visible'});
   await page.waitForFunction(()=>!document.querySelector('#embed-form button[type="submit"]').disabled);
   await page.locator('#embed-mode').selectOption(c.mode);
   for(const f of c.fields.filter(f=>f.visible)){
    const el=page.locator('#embed-field-'+f.key);
    if(f.type==='select')await el.selectOption(c.values[f.key]);else await el.fill(c.values[f.key]);
   }
   for(const f of c.fields){const el=page.locator('#embed-field-'+f.key);assert.equal(await el.isVisible(),f.visible);assert.equal(await el.isDisabled(),!f.visible);if(f.visible)assert.equal(await el.inputValue(),c.values[f.key]);}
   await embedMetrics(c);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390&&c.name===data.scenes.at(-1).name)await page.screenshot({path:output+'/embed-tiered-390.png',fullPage:true});
   checks.push({kind:'embed-viewport',name:c.name,width,visibility:true,allMetrics:true,passed:true});
  }
 }
 await navigate(page,base+'/embed/investment-fee-calculator/');await page.waitForFunction(()=>!document.querySelector('#embed-form button[type="submit"]').disabled);
 await page.locator('#embed-mode').selectOption('planning');
 await page.locator('#embed-field-plan_advisor_type_a').selectOption('Flat annual amount');await page.locator('#embed-field-plan_advisor_flat_a').fill('1100');
 await page.locator('#embed-field-plan_advisor_type_a').selectOption('Percentage of assets');assert.equal(await page.locator('#embed-field-plan_advisor_flat_a').isDisabled(),true);assert.equal(await page.locator('#embed-field-plan_advisor_flat_a').inputValue(),'1100');
 await page.locator('#embed-field-plan_advisor_type_a').selectOption('Flat annual amount');assert.equal(await page.locator('#embed-field-plan_advisor_flat_a').inputValue(),'1100');
 await page.locator('#embed-field-compare_options').selectOption('Yes');await page.locator('#embed-field-plan_advisor_type_b').selectOption('Flat annual amount');await page.locator('#embed-field-plan_advisor_flat_b').fill('1234');await page.locator('#embed-field-compare_options').selectOption('No');assert.equal(await page.locator('#embed-field-plan_advisor_flat_b').isDisabled(),true);await page.locator('#embed-field-compare_options').selectOption('Yes');assert.equal(await page.locator('#embed-field-plan_advisor_flat_b').inputValue(),'1234');
 checks.push({kind:'embed-inactive-inputs-retain-raw-values',passed:true});
 for(const c of data.embedDefaults){
  await navigate(page,base+'/embed/'+c.path+'/');await page.waitForFunction(()=>!document.querySelector('#embed-form button[type="submit"]').disabled);
  await embedMetrics({...c,name:c.id});assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'noindex,follow');
  checks.push({kind:'embed-default-regression',id:c.id,passed:true});
 }
 assert.equal(unexpectedExternalRequests.length,0);assert.equal(blockedLocalFailures.length,0);assert.equal(pageerrors.length,0);assert.ok(expectedAdsRequests.length>0);
 assert.ok(expectedAdsRequests.every(r=>r.url===adsURL&&r.action==='abort'));
}catch(e){failure={message:e.message,stack:e.stack,url:page.url()};await page.screenshot({path:output+'/failure.png',fullPage:true}).catch(()=>{});}
finally{
 await browser.close();const result={passed:!failure,checks,failure,pageerrors,adsensePublisher,adsURL,expectedAdsRequests,unexpectedExternalRequests,blockedLocalFailures,requests};
 await fs.writeFile(output+'/browser-results.json',JSON.stringify(result,null,2));
 console.log(JSON.stringify({passed:result.passed,checks:checks.length,viewports:checks.filter(c=>c.kind==='viewport').length,failure,pageerrors,expectedAdsRequests:expectedAdsRequests.length,unexpectedExternalRequests:unexpectedExternalRequests.length,blockedLocalFailures:blockedLocalFailures.length}));
 if(failure)process.exitCode=1;
}
