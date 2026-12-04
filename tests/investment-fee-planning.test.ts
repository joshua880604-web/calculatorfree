import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculators,defaults,runCalculation,routeFor} from '../src/lib/calculators';
import {runClientCalculation} from '../src/lib/calculate-client';
import {calculationLink,sharedInputs} from '../src/lib/sharing';
import {calculatorPresetHref} from '../src/lib/preset-links';
import {investmentFeePlanningFieldVisible} from '../src/lib/investment-fee-planning-inputs';
import {expansionFieldVisible} from '../src/lib/expansion-field-visibility';
import {progressiveInputGroups} from '../src/lib/progressive-inputs';
import {guides} from '../src/lib/guides';
import type {Values,Result} from '../src/lib/types';

const calc=calculators.find(c=>c.id==='investment-fee')!,mode=calc.modes.find(m=>m.id==='planning')!;
const refs=JSON.parse(readFileSync(new URL('./fixtures/investment-fee-planning-reference.json',import.meta.url),'utf8')).cases as {
  name:string;proposed_inputs:Record<string,unknown>;proposed_error?:string;reference_result?:Record<string,any>;
}[];
const old=JSON.parse(readFileSync(new URL('./fixtures/investment-fee-legacy-baseline.json',import.meta.url),'utf8')) as {
  origin:string;caseName:string;mode:string;values:Values;result:Result;presetHref:string;shareHref:string;original?:unknown;
}[];
const near=(actual:number,expected:unknown)=>{const e=Number(expected);assert.ok(Math.abs(actual-e)<=Math.max(1e-6,Math.abs(e)*1e-11),`${actual} != ${e}`);};
const metric=(r:Result,label:string)=>{const m=r.metrics.find(x=>x.label===label);assert.ok(m,label);return m.value;};
function referenceInputs(c:Record<string,unknown>):Values {
  const v:Values={...defaults(mode),balance:'10000',contribution:'0',years:'1',rate:'0',frequency:'Annually',plan_fund_a:'0'};
  for (const k of ['balance','contribution','years','rate','frequency','timing'])if(c[k]!==undefined)v[k]=String(c[k]);
  for (const [from,to] of Object.entries({fund:'plan_fund_a',advisor_type:'plan_advisor_type_a',advisor_rate:'plan_advisor_rate_a',advisor_flat:'plan_advisor_flat_a'}))if(c[from]!==undefined)v[to]=String(c[from]);
  if (c.tiers) {
    const tiers=c.tiers as {upper:number|null;rate:string|number}[];v.plan_tier_count_a=String(tiers.length);
    v.plan_tier1_limit_a=String(tiers[0].upper);v.plan_tier1_rate_a=String(tiers[0].rate);
    if(tiers.length===3){v.plan_tier2_limit_a=String(tiers[1].upper);v.plan_tier2_rate_a=String(tiers[1].rate);}
    v.plan_tail_rate_a=String(tiers.at(-1)!.rate);
  }
  return v;
}
for (const ref of refs) test('Fee planning independent Decimal reference: '+ref.name,async()=>{
  const v=referenceInputs(ref.proposed_inputs);
  if(ref.proposed_error){assert.throws(()=>runCalculation(calc.id,mode.id,v));return;}
  const r=runCalculation(calc.id,mode.id,v),e=ref.reference_result!;
  for(const [label,key] of Object.entries({'Ending balance after modeled fees':'ending','Ending balance without modeled fees':'no_fee_ending','Modeled fund fees':'fund_fees','Modeled advisor fees':'advisor_fees','Modeled fees paid':'fees_paid','Balance reduction including growth effects':'balance_impact','Growth effect beyond fees':'growth_effect_beyond_fees','Total contributions':'contributions'}))near(metric(r,label),e[key]);
  assert.equal(r.rows!.length,e.rows.length);
  const keys=['period','time_years','contribution','growth','fund_fee','advisor_fee','balance','no_fee_balance'];
  r.rows!.forEach((row,i)=>row.forEach((cell,j)=>near(Number(cell),e.rows[i][keys[j]])));
  if(v.frequency==='Monthly'){
    assert.equal(r.annualRows!.length,Number(v.years));
    r.annualRows!.forEach((row,i)=>{
      const group=r.rows!.slice(i*12,i*12+12);assert.equal(row[0],i+1);
      for(let j=2;j<=5;j++)assert.equal(row[j],group.reduce((s,row)=>s+Number(row[j]),0));
      assert.equal(row[6],group.at(-1)![6]);assert.equal(row[7],group.at(-1)![7]);
    });
  } else assert.equal(r.annualRows,undefined);
  assert.deepEqual(await runClientCalculation(calc.id,calc.category,mode.id,v),r);
});

