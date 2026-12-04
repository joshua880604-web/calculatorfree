import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import CalculatorComparisonNotes from '../src/components/CalculatorComparisonNotes';
import notes from '../src/lib/calculator-comparison-notes.json';
import {calculators, routeFor} from '../src/lib/calculators';

test('Named credit comparison distinguishes official descriptions from unverified interactive behavior', () => {
  const entry = notes['credit-card-minimum-payment'];
  assert.deepEqual(entry.comparison.headers, ['Question or feature', 'CalculatorFree', 'Dinkytown minimum-payment page', 'Calculator.net credit-card page']);
  assert.equal(entry.comparison.rows.length, 5);
  for (const row of entry.comparison.rows) assert.equal(row.length, 4);
  assert.match(entry.comparison.evidenceNote, /Unverified does not mean unavailable/);
  assert.match(entry.comparison.evidenceNote, /does not rank numerical accuracy/);
  assert.match(entry.comparison.rows[1][2], /floor editability unverified/);
  assert.match(entry.comparison.rows[1][3], /changing-minimum behavior and floor unverified/);
  assert.deepEqual(entry.sources.map(s => s.href), [
    'https://www.dinkytown.net/java/credit-card-minimum-payment-calculator.html',
    'https://www.calculator.net/credit-card-calculator.html',
  ]);
});

test('Credit comparison renders without a standalone reference and supplies accessible static table and source links', () => {
  const html = renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id: 'credit-card-minimum-payment'}));
  assert.match(html, /id="calculator-comparison-notes-heading"/);
  assert.match(html, /role="region" tabindex="0" aria-labelledby="calculator-comparison-caption" aria-describedby="calculator-comparison-evidence"/);
  assert.equal((html.match(/scope="col"/g) ?? []).length, 4);
  assert.equal((html.match(/scope="row"/g) ?? []).length, 5);
  assert.equal((html.match(/href="https:\/\//g) ?? []).length, 2);
  assert.ok(!html.includes('NerdWallet reference'));
  assert.ok(!html.includes('Bankrate'));
  assert.ok(!html.includes('<script'));
  assert.match(html, /Full monthly schedules for supported paths/);
  for (const source of notes['credit-card-minimum-payment'].sources) assert.ok(html.includes('href="' + source.href + '"'));
});

test('Credit comparison explains unequal lifetime budgets and links to the existing deadline tool', () => {
  const sections = notes['credit-card-minimum-payment'].comparison.sections;
  assert.match(sections[0].text, /Matching the first payment does not make later payments or lifetime budgets equal/);
  assert.match(sections[1].text, /no new purchases, fees, promotional rate changes or multiple APR balances/);
  assert.match(sections[1].text, /Use your statement for the actual amount due/);
  const deadline = sections[2];
  assert.equal(deadline.link?.href, routeFor('credit-card').replace(/\.html$/, ''));
  assert.ok(calculators.find(c => c.id === 'credit-card')!.modes.some(m => m.id === 'term'));
  const html = renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id: 'credit-card-minimum-payment'}));
  assert.match(html, /href="\/single-credit-card-payoff-calculator"/);
});
