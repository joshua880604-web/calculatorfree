import { boatExamples } from '@/lib/boat-loan-examples';
import SiteLink from './SiteLink';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format;

export default function BoatLoanExamples() {
  const { terms, rates, taxes, down, budgets } = boatExamples();
  const [, ten, , twenty] = terms;
  const [upfront, financed] = taxes;

  return (
    <section className="search-tasks repayment-task-links boat-examples" aria-labelledby="boat-payment-example-heading">
      <h2 id="boat-payment-example-heading">How much is the monthly payment on a $30,000 boat?</h2>
      <p>Borrowing the full $30,000 costs <strong>{usd(ten.payment)} a month</strong> at a fixed 7% annual rate over 10 years. With 10% down, you borrow $27,000 and pay <strong>{usd(down[0].payment)} a month</strong>. Both examples assume no trade-in, tax or fees.</p>
      <p>Choose a down payment to load the example. This replaces the current calculator inputs.</p>
      <p className="boat-example-links">
        <SiteLink href={ten.href}>0% down</SiteLink>
        <SiteLink href={down[0].href}>10% down</SiteLink>
        <SiteLink href={down[1].href}>20% down</SiteLink>
      </p>

      <h3 id="use-boat-loan-term">What if I sell the boat after five years?</h3>
      <p>On a $30,000 loan at 7%, choosing 20 years instead of 10 cuts your monthly payment by <strong>{usd(ten.payment - twenty.payment)}</strong>. After 60 payments you still owe <strong>{usd(twenty.balance - ten.balance)} more</strong>. Compare the balance with expected sale proceeds and ask your lender for a payoff quote before you sell.</p>
      <div className="table-scroll" id="loan-cost-scenarios" role="region" aria-labelledby="boat-terms" tabIndex={0}>
        <table>
          <caption id="boat-terms">$30,000 borrowed at 7% fixed. Select a term to load it.</caption>
          <thead><tr><th scope="col">Years</th><th scope="col">Monthly payment</th><th scope="col">Balance after 5 years</th><th scope="col">Total interest</th></tr></thead>
          <tbody>{terms.map(row => <tr key={row.values.years}>
            <th scope="row"><SiteLink href={row.href} aria-label={`Load a ${row.values.years}-year loan`}>{row.values.years}</SiteLink></th>
            <td>{usd(row.payment)}</td><td>{usd(row.balance)}</td><td>{usd(row.interest)}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p>Balances are measured just after payment 60. Total interest assumes you make all scheduled payments through the end of the loan. Available terms vary by lender and boat.</p>

      <h3>How do I read a boat loan amortization schedule?</h3>
      <p>On the 10-year loan, the first month’s interest is $30,000 × 7% ÷ 12 = <strong>$175.00</strong>. The other $173.33 of your $348.33 payment reduces the balance to $29,826.67. That smaller balance brings next month’s interest down to $173.99.</p>
      <p>Select <strong>View monthly schedule</strong> in your result to check the balance for a particular month. Choose <strong>Download CSV</strong> to keep the complete schedule.</p>

      <h3 id="boat-rate-comparison">How much difference does the interest rate make?</h3>
      <p>For $30,000 over 10 years, a 9% rate costs <strong>{usd(rates[3].payment - ten.payment)} more each month</strong> than 7%. That adds {usd(rates[3].interest - ten.interest)} in interest over the full term.</p>
      <div className="table-scroll" role="region" aria-labelledby="boat-rates" tabIndex={0}>
        <table>
          <caption id="boat-rates">$30,000 for 10 years. Select an illustrative annual rate.</caption>
          <thead><tr><th scope="col">Fixed rate</th><th scope="col">Monthly payment</th><th scope="col">Total interest</th></tr></thead>
          <tbody>{rates.map(row => <tr key={row.values.rate}>
            <th scope="row"><SiteLink href={row.href}>{row.values.rate}%</SiteLink></th>
            <td>{usd(row.payment)}</td><td>{usd(row.interest)}</td>
          </tr>)}</tbody>
        </table>
      </div>

      <h3 id="use-boat-tax-upfront">Should I pay boat sales tax and fees upfront?</h3>
      <p>With $3,000 down on a $30,000 boat and no trade-in, a 7% sales tax on the full price adds $2,100. Add $500 in fees and you have $2,600 in charges. Financing them reduces the cash due at purchase by $2,600 and adds <strong>{usd(financed.interest - upfront.interest)} in interest</strong> over 10 years at 7%.</p>
      <div className="table-scroll" role="region" aria-labelledby="boat-taxes" tabIndex={0}>
        <table>
          <caption id="boat-taxes">$30,000 boat with 10% down. Select how to pay the charges.</caption>
          <thead><tr><th scope="col">Tax and fees</th><th scope="col">Cash due now</th><th scope="col">Amount financed</th><th scope="col">Monthly payment</th></tr></thead>
          <tbody>{taxes.map(row => <tr key={row.values.finance}>
            <th scope="row"><SiteLink href={row.href}>{row === upfront ? 'Upfront' : 'Financed'}</SiteLink></th>
            <td>{usd(row.upfront)}</td><td>{usd(row.principal)}</td><td>{usd(row.payment)}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p>Confirm the taxable price and which fees you can finance. This calculator applies the entered tax rate to the full boat price before subtracting any trade-in.</p>

      <h3 id="use-boat-price-budget">How much boat can I buy on $700 a month?</h3>
      <p>If $700 covers all boating expenses, subtract <SiteLink href="https://www.peopledrivencu.org/vehicle/rv-loans/boat-loan-calculator">insurance, storage, fuel and maintenance</SiteLink> first. Reserving $200 leaves $500 for the loan. Replace that allowance with your own costs.</p>
      <p>Both estimates assume $10,000 down, no trade-in, 7% sales tax and $500 in fees financed, with a fixed 7% interest rate for 10 years.</p>
      <ul>
        <li><SiteLink href={budgets[0].href}>$500 monthly loan payment</SiteLink> supports a <strong>{usd(budgets[0].price)}</strong> boat and leaves $200 a month for other costs.</li>
        <li><SiteLink href={budgets[1].href}>$700 monthly loan payment</SiteLink> supports a <strong>{usd(budgets[1].price)}</strong> boat if you pay ownership costs separately.</li>
      </ul>

      <h3>How were these estimates calculated?</h3>
      <p>Each example uses <SiteLink href="https://openstax.org/books/principles-finance/pages/8-3-loan-amortization">fixed-payment amortization</SiteLink> with end-of-month payments. Monthly interest equals the opening balance times the annual rate divided by 12. At 0% interest, divide the amount borrowed by the number of payments. Figures are rounded to cents after calculation. Rates are illustrative and your contract may use different dates or rounding.</p>
      <p><a href="/data/repayment-comparisons/boat-loan-examples.csv" download>Download 17 loan examples with inputs and results (CSV)</a>, including $20,000, $50,000 and $75,000 loans.</p>
      <p><SiteLink href="/guides/how-to-calculate-boat-loan-payments/">Follow the boat loan calculation step by step</SiteLink> or <SiteLink href="#worked-examples">see the $50,000 purchase example</SiteLink>.</p>
    </section>
  );
}
