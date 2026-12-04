import {minimumPaymentPlan, type MinimumPlan} from './credit-minimum';
import {duration} from './finance';
import {loanResult} from './calculators/helpers';
import {addYearlySchedule} from './schedules';
import {money, num, select, number as read, type Field, type Mode, type Values} from './types';
import {creditMinimumComparisonMode, type CreditMinimumPath, type CreditMinimumPathKey, type CreditMinimumComparisonResult} from './credit-minimum-comparison-contract';
import {fixedPaymentBases} from './credit-minimum-comparison-inputs';

const labels: Record<CreditMinimumPathKey, string> = {
  minimum: 'Minimum only', extra: 'Minimum plus extra', fixed: 'Fixed monthly payment',
};
const reasons = {
  'non-amortizing': 'This payment does not reduce the balance under these assumptions. No payoff estimate is available.',
  'below-minimum': 'This fixed payment is below the first modeled minimum. Increase it or review your minimum-payment assumptions. Your actual statement may require a different amount.',
  'limit-exceeded': 'This path does not repay the balance within the 1,200-month comparison limit.',
};
const unavailable = (key: CreditMinimumPathKey, status: keyof typeof reasons): CreditMinimumPath =>
  ({key, label: labels[key], status, reason: reasons[status]});
function firstMinimum(input: MinimumPlan, balance = input.balance) {
  const interest = balance * input.apr / 1200;
  return Math.min(balance + interest, Math.max(input.floor, balance * input.percent / 100 + (input.interestExtra ? interest : 0)));
}
const lessThanMinimum = (payment: number, minimum: number) =>
  payment < minimum - 8 * Number.EPSILON * Math.max(1, Math.abs(payment), Math.abs(minimum));

