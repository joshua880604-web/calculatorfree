import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculators,defaults,runCalculation,routeFor} from '../src/lib/calculators';
import {runClientCalculation} from '../src/lib/calculate-client';
import {calculationLink,sharedInputs} from '../src/lib/sharing';
import {calculatorPresetHref} from '../src/lib/preset-links';
import {resultTables,tableText,markdownTable} from '../src/lib/share-formats';
import {resultTrend} from '../src/lib/result-trend';
import {guides} from '../src/lib/guides';
import type {Values,Result} from '../src/lib/types';

const data=JSON.parse(readFileSync(new URL('./fixtures/investment-fee-frequency-reference.json',import.meta.url),'utf8'));
const calc=calculators.find(c=>c.id==='investment-fee')!,mode=calc.modes.find(m=>m.id==='planning')!;
const p:Record<string,number>={Weekly:52,'Every other week':26,Quarterly:4};
const near=(a:number,e:unknown)=>assert.ok(Math.abs(a-Number(e))<=Math.max(1e-6,Math.abs(Number(e))*1e-11),`${a} != ${e}`);
const metric=(r:Result,label:string)=>{const m=r.metrics.find(m=>m.label===label);assert.ok(m,label);return m.value;};
function fee(v:Values,s:string,f:any={}){
 const k=(x:string)=>'plan_'+x+'_'+s;
 v[k('fund')]=String(f.fundPercent??0);
 v[k('advisor_type')]=f.type==='flat'?'Flat annual amount':f.type==='tiered'?'Tiered percentages':'Percentage of assets';
 v[k('advisor_rate')]=String(f.advisorPercent??0);v[k('advisor_flat')]=String(f.flatUSD??0);
 if(f.tiers){v[k('tier_count')]=String(f.tiers.length);v[k('tier1_limit')]=String(f.tiers[0].upperUSD);v[k('tier1_rate')]=String(f.tiers[0].ratePercent);if(f.tiers.length===3){v[k('tier2_limit')]=String(f.tiers[1].upperUSD);v[k('tier2_rate')]=String(f.tiers[1].ratePercent);}v[k('tail_rate')]=String(f.tiers.at(-1).ratePercent);}
}
function inputs(c:any):Values{
 const v={...defaults(mode),balance:String(c.starting??1000),contribution:String(c.contribution??100),years:String(c.years??1),rate:String(c.returnPercent??0),frequency:c.frequency,timing:c.timing??'End of period'};
 fee(v,'a',c.fee);return v;
}
function single(r:Result,e:any){
 const labels:Record<string,string>={'Ending balance after modeled fees':'endingUSD','Ending balance without modeled fees':'noModeledFeeEndingUSD','Modeled fund fees':'fundFeesUSD','Modeled advisor fees':'advisorFeesUSD','Modeled fees paid':'feesPaidUSD','Balance reduction including growth effects':'balanceReductionUSD','Growth effect beyond fees':'growthEffectBeyondFeesUSD','Total contributions':'contributionsUSD'};
 for(const [label,key]of Object.entries(labels))near(metric(r,label),e[key]);
 const keys=['period','timeYears','contributionUSD','growthUSD','fundFeeUSD','advisorFeeUSD','balanceUSD','noModeledFeeBalanceUSD'];
 assert.equal(r.rows!.length,e.rows.length);
 r.rows!.forEach((row,i)=>row.forEach((x,j)=>near(Number(x),e.rows[i][keys[j]])));
}
function annual(r:Result,periods:number,years:number){
 assert.equal(r.annualRows!.length,years);
 const balance=r.columns!.indexOf(r.columns!.includes('Option B balance')?'Option A balance':'Balance');
 r.annualRows!.forEach((row,i)=>{const group=r.rows!.slice(i*periods,(i+1)*periods),last=group.at(-1)!;assert.equal(row[0],i+1);assert.equal(row[1],i+1);for(let j=2;j<balance;j++)assert.equal(row[j],group.reduce((s,x)=>s+Number(x[j]),0));assert.deepEqual(row.slice(balance),last.slice(balance));});
}
for(const c of data.singleCases)test('Fee frequency Decimal single: '+c.name,async()=>{
 const v=inputs(c),r=runCalculation(calc.id,mode.id,v),periods=p[v.frequency];single(r,c.reference);annual(r,periods,Number(v.years));
 assert.equal(r.schedulePeriod,v.frequency);assert.equal(r.rows!.length,periods*Number(v.years));
 assert.equal(r.additionalTables![0].rows.length,Number(v.years));
 r.rows!.forEach((row,i)=>{if((i+1)%periods)assert.deepEqual(row.slice(4,6),[0,0]);});
 r.additionalTables![0].rows.forEach((row,i)=>{near(Number(row[2]),c.reference.feeEvents[i].feeBaseUSD);near(Number(row[3]),c.reference.feeEvents[i].advisorFeeUSD);});
 const ak=['year','timeYears','contributionUSD','growthUSD','fundFeeUSD','advisorFeeUSD','balanceUSD','noModeledFeeBalanceUSD'];
 r.annualRows!.forEach((row,i)=>row.forEach((x,j)=>{if(j!==1)near(Number(x),c.reference.annualRows[i][ak[j]]);}));
 assert.deepEqual(await runClientCalculation(calc.id,calc.category,mode.id,v),r);
 for(const href of [calculationLink('https://www.calculatorfree.io',routeFor(calc.id),mode,v,true),calculatorPresetHref(routeFor(calc.id),mode.id,v)]){const u=new URL(href,'https://www.calculatorfree.io'),restored=sharedInputs(calc,u.search,u.hash)!;assert.deepEqual(restored.values,v);assert.deepEqual(runCalculation(calc.id,mode.id,restored.values),r);}
});
for(const c of data.comparisonCases)test('Fee frequency Decimal comparison: '+c.name,async()=>{
 const v:Values={...inputs(c.inputs),compare_options:'Yes'};fee(v,'a',c.optionA);fee(v,'b',c.optionB);
 const r=runCalculation(calc.id,mode.id,v);annual(r,p[v.frequency],Number(v.years));
 for(const [side,ref]of [['A',c.a],['B',c.b]]as const){near(metric(r,'Option '+side+' ending balance'),ref.endingUSD);near(metric(r,'Option '+side+' modeled fees paid'),ref.feesPaidUSD);near(metric(r,'Option '+side+' modeled fund fees'),ref.fundFeesUSD);near(metric(r,'Option '+side+' modeled advisor fees'),ref.advisorFeesUSD);near(metric(r,'Option '+side+' balance reduction including growth effects'),ref.balanceReductionUSD);near(metric(r,'Option '+side+' growth effect beyond fees'),ref.growthEffectBeyondFeesUSD);}
 near(metric(r,'Option B balance advantage'),c.optionBAdvantageUSD);near(metric(r,'Ending balance without modeled fees'),c.a.noModeledFeeEndingUSD);near(metric(r,'Total contributions'),c.a.contributionsUSD);
 r.rows!.forEach((row,i)=>{const a=c.a.rows[i],b=c.b.rows[i],expected=[a.period,a.timeYears,a.contributionUSD,a.growthUSD,b.growthUSD,a.fundFeeUSD,a.advisorFeeUSD,b.fundFeeUSD,b.advisorFeeUSD,a.balanceUSD,b.balanceUSD,a.noModeledFeeBalanceUSD];row.forEach((x,j)=>near(Number(x),expected[j]));});
 assert.equal(r.additionalTables![0].rows.length,2*Number(v.years));
 const reversed={...v};for(const key of ['fund','advisor_type','advisor_rate','advisor_flat','tier_count','tier1_limit','tier1_rate','tier2_limit','tier2_rate','tail_rate']){reversed['plan_'+key+'_a']=v['plan_'+key+'_b'];reversed['plan_'+key+'_b']=v['plan_'+key+'_a'];}
 const advantage=metric(r,'Option B balance advantage');
 assert.equal(metric(runCalculation(calc.id,mode.id,reversed),'Option B balance advantage'),advantage===0?0:-advantage);
 assert.deepEqual(await runClientCalculation(calc.id,calc.category,mode.id,v),r);
});
for(const c of data.expectedErrors)test('Fee frequency does not borrow from final deposit: '+c.name,()=>assert.throws(()=>runCalculation(calc.id,mode.id,inputs(c)),/annual advisor fee exceeds/));

