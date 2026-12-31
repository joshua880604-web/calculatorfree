import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BoatLoanExamples from '../src/components/BoatLoanExamples';
import { boatComparisonCsv } from '../src/lib/boat-loan-examples';
import { calculators, defaults, runCalculation } from '../src/lib/calculators';
import { firstPaymentParts } from '../src/lib/first-payment';
import { sharedInputs } from '../src/lib/sharing';
import { workspaceMetrics } from '../src/lib/workspace-layout';

const calc = calculators.find(c => c.id === 'boat-loan')!;
const html = renderToStaticMarkup(createElement(BoatLoanExamples)).replaceAll('&amp;', '&');
const csv = boatComparisonCsv().trim().split(/\r?\n/).slice(1).map(row => row.split(','));
const cents = (v: number) => v.toFixed(2);
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);

test('Boat CSV links restore 17 distinct complete scenarios and match independent present values', () => {
  assert.equal(csv.length, 17);
  assert.equal(new Set(csv.map(r => r.at(-1))).size, 17);
  let periods = 0;
  for (const row of csv) {
    assert.equal(row.length, 15);
    const url = new URL(row[14]);
    assert.equal(url.origin + url.pathname, 'https://www.calculatorfree.io/boat-loan-calculator');
    const { mode, values: v } = sharedInputs(calc, '', url.hash)!;
    assert.equal(mode.id, row[0]);
    assert.deepEqual(Object.keys(v).sort(), Object.keys(defaults(mode)).sort());
    assert.deepEqual(row.slice(2, 9), [v.down,v.trade,v.tax,v.fees,v.finance,v.rate,v.years]);
    const rate = Number(v.rate)/1200, months = 12*Number(v.years);
    const pv = (n: number) => (1 - (1 + rate)**(-n))/rate;
    const finance = Number(v.finance === 'Yes'), tax = Number(v.tax) / 100;
    const price = mode.id === 'price'
      ? (Number(v.payment)*pv(months) + Number(v.down) + Number(v.trade) - finance*Number(v.fees))/(1+finance*tax)
      : Number(v.price);
    const charges = price*tax + Number(v.fees);
    const financed = price - Number(v.down) - Number(v.trade) + finance*charges;
    const monthly = financed/pv(months);
    assert.equal(row[1], cents(price));
    assert.deepEqual(row.slice(9,14), [Number(v.down)+(1-finance)*charges, financed, monthly, monthly*pv(months-60), months*monthly-financed].map(cents));
    const result = runCalculation(calc.id, mode.id, v);
    const {primary, highlights} = workspaceMetrics(calc.id, mode.id, result);
    near(primary.value, mode.id === 'price' ? price : monthly);
    near(highlights.find(m => m.label === 'Amount financed')!.value, financed);
    assert.equal(result.rows!.length, months);
    for (const [i,entry] of result.rows!.entries()) {
      const opening = monthly*pv(months-i);
      near(Number(entry[1]), monthly);
      near(Number(entry[2]), opening*rate);
      near(Number(entry[3]), monthly-opening*rate);
      near(Number(entry[4]), monthly*pv(months-i-1));
      periods++;
    }
  }
  assert.equal(periods, 2160);
});

test('Visible boat comparisons are reproducible from the CSV, with term, rate and tax differences', () => {
  const links = [...html.matchAll(/href="(\/boat-loan-calculator#calc=[^"]+)"/g)];
  assert.equal(links.length, 15);
  for (const [,href] of links) assert.ok(csv.some(r => r[14] === 'https://www.calculatorfree.io' + href));
  const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format;
  const body = [...html.matchAll(/<tbody>(.*?)<\/tbody>/g)];
  assert.equal(body.length, 3);
  for (const [table, [,markup]] of body.entries()) {
    const rows = [...markup.matchAll(/<tr>.*?href="([^"]+)".*?<\/th>(.*?)<\/tr>/g)];
    assert.equal(rows.length, [4,4,2][table]);
    for (const [,href,fields] of rows) {
      const record = csv.find(r => r[14].endsWith(href))!;
      const keys = [[11,12,13],[11,13],[9,10,11]][table];
      assert.equal(fields, keys.map(k=>'<td>'+usd(Number(record[k]))+'</td>').join(''));
    }
  }
  for(const amount of ['$115.74','$8,285.86','$31.70','$3,804.23','$1,022.58','$49,124.46','$65,222.85'])assert.ok(html.includes(amount),amount);
});

test('Zero-rate, short terms, cash purchase and trade-ins use the actual payment schedule', () => {
  const input = { ...defaults(calc.modes[0]), price:'20000', down:'5000', trade:'3000', fees:'500', tax:'7', finance:'No', rate:'0', years:'1' };
  const run = (down:string) => runCalculation(calc.id,'payment',{...input,down});
  const result = run('5000');
  assert.deepEqual(firstPaymentParts(calc.id,result),{payment:1000,principal:1000,interest:0,balance:11000});
  assert.equal(result.metrics.find(m=>m.label==='Upfront cash')!.value,6900);
  assert.equal(result.rows!.length,12);
  assert.equal(firstPaymentParts(calc.id,run('17000')),null);
  assert.throws(()=>run('18000'),/Financed balance/);
});
