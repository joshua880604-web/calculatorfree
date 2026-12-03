import type {Result, Values} from '@/lib/types';
import {isCreditMinimumComparison} from '@/lib/credit-minimum-comparison-contract';
import {fixedPaymentHandoff} from '@/lib/credit-minimum-handoff';
import SiteLink from './SiteLink';

export default function CreditMinimumComparison({mode, values, result}: {mode: string; values: Values; result: Result}) {
  const comparison = isCreditMinimumComparison(result);
  const href = fixedPaymentHandoff(mode, values, result);
  const format = (value: string | number, column: number) => typeof value === 'number'
    ? column === 3 ? String(value) : new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(value)
    : value;
  return <section data-credit-minimum-comparison={comparison ? 'strategies' : 'handoff'}>
    {comparison && <>
      <h3>Compare your payment strategies</h3>
      <p>The same starting balance and APR apply to all three paths. Compare the payment rules as well as the payoff time and cost.</p>
      <p className="table-help">Scroll horizontally to compare every result. All amounts are in USD.</p>
      <div className="table-scroll" role="region" aria-label="Payment strategy comparison" tabIndex={0}>
        <table><thead><tr>{result.columns!.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>{result.rows!.map((row, i) => <tr key={i}>{row.map((value, j) => j === 0
            ? <th scope="row" key={j}>{value}</th> : <td key={j}>{format(value, j)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </>}
    {href && <p><SiteLink href={href}>Explore this fixed monthly payment</SiteLink>. Your current balance, APR and this total monthly payment carry over. This opens a fixed-payment strategy, not a saved copy of your minimum-payment rule.</p>}
  </section>;
}
