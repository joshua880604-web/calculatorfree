import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import CalculatorComparisonNotes from '../src/components/CalculatorComparisonNotes';
import notes from '../src/lib/calculator-comparison-notes.json';
import {calculators} from '../src/lib/calculators';

test('Investment comparison states evidence boundaries and links only the reviewed peer pages', () => {
  const entry = notes['investment-fee'];
  assert.deepEqual(entry.comparison.headers, ['Question or feature', 'CalculatorFree', 'NerdWallet advisor-fee page', 'Dinkytown US fee-comparison page']);
  assert.equal(entry.comparison.rows.length, 6);
  for (const row of entry.comparison.rows) assert.equal(row.length, 4);
  assert.match(entry.comparison.evidenceNote, /Unverified does not mean unavailable/);
  assert.match(entry.comparison.evidenceNote, /Peer results were not benchmarked with matched inputs/);
  assert.match(entry.comparison.evidenceNote, /does not rank numerical accuracy/);
  assert.deepEqual(entry.sources.map(s => s.href), [
    'https://www.nerdwallet.com/financial-advisors/calculators/financial-advisor-fee-calculator',
    'https://www.dinkytown.net/java/compare-investment-fees.html',
  ]);
});

test('Investment comparison remains static and accessible with its sources and worked-example link', () => {
  const html = renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id: 'investment-fee'}));
  assert.match(html, /role="region" tabindex="0" aria-labelledby="calculator-comparison-caption" aria-describedby="calculator-comparison-evidence"/);
  assert.equal((html.match(/scope="col"/g) ?? []).length, 4);
  assert.equal((html.match(/scope="row"/g) ?? []).length, 6);
  assert.match(html, /href="#worked-examples"/);
  assert.match(html, /href="https:\/\/www.investor.gov\/financial-tools-calculators\/financial-tools\/mutual-fund-analyzer"/);
  for (const source of notes['investment-fee'].sources) assert.ok(html.includes('href="' + source.href + '"'));
  assert.ok(!html.includes('<script'));
});

test('Investment comparison limits the return-basis switch and explains the released fee model', () => {
  const tool = calculators.find(c => c.id === 'investment-fee')!;
  const planning = tool.modes.find(m => m.id === 'planning')!;
  for (const id of ['impact', 'compare']) {
    assert.deepEqual(tool.modes.find(m => m.id === id)!.fields.find(f => f.key === 'basis')!.options, ['Before fund fees', 'After fund fees']);
  }
  assert.ok(!planning.fields.some(f => f.key === 'basis'));
  assert.deepEqual(planning.fields.find(f => f.key === 'frequency')!.options, ['Monthly', 'Annually', 'Weekly', 'Every other week', 'Quarterly']);
  assert.deepEqual(planning.fields.find(f => f.key === 'plan_tier_count_a')!.options, ['2', '3']);
  const sections = notes['investment-fee'].comparison.sections;
  assert.match(sections[1].text, /Reported fees then exclude fund expenses already embedded in that return/);
  assert.match(sections[1].text, /Flexible Fee Plan instead requires a before-fee effective annual return/);
  assert.match(sections[2].text, /do not add them together/);
  assert.match(sections[2].text, /A flat fee must be payable from the portfolio/);
  assert.match(sections[2].text, /does not establish better investment performance or advisory value/);
});
