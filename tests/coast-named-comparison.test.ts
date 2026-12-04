import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import CalculatorComparisonNotes from '../src/components/CalculatorComparisonNotes';
import notes from '../src/lib/calculator-comparison-notes.json';
import {guides} from '../src/lib/guides';

test('Named Coast comparison provides sources and distinguishes unverified capabilities from unavailable features', () => {
  const comparison = notes['coast-fire'].comparison;
  assert.deepEqual(comparison.headers, ['Question or feature', 'CalculatorFree', 'WalletBurst free web calculator', 'Coastyear']);
  assert.equal(comparison.rows.length, 8);
  for (const row of comparison.rows) assert.equal(row.length, comparison.headers.length);
  assert.match(comparison.evidenceNote, /not that it is unavailable/);
  assert.match(comparison.evidenceNote, /does not rank numerical accuracy/);
  assert.match(comparison.reference.text, /complete interactive field set was not verified/);
  assert.deepEqual(notes['coast-fire'].sources.map(s => s.href), [
    'https://walletburst.com/tools/coast-fire-calc/',
    'https://tools.walletburst.com/tools/coast-fire-calc/',
    'https://coastyear.com/methodology',
  ]);
  assert.equal(comparison.reference.href, 'https://www.nerdwallet.com/investing/calculators/coast-fire-calculator');
});

test('Coast comparison is server-rendered with accessible table headings, sources and model limitations', () => {
  const html = renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id: 'coast-fire'}));
  assert.match(html, /id="calculator-comparison-notes-heading"/);
  assert.match(html, /role="region" tabindex="0" aria-labelledby="calculator-comparison-caption" aria-describedby="calculator-comparison-evidence"/);
  assert.equal((html.match(/scope="col"/g) ?? []).length, 4);
  assert.equal((html.match(/scope="row"/g) ?? []).length, 8);
  assert.match(html, /<caption id="calculator-comparison-caption">/);
  assert.match(html, /two streams/);
  assert.match(html, /shared household retirement timeline/);
  assert.match(html, /market-risk probabilities/);
  assert.match(html, /href="#worked-examples"/);
  for (const source of notes['coast-fire'].sources) assert.ok(html.includes('href="' + source.href + '"'));
  assert.ok(!html.includes('<script'));
});

test('Optional named table keeps other comparison notes in their existing paragraph rendering', () => {
  for (const id of ['investment-fee', 'credit-card-minimum-payment'] as const) {
    const html = renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id}));
    const entry = notes[id];
    const expected = '<section aria-labelledby="calculator-comparison-notes-heading" data-calculator-comparison-notes="' + id + '"><h2 id="calculator-comparison-notes-heading">' + entry.heading + '</h2>' +
      entry.paragraphs.map(p => '<p>' + p + '</p>').join('') + entry.sources.map(s => '<p><a href="' + s.href + '">' + s.label + '</a></p>').join('') + '</section>';
    assert.equal(html, expected);
  }
  assert.equal(renderToStaticMarkup(createElement(CalculatorComparisonNotes, {id: 'unlisted-tool'})), '');
});

test('Pension FAQ distinguishes classic target from the released income timeline without changing its review date', () => {
  const faq = guides['coast-fire'].questions.find(q => q.question === 'How should I handle a pension that starts after my Coast FIRE retirement date?')!;
  assert.ok(faq);
  assert.match(faq.answer, /Classic Coast FIRE Projection does not model pension or Social Security cash flows/);
  assert.match(faq.answer, /Retirement Income Timeline/);
  assert.match(faq.answer, /A stop month is excluded/);
  assert.match(faq.answer, /Benefit eligibility, benefit amounts and taxes are not estimated/);
  assert.equal(guides['coast-fire'].checkedOn, '2026-10-31');
});