test('Fee planning leaves every legacy scenario, result, input and URL exactly unchanged',async()=>{
  assert.equal(old.length,16);assert.equal(old.reduce((s,r)=>s+(r.result.rows?.length??0),0),282);
  assert.deepEqual(calc.modes.map(m=>m.id),['impact','compare','planning']);
  for(const row of old){
    const m=calc.modes.find(m=>m.id===row.mode)!;assert.deepEqual(runCalculation(calc.id,m.id,row.values),row.result,row.caseName);
    assert.deepEqual(await runClientCalculation(calc.id,calc.category,m.id,row.values),row.result);
    assert.equal(calculationLink('https://www.calculatorfree.io',routeFor(calc.id),m,row.values,true),row.shareHref);
    assert.equal(calculatorPresetHref(routeFor(calc.id),m.id,row.values),row.presetHref);
    for(const href of [row.shareHref,row.presetHref]){
      const url=new URL(href,'https://www.calculatorfree.io'),restored=sharedInputs(calc,url.search,url.hash)!;
      assert.equal(restored.mode.id,m.id);assert.deepEqual(restored.values,row.values);
      assert.deepEqual(runCalculation(calc.id,m.id,restored.values),row.result);
    }
    for(const f of m.fields)assert.equal(expansionFieldVisible(calc.id,row.values,f.key),true);
  }
  const examples=old.filter(r=>r.origin==='worked examples');
  assert.deepEqual(guides[calc.id].examples.slice(0,5),examples.map(r=>r.original));
  assert.equal(guides[calc.id].examples.length,11);
});

test('Fee planning preserves inactive raw settings and shares all 27 fields with the production parser',()=>{
  const v={...defaults(mode),plan_advisor_flat_a:'not active',plan_tier1_limit_a:'hidden tier',plan_advisor_type_b:'invalid hidden select',plan_fund_b:'hidden value'};
  assert.equal(mode.fields.length,27);runCalculation(calc.id,mode.id,v);
  for(const f of mode.fields)assert.equal(expansionFieldVisible(calc.id,v,f.key),investmentFeePlanningFieldVisible(v,f.key));
  assert.equal(expansionFieldVisible(calc.id,v,'plan_advisor_flat_a'),false);
  assert.equal(expansionFieldVisible(calc.id,v,'plan_fund_b'),false);
  const link=new URL(calculationLink('https://www.calculatorfree.io',routeFor(calc.id),mode,v,true));
  const restored=sharedInputs(calc,'',link.hash)!;assert.deepEqual(restored.values,v);assert.equal(restored.mode.id,mode.id);
  assert.deepEqual(runCalculation(calc.id,mode.id,restored.values),runCalculation(calc.id,mode.id,v));
  assert.throws(()=>runCalculation(calc.id,mode.id,{...v,compare_options:'Yes'}));
  assert.throws(()=>runCalculation(calc.id,mode.id,{...v,plan_advisor_type_a:'Flat annual amount'}));
});