export function creditMinimumComparisonResult(values: Values): CreditMinimumComparisonResult {
  const amount = (key: string) => {
    const value = read(values, key);
    if (value < 0 || value > 1e9) throw Error('Enter nonnegative USD amounts up to one billion.');
    return value;
  };
  const principal = amount('principal'), apr = read(values, 'rate'), percent = read(values, 'minimum');
  if (principal > 0 && principal < .01) throw Error('Enter a balance of zero or at least $0.01.');
  if (apr < 0 || apr > 100 || percent < 0 || percent > 100) throw Error('Use an APR and minimum percentage between 0% and 100%.');
  if (!['Yes', 'No'].includes(values.interest_extra)) throw Error('Choose whether monthly interest is added to the percentage amount.');
  if (!fixedPaymentBases.includes(values.fixed_basis)) throw Error('Choose a fixed-payment comparison.');
  const input: MinimumPlan = {balance: principal, apr, percent, floor: amount('floor'), extra: amount('extra'), interestExtra: values.interest_extra === 'Yes'};
  const initialMinimum = principal === 0 ? 0 : firstMinimum(input);
  const initialPayment = principal === 0 ? 0 : Math.min(principal + principal * apr / 1200, initialMinimum + input.extra);
  const manual = values.fixed_basis === 'Enter fixed amount';
  // Inactive drafts remain shareable but do not participate in validation or calculation.
  const enteredBudget = manual ? amount('fixed_payment') : initialPayment;
  const fixedBudget = principal === 0 ? 0 : enteredBudget;
  function minimumPath(key: 'minimum' | 'extra'): CreditMinimumPath {
    try {
      const plan = minimumPaymentPlan({...input, extra: key === 'minimum' ? 0 : input.extra});
      if (plan.months > 1200) return unavailable(key, 'limit-exceeded');
      return {key, label: labels[key], status: 'ready', firstPayment: plan.firstPayment, months: plan.months,
        interest: plan.total, totalPayments: plan.totalPayments, sourceMinimum: plan};
    } catch (error) {
      // Only the documented numerical boundaries are unavailable strategies.
      // Unexpected errors propagate to the normal calculator error boundary.
      if (error instanceof Error && error.message === 'Minimum payment plus extra does not cover interest. Increase the payment or review the minimum rule.') return unavailable(key, 'non-amortizing');
      if (error instanceof Error && error.message === 'Balance is not repaid within the supported 1,000-year term.') return unavailable(key, 'limit-exceeded');
      throw error;
    }
  }
  function fixedPath(): CreditMinimumPath {
    if (lessThanMinimum(fixedBudget, initialMinimum)) return unavailable('fixed', 'below-minimum');
    // Preserve the existing fixed model's exact APR conversion and summation order.
    const rate = apr / 100 / 12;
    if (fixedBudget <= principal * rate) return unavailable('fixed', 'non-amortizing');
    const term = duration(principal, fixedBudget, rate);
    // The shared engine's fractional-cent balance cutoff can finish in 1,200
    // rows even when the analytic duration is slightly longer. Apply our
    // comparison limit to the actual schedule, retaining the engine's bound.
    if (term > 12000) return unavailable('fixed', 'limit-exceeded');
    const result = addYearlySchedule(loanResult(principal, rate, term, {}, fixedBudget));
    if (result.rows!.length > 1200) return unavailable('fixed', 'limit-exceeded');
    for (let i = 0; i < result.rows!.length; i++) {
      const opening = i === 0 ? principal : Number(result.rows![i - 1][4]);
      if (lessThanMinimum(Number(result.rows![i][1]), firstMinimum(input, opening))) return unavailable('fixed', 'below-minimum');
    }
    return {key: 'fixed', label: labels.fixed, status: 'ready', firstPayment: Number(result.rows![0]?.[1] ?? 0),
      months: result.rows!.length, interest: result.metrics[1].value, totalPayments: result.metrics[2].value, sourceResult: result};
  }
  const paths: CreditMinimumPath[] = principal === 0
    ? (['minimum', 'extra', 'fixed'] as const).map(key => ({key, label: labels[key], status: 'zero-balance', firstPayment: 0, months: 0, interest: 0, totalPayments: 0}))
    : [minimumPath('minimum'), minimumPath('extra'), fixedPath()];
  return {
    metrics: [money('Starting balance', principal), money('Initial modeled minimum payment', initialMinimum),
      money('Initial payment including extra', initialPayment), money('Fixed monthly payment used', fixedBudget)],
    columns: ['Strategy', 'Status', 'First payment (USD)', 'Payoff time (months)', 'Total interest (USD)', 'Total payments (USD)'],
    rows: paths.map(path => [path.label, path.status === 'ready' ? 'Repaid within model' : path.status === 'zero-balance' ? 'No balance to repay' : path.reason!,
      path.firstPayment ?? 'Not available', path.months ?? 'Not available', path.interest ?? 'Not available', path.totalPayments ?? 'Not available']),
    additionalTables: paths.filter(path => path.status === 'ready').map(path => ({title: path.label + ' — monthly schedule',
      columns: ['Month', 'Payment (USD)', 'Interest (USD)', 'Principal (USD)', 'Balance (USD)'],
      rows: path.sourceMinimum?.rows ?? path.sourceResult!.rows!, note: 'Full calculated monthly schedule. Fractional cents are retained internally; display is rounded.'})),
    notes: [
      principal === 0 ? 'There is no balance to repay. All three modeled paths have zero payments and interest.' :
        manual ? 'The entered fixed payment is the total monthly payment, not an amount above the minimum.' :
          'The fixed payment matches the first payment including your extra amount. Later minimum-plus-extra payments can decline; the fixed payment stays level until the final capped payment. This is not an equal-lifetime-budget comparison.',
      ...(input.extra === 0 ? ['With no extra amount entered, Minimum only and Minimum plus extra are the same path.'] : []),
      'A single-balance monthly estimate with no new charges or fees. Interest uses opening balance × APR / 12; the user-defined minimum uses the larger of the dollar floor and the percentage amount, with monthly interest added only when Yes is selected. Actual statements may use daily interest, different minimum rules, and cent rounding. Check your current statement for the amount due.',
      'Each path is limited to 1,200 months. Unavailable paths have no invented payoff time or savings. This is not an issuer statement, credit-score forecast, affordability assessment or payment recommendation.',
      'The share image lists inputs and first-payment figures. Open the saved calculation link for all three strategies and their complete schedules.',
    ],
    creditMinimumComparison: {version: 1, effectiveFixedBudget: fixedBudget, fixedBasis: manual ? 'manual' : 'matched', paths},
  };
}

export function creditMinimumComparisonModeDefinition(fields: Field[]): Mode {
  return {id: creditMinimumComparisonMode, title: 'Compare Payment Strategies',
    description: 'Compare minimum-only payments, the minimum plus a fixed extra amount, and a fixed total monthly payment using the same balance and APR.',
    formula: 'Monthly interest = opening balance × APR / 12. Recalculate the minimum each month; add the selected fixed extra amount or keep the total monthly payment fixed. The final payment is capped at the amount owed.',
    fields: [...fields.map(field => ({...field, ...(field.options ? {options: [...field.options]} : {})})),
      {...select('fixed_basis', 'Fixed-payment comparison', [...fixedPaymentBases]), hint: 'Match the first payment including your extra amount, or enter a fixed total monthly amount. Later payments may differ.'},
      {...num('fixed_payment', 'Fixed total monthly payment', 250, '$'), max: 1e9, hint: 'The total you plan to pay each month, not an amount above the minimum.'}],
    calculate: creditMinimumComparisonResult};
}
