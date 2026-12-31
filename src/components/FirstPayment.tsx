import { firstPaymentParts } from '@/lib/first-payment';
import type { MinimumPlan } from '@/lib/credit-minimum';
import type { Result } from '@/lib/types';
import './repayment-help.css';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function MinimumBreakdown({ rule, interest }: { rule: MinimumPlan; interest: number }) {
  const {balance, percent, floor, interestExtra} = rule;
  const portion = balance * percent / 100;
  const amount = interestExtra ? portion + interest : portion;
  let floorCheck = `This meets the ${usd.format(floor)} floor.`;
  if (floor > balance + interest) {
    floorCheck = `The amount owed caps the minimum at ${usd.format(balance + interest)}.`;
  } else if (amount < floor) {
    floorCheck = `The payment floor raises the minimum to ${usd.format(floor)}.`;
  }
  return (
    <p>
      {percent}% of {usd.format(balance)} is {usd.format(portion)}.{' '}
      {interestExtra
        ? `Adding ${usd.format(interest)} in interest gives ${usd.format(amount)}.`
        : 'The percentage alone sets the payment before the floor applies.'}{' '}
      {floorCheck}
    </p>
  );
}

export default function FirstPayment({ id, result }: { id: string; result: Result & { minimumRule?: MinimumPlan } }) {
  const parts = firstPaymentParts(id, result);
  if (!parts) return null;
  const balanceAtFiveYears = id === 'boat-loan' ? result.rows?.[59]?.[result.columns!.indexOf('Balance')] : undefined;
  return <section className="first-payment-explanation" aria-labelledby="first-payment-heading">
    <h3 id="first-payment-heading">Your first monthly payment</h3>
    {result.minimumRule && <MinimumBreakdown rule={result.minimumRule} interest={parts.interest}/>}
    <p>Of the {usd.format(parts.payment)} payment, <strong>{usd.format(parts.interest)} is interest</strong> and <strong>{usd.format(parts.principal)} reduces principal</strong>. The balance after this payment is {usd.format(parts.balance)}.</p>
    {id === 'boat-loan'
      ? typeof balanceAtFiveYears === 'number' && <p>After five years (60 payments), your remaining principal is <strong>{usd.format(balanceAtFiveYears)}</strong>.</p>
      : <p>This includes any extra payment due in the first month. Amounts are rounded to cents.</p>}
  </section>;
}
