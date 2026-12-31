import CardMinimumExamples from "./CardMinimumExamples";
import SiteLink from "./SiteLink";
import { routeFor } from "@/lib/catalog";
import { calculatorPresetHref } from "@/lib/preset-links";

export default function FinancingExamples({ id }: { id: string }) {
  if (id === "credit-card-minimum-payment") return <CardMinimumExamples />;

  if (id === "amortization") {
    return (
      <section className="search-tasks repayment-task-links" aria-labelledby="schedule-example-heading">
        <h2 id="schedule-example-heading">How to read a mortgage amortization schedule</h2>
        <p>For an existing fixed-rate loan, enter the remaining principal, the interest rate on your loan and the remaining term. Set <strong>Start date</strong> to the month of the first payment you want to model. Compare the scheduled principal and interest with your statement first. Your total mortgage payment can also include escrow for taxes and insurance.</p>
        <p>With $100,000 remaining at 6% and 120 monthly payments left, the first scheduled payment is <strong>$1,110.21</strong>: $500.00 in interest and $610.21 toward principal. Applying an extra $100 to principal brings the first payment to $1,210.21 and lowers the ending principal from $99,389.79 to $99,289.79.</p>
        <p><SiteLink href="#repayment-comparison-heading">Compare the full schedules with and without extra principal</SiteLink></p>
        <p><SiteLink href="https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/">CFPB explanation of principal, interest and escrow</SiteLink></p>
      </section>
    );
  }

  if (id === "boat-loan") {
    const boatBudgetExample = calculatorPresetHref(routeFor(id), "price", {
      payment: 500,
      down: 10000,
      trade: 0,
      tax: 7,
      fees: 500,
      finance: "Yes",
      rate: 7,
      years: 10,
    });
    return (
      <section className="search-tasks repayment-task-links" aria-labelledby="boat-payment-example-heading">
        <h2 id="boat-payment-example-heading">How much is the monthly payment on a $50,000 boat?</h2>
        <p>With $10,000 down, no trade-in, 7% sales tax and $500 in fees financed, the loan balance is $44,000. At an assumed 7% annual interest rate for 10 years, the loan payment is <strong>$510.88 a month</strong> and total loan interest is $17,305.28.</p>
        <h3>How much boat can you buy on a $700 monthly budget?</h3>
        <p>Set aside your ownership costs first. If $200 of that budget goes to fuel, storage, insurance and maintenance, enter <strong>$500</strong> in <strong>Boat Price</strong> mode. Under the same financing assumptions, that gives an estimated boat price of $49,124.46. Substitute your own costs for the example allowance.</p>
        <p><SiteLink href={boatBudgetExample}>Try the $500 loan-payment budget</SiteLink></p>
        <p><SiteLink href="https://www.peopledrivencu.org/vehicle/rv-loans/boat-loan-calculator">See common boat ownership costs to budget for</SiteLink></p>
      </section>
    );
  }

  return null;
}
