import {routeFor} from './catalog';
import {calculatorPresetHref} from './preset-links';
import {creditMinimumComparisonMode, isCreditMinimumComparison} from './credit-minimum-comparison-contract';
import type {Result, Values} from './types';

export function fixedPaymentHandoff(mode: string, values: Values, result: Result | null): string | null {
  if (!result) return null;
  let payment: number | undefined;
  if (mode === creditMinimumComparisonMode && isCreditMinimumComparison(result)) {
    if (result.creditMinimumComparison.paths.find(path => path.key === 'fixed')?.status !== 'ready') return null;
    payment = result.creditMinimumComparison.effectiveFixedBudget;
  } else if (mode === 'minimum') payment = result.metrics.find(metric => metric.label === 'Initial payment including extra')?.value;
  const principal = Number(values.principal), rate = Number(values.rate);
  if (!values.principal?.trim() || !values.rate?.trim() || !Number.isFinite(principal) || principal <= 0 ||
      !Number.isFinite(rate) || rate < 0 || rate > 100 || payment === undefined || !Number.isFinite(payment) || payment <= 0) return null;
  return calculatorPresetHref(routeFor('credit-card'), 'payment', {principal: values.principal, rate: values.rate, payment: String(payment)});
}
