import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AmortizationExample, FirstYearComparison } from '../src/components/AmortizationExamples';
import { calculators, runCalculation } from '../src/lib/calculators';
import { sharedInputs } from '../src/lib/sharing';

const calc = calculators.find(c => c.id === 'amortization')!;
const first = renderToStaticMarkup(createElement(AmortizationExample));
const comparison = renderToStaticMarkup(createElement(FirstYearComparison));
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const cents = (n: string | number) => Number(n).toFixed(2);

function schedules(html: string) {
  return [...html.matchAll(/href="\/amortization-calculator(#calc=[^"]+)"/g)].map(m => {
    const { mode, values } = sharedInputs(calc, '', m[1].replaceAll('&amp;', '&'))!;
    const result = runCalculation(calc.id, mode.id, values);
    return { values, rows: result.rows!, annual: result.annualRows! };
  });
}

test('The two-payment mortgage example matches the preset, including opening balances and the principal change', () => {
  const [base] = schedules(first);
  assert.deepEqual(base.values, schedules(comparison)[0].values);
  const [a, b] = base.rows;
  for (const [x, y] of [[base.values.principal, a[5]], ...[2, 3, 4, 5].map(col => [a[col], b[col]])]) {
    assert.ok(first.includes('<td>' + usd.format(Number(x)) + '</td><td>' + usd.format(Number(y)) + '</td>'));
  }
  const change = Number(b[4]) - Number(a[4]);
  assert.equal(cents(change), '3.05');
  assert.equal(cents(Number(a[3]) - Number(b[3])), cents(change));
  assert.ok(first.includes(usd.format(change) + ' more principal'));
});

test('All three first-year plans reproduce the Decimal CSV, annual totals, savings and payoff terms', () => {
  const plans = schedules(comparison);
  assert.equal(plans.length, 3);
  const file = comparison.match(/href="(\/data\/repayment-comparisons\/[^"]+\.csv)"/)![1];
  const csv = readFileSync(new URL('../public' + file, import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1);
  assert.equal(csv.length, 36);
  assert.deepEqual(plans.map(p => p.rows.length), [120, 107, 108]);
  for (const [plan, { values, rows, annual }] of plans.entries()) {
    assert.deepEqual([values.principal, values.rate, values.years, values.months], ['100000', '6', '10', '0']);
    let interest = 0;
    for (let i = 0; i < 12; i++) {
      const row = rows[i];
      const entry = csv[plan * 12 + i].split(',');
      interest += Number(row[3]);
      assert.deepEqual(entry.slice(1, 5), [String(i + 1), row[1], '6%', '120']);
      assert.equal(entry[5], cents(i === 0 ? values.principal : rows[i-1][5]));
      assert.equal(entry[6], cents(plans[0].rows[i][2]));
      assert.equal(entry[7], cents(Number(row[2]) - Number(plans[0].rows[i][2])));
      assert.deepEqual(entry.slice(8), [...row.slice(2).map(cents), cents(interest)]);
    }
    assert.equal(cents(annual[0][3]), cents(interest));
    assert.equal(annual[0][5], rows[11][5]);
    assert.ok(comparison.includes('<td>' + usd.format(interest) + '</td><td>' + usd.format(Number(rows[11][5])) + '</td>'));
  }
  const difference = Number(plans[2].annual[0][3]) - Number(plans[1].annual[0][3]);
  assert.equal(cents(difference), '33.56');
  assert.ok(comparison.includes(usd.format(difference) + ' in first-year interest'));
});
