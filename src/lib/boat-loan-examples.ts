import { routeFor, runCalculation } from './calculators';
import { calculatorPresetHref } from './preset-links';
import type { Values } from './types';

// Complete, independent inputs. A change in the form defaults must not alter
// the published comparisons or links. Only evaluated during static export.
const loan = { price: '30000', down: '0', trade: '0', tax: '0', fees: '0', finance: 'No', rate: '7', years: '10' };
const purchase = { down: '10000', trade: '0', tax: '7', fees: '500', finance: 'Yes', rate: '7', years: '10' };
const withTax = { ...loan, down: '3000', tax: '7', fees: '500' };

function example(values: Values, mode: 'payment' | 'price' = 'payment') {
  const result = runCalculation('boat-loan', mode, values);
  const get = (key: string) => result.metrics.find(m => m.label === key)!.value;
  return {
    mode, values, href: calculatorPresetHref(routeFor('boat-loan'), mode, values),
    price: get('Boat price'), principal: get('Amount financed'), upfront: get('Upfront cash'),
    payment: get('Payment per period'), interest: get('Total interest'),
    balance: Number(result.rows![59][result.columns!.indexOf('Balance')]),
  };
}

export function boatExamples() {
  const base = example(loan);
  return {
    terms: [example({ ...loan, years: '5' }), base, example({ ...loan, years: '15' }), example({ ...loan, years: '20' })],
    rates: [example({ ...loan, rate: '6' }), base, example({ ...loan, rate: '8' }), example({ ...loan, rate: '9' })],
    amounts: ['20000','50000','75000'].map(price => example({ ...loan, price })),
    down: [example({ ...loan, down: '3000' }), example({ ...loan, down: '6000' })],
    taxes: [example(withTax), example({ ...withTax, finance: 'Yes' })],
    original: example({ ...purchase, price: '50000' }),
    budgets: ['500','700'].map(payment => example({ ...purchase, payment }, 'price')),
  };
}

export function boatComparisonCsv() {
  const { terms, rates, amounts, down, taxes, original, budgets } = boatExamples();
  const rows = [...new Set([...terms, ...rates, ...amounts, ...down, ...taxes, original, ...budgets])];
  const header = 'Mode,Boat price USD,Down payment USD,Trade-in USD,Sales tax %,Fees USD,Finance tax and fees,Annual interest %,Years,Upfront cash USD,Amount financed USD,Monthly payment USD,Balance after payment 60 USD,Total interest USD,Load inputs';
  return [header, ...rows.map(row => {
    const { down, trade, tax, fees, finance, rate, years } = row.values;
    return [row.mode, row.price.toFixed(2), down, trade, tax, fees, finance, rate, years,
      ...[row.upfront, row.principal, row.payment, row.balance, row.interest].map(n => n.toFixed(2)),
      'https://www.calculatorfree.io' + row.href].join(',');
  })].join('\r\n') + '\r\n';
}
