import type {Values} from './types';

export const fixedPaymentBases = ['Match first payment', 'Enter fixed amount'];
export function creditMinimumComparisonFieldVisible(values: Values, key: string) {
  return key !== 'fixed_payment' || values.fixed_basis === 'Enter fixed amount';
}
