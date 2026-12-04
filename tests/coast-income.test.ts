import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from './fixtures/coast-income-reference.json';
import {calculators,defaults,runCalculation} from '../src/lib/calculators';
import {coastMonth,coastMonthText,coastIncomeFieldVisible} from '../src/lib/coast-income-inputs';
import {calculationLink,sharedInputs} from '../src/lib/sharing';
import {resultTrend} from '../src/lib/result-trend';
import {calculatorScope} from '../src/lib/calculator-scope';
import {embedContext} from '../src/lib/embed-context';
import {workspaceMetrics} from '../src/lib/workspace-layout';
import {resultExportData} from '../src/lib/result-export';
import {resultTables,tableText} from '../src/lib/share-formats';
import {summaryPNGData} from '../src/lib/summary-png';
import type {Values} from '../src/lib/types';

const c=calculators.find(c=>c.id==='coast-fire')!,m=c.modes.find(m=>m.id==='coast-income')!;
const run=(over:Values={})=>runCalculation(c.id,m.id,{...defaults(m),...over});
function close(actual:number,expected:number){assert.ok(Math.abs(actual-expected)<=Math.max(1e-6,Math.abs(expected)*1e-10),`${actual} != ${expected}`);}
const labels:Record<string,string>={target:'Retirement funding needed at the start',threshold:'Required portfolio today under this model',newInvestments:'New investments before coasting',retirementBalance:'Retirement portfolio on your modeled path',endingBalance:'Portfolio at plan end',unfundedSpending:'Total modeled unfunded spending',terminalReserveShortfall:'Shortfall against your ending reserve'};
for(const f of fixtures.cases)test('Income timeline Decimal oracle: '+f.id,()=>{
  const values={...defaults(m),...f.values} as Values,r=run(values);
  for(const [key,label] of Object.entries(labels))close(r.metrics.find(x=>x.label===label)!.value,Number(f.expected[key as keyof typeof f.expected]));
  assert.equal(r.metrics.find(x=>x.label==='Modeled contribution-stop month')!.value,f.expected.coastMonth??-1);
  assert.equal(r.metrics.find(x=>x.label==='First unfunded spending month')!.value,f.expected.firstUnfundedMonth??-1);
  const a=r.additionalTables![0],d=r.additionalTables![1];
  assert.equal(a.rows.length,coastMonth(values.retire_month)-coastMonth(values.plan_month));
  assert.equal(d.rows.length,coastMonth(values.end_month)-coastMonth(values.retire_month));
  assert.equal(r.annualRows,undefined);assert.equal(r.rows!.length,a.rows.length+d.rows.length+1);
  for(const row of d.rows){
    const [_,opening,budget,ia,ib,required,paid,unfunded,unused,growth,closing]=row as number[];
    close(budget,Number(values.spending)/12);close(required,Math.max(0,budget-ia-ib));
    close(unused,Math.max(0,ia+ib-budget));close(paid+unfunded,required);close(closing,opening-paid+growth);
    assert.ok(opening>=0&&closing>=0&&paid>=0&&unfunded>=0);
  }
  // Independent discounted sum, using outputs rather than mirroring the backward recurrence.
  const growth=((1+Number(values.post_return)/100)/(1+Number(values.inflation)/100))**(1/12);
  close(Number(r.metrics[1].value),d.rows.reduce((sum,row,i)=>sum+Number(row[5])/growth**i,0)+Number(values.terminal_reserve)/growth**d.rows.length);
  const link=new URL(calculationLink('https://www.calculatorfree.io','/coast-fire-calculator',m,values,true));
  const parsed=sharedInputs(c,link.search,link.hash)!;assert.equal(parsed.mode.id,m.id);assert.deepEqual(parsed.values,values);
  assert.deepEqual(run(parsed.values),r);
});
test('Calendar month parser is strict, timezone-free and round trips',()=>{
  for(const v of ['1900-01','2026-12','2086-12','2300-12'])assert.equal(coastMonthText(coastMonth(v)),v);
  for(const v of ['2026-00','2026-13','2026-1','26-12','2026-12-01','2026-12Z','1899-12','2301-01',''])assert.throws(()=>coastMonth(v));
});
test('Income dates, disabled drafts, units and unsupported numeric ranges are validated',()=>{
  const invalid:Values[]=[
    {plan_month:'2026-13'},{retire_month:'2020-12'},{end_month:'2051-12'},
    {balance:'-1'},{monthly:'NaN'},{spending:'0'},{post_return:'-100'},{balance:'1000000001'},{end_month:'2147-12'},
    {income_a_enabled:'Yes',income_a_basis:'Nominal dollars when this income starts',income_a_start_month:'2025-12'},
    {income_a_enabled:'Yes',income_a_stop_month:'2050-12'},
    {income_a_enabled:'Yes',income_a_start_month:'2090-12'},
    {income_a_enabled:'Yes',income_a_basis:'unknown'},
  ];
  for(const over of invalid)assert.throws(()=>run(over));
  assert.deepEqual(run({income_a_enabled:'No',income_a_start_month:'bad',income_a_amount:'-1'}),run());
  assert.deepEqual(run({partner_balance:'bad',partner_monthly:'-1'}),run());
  assert.throws(()=>run({household:'Couple',partner_balance:'-1'}));
  assert.throws(()=>run({pre_return:'-99.99',inflation:'100',plan_month:'2026-12',retire_month:'2140-12',end_month:'2146-12'}),/range|precision/);
});
test('Couple uses one timeline and combines assets and deposits exactly once',()=>{
  const couple=run({household:'Couple',balance:'70000',partner_balance:'80000',monthly:'400',partner_monthly:'600'});
  const single=run({balance:'150000',monthly:'1000'});
  assert.deepEqual(couple.metrics,single.metrics);assert.deepEqual(couple.rows,single.rows);assert.deepEqual(couple.additionalTables,single.additionalTables);
  assert.equal(coastIncomeFieldVisible({household:'Individual'},'partner_balance'),false);
  assert.equal(coastIncomeFieldVisible({income_a_enabled:'No'},'income_a_amount'),false);
  assert.equal(coastIncomeFieldVisible({income_a_enabled:'No'},'income_a_enabled'),true);
});
test('A penny below the exact zero-return threshold is not rounded into a funding milestone',()=>{
  const v={plan_month:'2026-12',retire_month:'2027-12',end_month:'2029-12',spending:'12000',pre_return:'0',post_return:'0',inflation:'0',monthly:'0'};
  assert.equal(run({...v,balance:'24000'}).metrics[2].displayValue,'Now');
  assert.equal(run({...v,balance:'23999.99'}).metrics[2].displayValue,'Not reached by retirement');
});
test('Later income cannot erase the bridge, surplus cannot prepay later gaps, and reserve is independent',()=>{
  const v={plan_month:'2026-12',retire_month:'2027-12',end_month:'2029-12',spending:'12000',pre_return:'0',post_return:'0',inflation:'0',income_a_enabled:'Yes',income_a_amount:'24000',income_a_start_month:'2027-12',income_a_stop_month:'2028-12'};
  assert.equal(run(v).metrics[1].value,12000);
  assert.equal(run({...v,terminal_reserve:'1000'}).metrics[1].value,13000);
  assert.ok(run({...v,terminal_reserve:'1000000'}).metrics.find(x=>x.label==='Shortfall against your ending reserve')!.value>0);
});
test('New presentation and exports use the finite model scope, leaving the original mode default',async()=>{
  assert.equal(c.modes[0].id,'coast');const v=defaults(m),r=run();
  assert.equal(m.fields.length,27);assert.equal(v.income_a_enabled,'No');assert.equal(v.income_b_enabled,'No');assert.ok(!m.fields.some(f=>f.key==='withdrawal'));
  assert.equal(workspaceMetrics(c.id,m.id,r).primary.label,'Required portfolio today under this model');
  assert.ok(calculatorScope(c.id,m.id,v)!.includes('finite-horizon'));
  assert.ok(embedContext(c.id,v,m.id)!.scope.includes('finite-horizon'));
  assert.ok(resultTrend(c.id,m.id,v,r)!.points.length<=241);assert.equal(resultTrend(c.id,m.id,v,r)!.points.at(-1)!.balance,r.rows!.at(-1)![3]);
  assert.ok((await resultExportData(c.id,m,v,r)).scope!.includes('finite-horizon'));
});
test('Share-panel CSV and summary PNG retain the new model timing and do not borrow classic age assumptions',async()=>{
  const v=defaults(m),r=run(),data=await resultExportData(c.id,m,v,r);
  for(const table of resultTables(r)){
    const csv=tableText(table,'csv');assert.ok(csv.includes('2026-12')&&csv.includes('2086-12')&&csv.includes('excluded')&&csv.includes('month start'));
  }
  const summary=summaryPNGData(c.id,v,m.fields.filter(f=>coastIncomeFieldVisible(v,f.key)),data,false);
  assert.equal(summary.metrics.length,6);assert.equal(summary.metrics[0].label,'Required portfolio today under this model');
  assert.ok(summary.notes.join(' ').includes('finite-horizon'));
  assert.ok(!JSON.stringify(summary).includes('NaN'));assert.ok(!summary.notes.join(' ').includes('withdrawal input'));
  assert.ok(summary.details.inputs.some(i=>i.label==='Retirement starts'&&i.value==='2051-12'));
});
