import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import CardMinimumExamples from '../src/components/CardMinimumExamples';
import {cardMinimumResult} from '../src/lib/calculators/credit-card-minimum-payment';
import {creditMinimumComparisonResult} from '../src/lib/credit-minimum-comparison';

const html = renderToStaticMarkup(createElement(CardMinimumExamples));
const presets = [...html.matchAll(/href="\/credit-card-minimum-payment-calculator#calc=([^"]+)"/g)]
  .map(match => Object.fromEntries(new URLSearchParams(match[1].replaceAll('&amp;', '&'))));

test('The first-payment table links to the exact rule, balance and APR used for each displayed amount', () => {
  const links = presets.filter(p => p.mode === 'minimum' && p.minimum === '2' && p.interest_extra === 'Yes');
  const cells = [...html.matchAll(/<td><a [^>]*>([^<]+)<\/a><\/td>/g)].map(m => m[1]);
  const expected = [
    [20, 20, 20.40], [500, 25, 25], [3000, 60, 120],
    [4500, 90, 180], [5000, 100, 200], [15000, 300, 600],
  ];
  assert.equal(cells.length, expected.length * 2);
  for (const [i, [balance, zero, standard]] of expected.entries()) {
    for (const [j, rate] of [0, 24].entries()) {
      const preset = links[2 * i + j];
      assert.equal(Number(preset.principal), balance);
      assert.equal(Number(preset.rate), rate);
      const minimum = cardMinimumResult(preset).metrics[0].value;
      assert.equal(minimum, rate === 0 ? zero : standard);
      assert.equal(cells[2 * i + j], '$' + minimum.toFixed(2));
    }
  }
  const percentOnly = presets.find(p => p.interest_extra === 'No')!;
  assert.deepEqual(cardMinimumResult(percentOnly).rows![0], [1, 90, 60, 30, 2970]);
});

test('The 0% comparison link reproduces both payments and the balance after 12 payments for all three strategies', () => {
  const preset = presets.find(p => p.mode === 'compare-strategies')!;
  const {paths} = creditMinimumComparisonResult(preset).creditMinimumComparison;
  const expected = {minimum: [60, 58.80, 2354.15], extra: [250, 245, 274.54], fixed: [250, 250, 0]};
  const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  assert.equal(paths.length, 3);
  for (const path of paths) {
    const rows = path.sourceMinimum?.rows ?? path.sourceResult!.rows!;
    const figures = [rows[0][1], rows[1][1], rows[11][4]].map(value => Number(Number(value).toFixed(2)));
    assert.deepEqual(figures, expected[path.key]);
    assert.ok(html.includes(figures.map(value => '<td>' + usd.format(value) + '</td>').join('')));
  }
});