const names=['fund','advisor_type','advisor_rate','advisor_flat','tier_count','tier1_limit','tier1_rate','tier2_limit','tier2_rate','tail_rate'];
test('Fee planning A/B fee-type permutations agree with their separate projections and reverse the signed advantage',()=>{
  for(const a of ['Percentage of assets','Flat annual amount','Tiered percentages'])for(const b of ['Percentage of assets','Flat annual amount','Tiered percentages']){
    const v:Values={...defaults(mode),balance:'750000',years:'3',compare_options:'Yes',plan_advisor_type_a:a,plan_advisor_type_b:b,plan_advisor_rate_a:'.5',plan_advisor_rate_b:'1',plan_advisor_flat_a:'1000',plan_advisor_flat_b:'2000',plan_tier_count_a:'3',plan_tier_count_b:'3'};
    const r=runCalculation(calc.id,mode.id,v),singleA=runCalculation(calc.id,mode.id,{...v,compare_options:'No'});
    const swap={...v};for(const key of names){swap['plan_'+key+'_a']=v['plan_'+key+'_b' as keyof typeof v];swap['plan_'+key+'_b']=v['plan_'+key+'_a' as keyof typeof v];}
    const singleB=runCalculation(calc.id,mode.id,{...swap,compare_options:'No'}),reverse=runCalculation(calc.id,mode.id,swap);
    assert.equal(metric(r,'Option A ending balance'),metric(singleA,'Ending balance after modeled fees'));
    assert.equal(metric(r,'Option B ending balance'),metric(singleB,'Ending balance after modeled fees'));
    assert.equal(metric(reverse,'Option B balance advantage'),-metric(r,'Option B balance advantage'));
    assert.equal(r.rows!.length,36);assert.equal(r.annualRows!.length,3);
    // Both paths retain the exact period rows of their separate projections.
    r.rows!.forEach((row,i)=>{
      const x=singleA.rows![i],y=singleB.rows![i];
      assert.deepEqual(row,[x[0],x[1],x[2],x[3],y[3],x[4],x[5],y[4],y[5],x[6],y[6],x[7]]);
    });
    r.annualRows!.forEach((row,i)=>{
      const group=r.rows!.slice(i*12,i*12+12),last=group.at(-1)!;
      for(let j=2;j<9;j++)assert.equal(row[j],group.reduce((s,x)=>s+Number(x[j]),0));
      assert.deepEqual(row.slice(9),last.slice(9));
    });
    assert.equal(r.additionalTables![0].rows.length,6);
  }
});

test('Fee planning validates marginal limits without imposing declining rates, and never discounts an unaffordable flat fee',()=>{
  const v={...defaults(mode),balance:'500000',years:'1',rate:'0',contribution:'0',plan_fund_a:'0',plan_advisor_type_a:'Tiered percentages',plan_tier_count_a:'3'};
  assert.throws(()=>runCalculation(calc.id,mode.id,{...v,plan_tier2_limit_a:'500000'}),/must exceed/);
  runCalculation(calc.id,mode.id,{...v,plan_tier1_rate_a:'.5',plan_tier2_rate_a:'1',plan_tail_rate_a:'2'});
  near(metric(runCalculation(calc.id,mode.id,{...v,plan_tier1_rate_a:'100',plan_tier2_rate_a:'100',plan_tail_rate_a:'100'}),'Ending balance after modeled fees'),0);
  const hidden={...v,plan_tier_count_a:'2',plan_tier2_limit_a:'invalid',plan_tier2_rate_a:'invalid'};runCalculation(calc.id,mode.id,hidden);
  assert.equal(expansionFieldVisible(calc.id,hidden,'plan_tier2_limit_a'),false);
  assert.throws(()=>runCalculation(calc.id,mode.id,{...defaults(mode),balance:'0',years:'1',frequency:'Annually',plan_fund_a:'0',contribution:'1200',plan_advisor_type_a:'Flat annual amount',plan_advisor_flat_a:'100'}),/Option A, year 1/);
  assert.throws(()=>runCalculation(calc.id,mode.id,{...defaults(mode),years:'1',compare_options:'Yes',plan_advisor_type_b:'Flat annual amount',plan_advisor_flat_b:'1000000'}),/Option B, year 1/);
});

test('Fee planning groups each field once and only adds a third mode',()=>{
  const groups=progressiveInputGroups(calc.id,mode.id)!;const keys=groups.flatMap(g=>g.keys);
  assert.equal(new Set(keys).size,27);assert.deepEqual(new Set(keys),new Set(mode.fields.map(f=>f.key)));
  assert.ok(groups.every(g=>!g.collapsed));assert.equal(progressiveInputGroups(calc.id,'impact'),null);assert.equal(progressiveInputGroups(calc.id,'compare'),null);
});