test('Fee frequency exports identify only the new precise schemas, without altering other reports',()=>{
 for(const frequency of Object.keys(p))for(const compare of ['No','Yes']){
  const v={...defaults(mode),frequency,compare_options:compare,years:'2'},r=runCalculation(calc.id,mode.id,v);
  const tables=resultTables(r);assert.equal(tables.length,3);
  for(const t of tables){assert.ok(t.context?.includes('Contribution frequency: '+frequency));assert.match(t.context!,/equal periods per model year/);assert.match(t.context!,/USD/);assert.match(t.context!,/Once each year/);assert.ok(tableText(t,'csv').startsWith('"Calculation context"'));assert.ok(tableText(t,'tsv').startsWith('Calculation context\t'));assert.ok(markdownTable(t).includes(frequency));}
  assert.equal(resultTables({...r,columns:['Other tool schema']})[0].context,undefined);
 }
 for(const frequency of ['Monthly','Annually'])for(const t of resultTables(runCalculation(calc.id,mode.id,{...defaults(mode),frequency})))assert.equal(t.context,undefined);
});
test('Fee frequency guards invalid inputs and supports complete deduction or zero assets without an effective fee percentage',()=>{
 const v={...defaults(mode),frequency:'Weekly',years:'1',rate:'0',contribution:'0',plan_fund_a:'100'};
 assert.equal(metric(runCalculation(calc.id,mode.id,v),'Ending balance after modeled fees'),0);
 const zero=runCalculation(calc.id,mode.id,{...v,balance:'0',plan_fund_a:'0'});assert.equal(zero.additionalTables![0].rows[0][4],'No assets');
 for(const bad of ['Biweekly','Semimonthly','Daily','', 'toString'])assert.throws(()=>runCalculation(calc.id,mode.id,{...v,frequency:bad}));
 for(const bad of ['0','1.5','101'])assert.throws(()=>runCalculation(calc.id,mode.id,{...v,years:bad}));
 for(const bad of ['-100','1001'])assert.throws(()=>runCalculation(calc.id,mode.id,{...v,rate:bad}));
});
test('Weekly 100-year schedule and chart retain endpoints while exports retain all 5200 raw rows',()=>{
 const c=data.singleCases.find((c:any)=>c.name==='Weekly 100 year row limit'),v=inputs(c),r=runCalculation(calc.id,mode.id,v),trend=resultTrend(calc.id,mode.id,v,r)!;
 assert.equal(r.rows!.length,5200);assert.equal(r.annualRows!.length,100);assert.equal(resultTables(r)[0].rows.length,5200);assert.ok(trend.sampled);assert.equal(trend.points[0].x,0);assert.equal(trend.points.at(-1)!.x,100);assert.equal(trend.points.at(-1)!.balance,metric(r,'Ending balance after modeled fees'));assert.ok(trend.points.length<241);
});
test('Frequency extension appends three static examples while keeping all prior example order',()=>{
 const examples=guides[calc.id].examples;assert.equal(examples.length,11);assert.deepEqual(examples.slice(8).map(e=>e.title),['Weekly deposits at zero return','Every-other-week deposits with annual fees','Quarterly deposits before an annual fee']);
 for(const e of examples.slice(8)){const r=runCalculation(calc.id,e.mode,{...defaults(mode),...Object.fromEntries(Object.entries(e.values).map(([k,v])=>[k,String(v)]))});near(metric(r,e.expected!.label),e.expected!.value);}
});

test('New frequencies retain two-tier marginal slices and do not promise higher balances for beginning deposits',()=>{
 for(const frequency of Object.keys(p)){
  const v={...defaults(mode),frequency,balance:'750000',years:'1',rate:'0',contribution:'0',plan_fund_a:'0',plan_advisor_type_a:'Tiered percentages',plan_tier_count_a:'2',plan_tier1_limit_a:'500000',plan_tier1_rate_a:'1',plan_tail_rate_a:'.5',plan_tier2_limit_a:'inactive',plan_tier2_rate_a:'inactive'};
  const r=runCalculation(calc.id,mode.id,v);assert.equal(metric(r,'Modeled advisor fees'),6250);assert.equal(metric(r,'Ending balance after modeled fees'),743750);
 }
 const v={...defaults(mode),frequency:'Weekly',balance:'1000',years:'1',rate:'0',contribution:'100',plan_fund_a:'0',plan_advisor_rate_a:'10'};
 assert.equal(metric(runCalculation(calc.id,mode.id,{...v,timing:'End of period'}),'Ending balance after modeled fees'),5590);
 assert.equal(metric(runCalculation(calc.id,mode.id,{...v,timing:'Beginning of period'}),'Ending balance after modeled fees'),5580);
});
