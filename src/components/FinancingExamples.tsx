import { AmortizationExample } from "./AmortizationExamples";
import CardMinimumExamples from "./CardMinimumExamples";
import SiteLink from "./SiteLink";
import { routeFor } from "@/lib/catalog";
import { calculatorPresetHref } from "@/lib/preset-links";

export default function FinancingExamples({ id }: { id: string }) {
  if (id === "credit-card-minimum-payment") return <CardMinimumExamples />;

  if (id === "amortization") return <AmortizationExample />;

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
