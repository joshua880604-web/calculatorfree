import type {Result} from './types';

export const creditMinimumComparisonMode = 'compare-strategies';
export type CreditMinimumPathKey = 'minimum' | 'extra' | 'fixed';
export type CreditMinimumPathStatus = 'ready' | 'zero-balance' | 'non-amortizing' | 'below-minimum' | 'limit-exceeded';
export type CreditMinimumPath = {
  key: CreditMinimumPathKey;
  label: string;
  status: CreditMinimumPathStatus;
  reason?: string;
  firstPayment?: number;
  months?: number;
  interest?: number;
  totalPayments?: number;
  sourceResult?: Result;
  sourceMinimum?: {
    rows: number[][]; total: number; firstMinimum: number; firstPayment: number; months: number; totalPayments: number;
  };
};
export type CreditMinimumComparisonResult = Result & {
  creditMinimumComparison: {
    version: 1;
    effectiveFixedBudget: number;
    fixedBasis: 'matched' | 'manual';
    paths: CreditMinimumPath[];
  };
};
export function isCreditMinimumComparison(result: Result): result is CreditMinimumComparisonResult {
  return 'creditMinimumComparison' in result &&
    (result as CreditMinimumComparisonResult).creditMinimumComparison?.version === 1;
}
