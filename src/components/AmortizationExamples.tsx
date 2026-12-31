import { calculatorPresetHref } from "@/lib/preset-links";
import comparisons from "@/lib/repayment-comparison-content.json";
import SiteLink from "./SiteLink";

// Use the same complete inputs as the lifetime comparisons, including extra-payment timing.
function exampleHref(key: "loan-base" | "loan-monthly" | "loan-yearly") {
  const row = comparisons.amortization.rows.find(row => row.key === key)!;
  return calculatorPresetHref(row.path, row.mode, row.values);
}

export function AmortizationExample() {
  return (
    <section className="search-tasks repayment-task-links amortization-example" aria-labelledby="schedule-example-heading">
      <h2 id="schedule-example-heading">How to calculate mortgage amortization month by month</h2>
      <p>Multiply the unpaid balance by the monthly interest rate to find this month’s interest. Subtract that interest from your principal-and-interest payment. The rest reduces your balance. Use the new balance to calculate next month’s interest.</p>
      <p>For example, a <strong>$100,000 fixed-rate mortgage at 6% with 120 payments left</strong> has a monthly rate of 6% ÷ 12 = 0.5%. The monthly payment is <strong>$1,110.21</strong> before taxes and insurance. In month one, $100,000 × 0.5% gives $500 in interest, leaving $610.21 for principal.</p>
      <div className="table-scroll" role="region" tabIndex={0} aria-labelledby="first-payments-caption">
        <table>
          <caption id="first-payments-caption">Example mortgage with no extra payments (USD)</caption>
          <thead><tr><th scope="col">Payment breakdown</th><th scope="col">Month 1</th><th scope="col">Month 2</th></tr></thead>
          <tbody>
            <tr><th scope="row">Opening balance</th><td>$100,000.00</td><td>$99,389.79</td></tr>
            <tr><th scope="row">Payment</th><td>$1,110.21</td><td>$1,110.21</td></tr>
            <tr><th scope="row">Interest</th><td>$500.00</td><td>$496.95</td></tr>
            <tr><th scope="row">Principal paid</th><td>$610.21</td><td>$613.26</td></tr>
            <tr><th scope="row">Remaining balance</th><td>$99,389.79</td><td>$98,776.54</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Why does the second payment pay off $3.05 more principal?</h3>
      <p>The first payment reduces the balance by $610.21. The next month’s interest is $99,389.79 × 0.5% = <strong>$496.95</strong>. That’s $3.05 less interest, so $3.05 more of the same payment goes toward principal.</p>
      <p><SiteLink href={exampleHref("loan-base")}>Load the $100,000 example</SiteLink> · <SiteLink href="#first-year-extra-payments">Compare monthly and yearly extra payments</SiteLink></p>
      <p>To check your statement, compare just the principal and interest. Your <SiteLink href="https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/">total mortgage payment</SiteLink> may also include taxes and insurance. The CFPB explains <SiteLink href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/">how payments reduce a mortgage balance</SiteLink>.</p>
    </section>
  );
}

export function FirstYearComparison() {
  return (
    <section className="amortization-example" aria-labelledby="first-year-extra-payments">
      <h3 id="first-year-extra-payments">What if I pay $100 extra each month instead of $1,200 at year-end?</h3>
      <p>On a $100,000 loan at 6% fixed for 10 years, paying $100 extra each month saves <strong>$33.56 in first-year interest</strong> compared with paying $1,200 extra in month 12. Both plans add $1,200 to principal payments over the first year. Paying monthly brings the balance down sooner.</p>
      <div className="table-scroll" role="region" tabIndex={0} aria-labelledby="first-year-caption">
        <table>
          <caption id="first-year-caption">First year in USD, after 12 payments. Select a plan to load its inputs.</caption>
          <thead><tr><th scope="col">Extra paid</th><th scope="col">Interest paid</th><th scope="col">Balance left</th></tr></thead>
          <tbody>
            <tr><th scope="row"><SiteLink href={exampleHref("loan-base")}>None</SiteLink></th><td>$5,795.24</td><td>$92,472.78</td></tr>
            <tr><th scope="row"><SiteLink href={exampleHref("loan-monthly")}>$100 monthly</SiteLink></th><td>$5,761.68</td><td>$91,239.22</td></tr>
            <tr><th scope="row"><SiteLink href={exampleHref("loan-yearly")}>$1,200 yearly</SiteLink></th><td>$5,795.24</td><td>$91,272.78</td></tr>
          </tbody>
        </table>
      </div>
      <p>The $1,200 payment reduces principal after interest for month 12 has accrued. It starts saving interest in month 13. With these plans repeated until payoff, the monthly plan takes 107 payments and the annual plan takes 108.</p>
      <p><a href="/data/repayment-comparisons/amortization-first-year.csv" download>Download all 36 first-year rows (CSV)</a></p>
    </section>
  );
}
