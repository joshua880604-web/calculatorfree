import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculators, defaults, runCalculation} from '../src/lib/calculators';
import {minimumPaymentPlan} from '../src/lib/credit-minimum';
import {creditMinimumComparisonResult} from '../src/lib/credit-minimum-comparison';
import {creditMinimumComparisonMode, isCreditMinimumComparison, type CreditMinimumComparisonResult} from '../src/lib/credit-minimum-comparison-contract';
import {fixedPaymentHandoff} from '../src/lib/credit-minimum-handoff';
import {expansionFieldVisible} from '../src/lib/expansion-field-visibility';
import {calculationLink, sharedInputs} from '../src/lib/sharing';
import {switchModeInputs} from '../src/lib/mode-navigation';
import {resultTrend} from '../src/lib/result-trend';
import {firstPaymentParts} from '../src/lib/first-payment';
import {resultTables, tableText} from '../src/lib/share-formats';
import {calculatorSchema} from '../src/lib/seo';
import {resultContext} from '../src/lib/result-context';
import {resultExportData} from '../src/lib/result-export';
import type {Values} from '../src/lib/types';

const tool = calculators.find(c => c.id === 'credit-card-minimum-payment')!;
const original = tool.modes[0], mode = tool.modes[1], base = defaults(mode);
const compare = (over: Values = {}) => runCalculation(tool.id, mode.id, {...base, ...over}) as CreditMinimumComparisonResult;
test('Minimum comparison is a separate appended mode with independent fields and stable old defaults', () => {
  assert.equal(original.id, 'minimum'); assert.equal(mode.id, creditMinimumComparisonMode);
  assert.equal(original.fields.length, 6); assert.equal(mode.fields.length, 8);
  assert.deepEqual(defaults(original), {principal: '5000', rate: '24', minimum: '2', floor: '25', interest_extra: 'Yes', extra: '0'});
  assert.notEqual(mode.fields[0], original.fields[0]);
  assert.deepEqual(calculatorSchema(tool), calculatorSchema({...tool, modes: [original]}));
});
test('Three strategies preserve complete production schedules and full precision across varied inputs', () => {
  for (const over of [{}, {extra: '50'}, {rate: '19', principal: '7500', extra: '37.125'},
    {rate: '0', principal: '1200', extra: '25'}, {principal: '10'}, {principal: '.01'},
    {principal: '1000000000', rate: '100', minimum: '100', extra: '1000000000'}] as Values[]) {
    const values = {...base, ...over}, result = compare(values);
    assert.ok(isCreditMinimumComparison(result));
    assert.deepEqual(result.creditMinimumComparison.paths.map(p => p.key), ['minimum', 'extra', 'fixed']);
    for (const path of result.creditMinimumComparison.paths) {
      assert.equal(path.status, 'ready');
      if (path.key !== 'fixed') {
        const source = minimumPaymentPlan({balance: Number(values.principal), apr: Number(values.rate), percent: Number(values.minimum), floor: Number(values.floor), interestExtra: values.interest_extra === 'Yes', extra: path.key === 'extra' ? Number(values.extra) : 0});
        assert.deepEqual(path.sourceMinimum, source);
        assert.equal(path.interest, source.total); assert.equal(path.totalPayments, source.totalPayments);
        const old = runCalculation(tool.id, original.id, {...values, extra: path.key === 'extra' ? values.extra : '0'});
        assert.deepEqual(path.sourceMinimum.rows, old.rows);
      } else {
        const old = runCalculation('credit-card', 'payment', {principal: values.principal, rate: values.rate, payment: String(result.creditMinimumComparison.effectiveFixedBudget)});
        assert.deepEqual(path.sourceResult, old);
      }
      assert.deepEqual(result.additionalTables!.find(t => t.title.startsWith(path.label))!.rows, path.sourceMinimum?.rows ?? path.sourceResult!.rows);
    }
    assert.equal(result.annualRows, undefined); assert.equal(resultTrend(tool.id, mode.id, values, result), null);
    assert.equal(firstPaymentParts(tool.id, result), null);
  }
});
test('Default matching includes extra, keeps duplicate strategies, and is not an equal-lifetime-budget comparison', () => {
  const a = compare(), b = compare({extra: '50'});
  assert.equal(a.creditMinimumComparison.effectiveFixedBudget, 200);
  assert.deepEqual(a.creditMinimumComparison.paths.map(p => p.months), [138, 138, 36]);
  assert.equal(b.creditMinimumComparison.effectiveFixedBudget, 250);
  assert.deepEqual(b.creditMinimumComparison.paths.map(p => p.months), [138, 53, 26]);
  assert.deepEqual(b.creditMinimumComparison.paths.map(p => p.interest), [4625.069128731746, 2273.9414443917904, 1449.3641423448164]);
  assert.match(b.notes![0], /not an equal-lifetime-budget/);
});
test('Manual fixed amounts below the modeled minimum are unavailable while equality is supported', () => {
  for (const payment of ['0', '199.99']) {
    const r = compare({fixed_basis: 'Enter fixed amount', fixed_payment: payment});
    assert.equal(r.creditMinimumComparison.paths[2].status, 'below-minimum');
    assert.equal(r.rows![2][3], 'Not available'); assert.equal(r.additionalTables!.length, 2);
    assert.equal(fixedPaymentHandoff(mode.id, {...base, fixed_payment: payment}, r), null);
  }
  assert.equal(compare({fixed_basis: 'Enter fixed amount', fixed_payment: '200'}).creditMinimumComparison.paths[2].status, 'ready');
});
test('Non-amortizing baseline does not suppress successful extra and fixed strategies', () => {
  const r = compare({minimum: '1', interest_extra: 'No', extra: '60'});
  assert.deepEqual(r.creditMinimumComparison.paths.map(p => p.status), ['non-amortizing', 'ready', 'ready']);
  assert.deepEqual(r.creditMinimumComparison.paths.map(p => p.months), [undefined, 171, 122]);
  assert.equal(r.additionalTables!.length, 2);
  const none = compare({minimum: '1', interest_extra: 'No'});
  assert.deepEqual(none.creditMinimumComparison.paths.map(p => p.status), Array(3).fill('non-amortizing'));
  assert.equal(none.additionalTables!.length, 0);
  const fixedOnly = compare({minimum: '0', floor: '0', fixed_basis: 'Enter fixed amount', fixed_payment: '250'});
  assert.equal(fixedOnly.creditMinimumComparison.paths[2].status, 'ready');
});
test('Comparison 1200-month boundary is independent from the unchanged fixed model limit', () => {
  const v = {rate: '0', minimum: '0', floor: '1', fixed_basis: 'Enter fixed amount', fixed_payment: '1'};
  for (const n of [1199, 1200]) assert.ok(compare({...v, principal: String(n)}).creditMinimumComparison.paths.every(p => p.status === 'ready' && p.months === n));
  for (const n of [1201, 5000, 20000]) assert.ok(compare({...v, principal: String(n)}).creditMinimumComparison.paths.every(p => p.status === 'limit-exceeded'));
  assert.equal(runCalculation('credit-card', 'payment', {principal: '5000', rate: '0', payment: '1'}).rows!.length, 5000);
  const payment = String(.01 / 1200.01);
  const edge = compare({...v, principal: '.01', floor: '0', fixed_payment: payment}).creditMinimumComparison.paths[2];
  const old = runCalculation('credit-card', 'payment', {principal: '.01', rate: '0', payment});
  assert.equal(old.rows!.length, 1200); assert.equal(edge.status, 'ready');
  assert.deepEqual(edge.sourceResult, old);
});
test('Zero balance and last-payment caps are explicit, without changing the legacy fixed zero-balance error', () => {
  const zero = compare({principal: '0'});
  assert.ok(zero.creditMinimumComparison.paths.every(p => p.status === 'zero-balance' && p.months === 0 && p.interest === 0));
  assert.equal(zero.additionalTables!.length, 0); assert.equal(fixedPaymentHandoff(mode.id, {...base, principal: '0'}, zero), null);
  assert.throws(() => runCalculation('credit-card', 'payment', {principal: '0', rate: '24', payment: '250'}), /Balance must be greater than zero/);
  assert.ok(compare({principal: '10', fixed_basis: 'Enter fixed amount', fixed_payment: '250'}).creditMinimumComparison.paths.every(p => p.firstPayment === 10.2 && p.totalPayments === 10.2));
});
test('Inactive manual drafts survive real production serialization without affecting matching calculation', () => {
  for (const draft of ['', 'invalid', 'Infinity', '-1', '1000000001']) {
    const values = {...base, extra: '50', fixed_payment: draft};
    const url = new URL(calculationLink('https://www.calculatorfree.io', '/credit-card-minimum-payment-calculator', mode, values, true));
    const restored = sharedInputs(tool, url.search, url.hash)!;
    assert.deepEqual(restored.values, values); assert.deepEqual(compare(values), compare(restored.values));
    assert.equal(expansionFieldVisible(tool.id, values, 'fixed_payment'), false);
    assert.throws(() => compare({...values, fixed_basis: 'Enter fixed amount'}));
    assert.equal(expansionFieldVisible(tool.id, {...values, fixed_basis: 'Enter fixed amount'}, 'fixed_payment'), true);
  }
});
test('New comparison rejects active invalid inputs instead of hiding errors as unavailable strategies', () => {
  for (const over of [{principal: '.005'}, {principal: '-1'}, {principal: '1000000001'}, {rate: '101'}, {rate: '-1'}, {minimum: '101'}, {extra: '-1'}, {floor: 'NaN'}, {interest_extra: 'unknown'}, {fixed_basis: 'unknown'}, {principal: ''}] as Values[]) assert.throws(() => compare(over));
  assert.throws(() => creditMinimumComparisonResult({...base, rate: 'Infinity'}));
});
test('Two target modes carry common inputs and restore the manual draft through production mode navigation', () => {
  const values = {...base, principal: '7500', rate: '19', fixed_basis: 'Enter fixed amount', fixed_payment: '275.123'};
  const old = switchModeInputs(tool.id, mode, original, values, {});
  const back = switchModeInputs(tool.id, original, mode, {...old.values, extra: '80'}, old.drafts);
  assert.deepEqual(back.values, {...values, extra: '80'});
});
test('Handoffs retain raw payment precision through the production fixed-payment parser and full result', () => {
  for (const over of [{extra: '37.125', principal: '7500', rate: '19'}, {fixed_basis: 'Enter fixed amount', fixed_payment: '275.123'}] as Values[]) {
    const values = {...base, ...over}, r = compare(values), href = fixedPaymentHandoff(mode.id, values, r)!;
    const u = new URL(href, 'https://www.calculatorfree.io'), dest = calculators.find(c => c.id === 'credit-card')!;
    const restored = sharedInputs(dest, u.search, u.hash)!;
    assert.equal(restored.mode.id, 'payment');
    assert.deepEqual(restored.values, {principal: values.principal, rate: values.rate, payment: String(r.creditMinimumComparison.effectiveFixedBudget)});
    assert.deepEqual(runCalculation(dest.id, restored.mode.id, restored.values), r.creditMinimumComparison.paths[2].sourceResult);
  }
  const oldValues = {...defaults(original), extra: '37.125'}, old = runCalculation(tool.id, original.id, oldValues);
  assert.match(fixedPaymentHandoff('minimum', oldValues, old)!, /payment=237.125/);
  assert.equal(fixedPaymentHandoff('minimum', oldValues, null), null);
});
test('New comparison exports all three strategies and schedules without misrepresenting the summary image', async () => {
  const r = compare({extra: '50'}), tables = resultTables(r);
  assert.equal(tables.length, 4); assert.match(tableText(tables[0], 'csv'), /Minimum plus extra/);
  assert.ok(tables.slice(1).every(t => t.columns[1] === 'Payment (USD)' && t.rows.length > 0));
  const invalid = compare({fixed_basis: 'Enter fixed amount', fixed_payment: '199.99'});
  assert.match(tableText(resultTables(invalid)[0], 'csv'), /below the first modeled minimum/);
  assert.match(resultContext(tool.id, mode.id, base, r)!, /share image shows inputs and first-payment figures/);
  const card = await resultExportData(tool.id, mode, base, r);
  assert.match(card.copy.interpretation!, /all three paths/);
  assert.match(resultContext(tool.id, original.id, defaults(original), runCalculation(tool.id, original.id, defaults(original)))!, /this is not a fixed-total-payment plan/);
});
