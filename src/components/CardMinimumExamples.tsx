import { routeFor } from "@/lib/catalog";
import { minimumPaymentPlan } from "@/lib/credit-minimum";
import { creditMinimumComparisonResult } from "@/lib/credit-minimum-comparison";
import { creditMinimumComparisonMode } from "@/lib/credit-minimum-comparison-contract";
import { calculatorPresetHref } from "@/lib/preset-links";
import SiteLink from "./SiteLink";

const path = routeFor("credit-card-minimum-payment");
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const rule = { minimum: "2", floor: "25", interest_extra: "Yes", extra: "0" };

function firstMinimumLink(balance: number, apr: number) {
  const inputs = { ...rule, principal: balance, rate: apr };
  const { firstMinimum } = minimumPaymentPlan({
    balance, apr, percent: Number(rule.minimum), floor: Number(rule.floor),
    interestExtra: rule.interest_extra === "Yes", extra: Number(rule.extra),
  });
  const amount = usd.format(firstMinimum);
  return (
    <SiteLink href={calculatorPresetHref(path, "minimum", inputs)}
      aria-label={`${amount} minimum on ${usd.format(balance)} at ${apr}% APR. Try these inputs`}>
      {amount}
    </SiteLink>
  );
}

export default function CardMinimumExamples() {
  const zeroApr = { ...rule, principal: "3000", rate: "0" };
  const comparison = {
    ...zeroApr, extra: "190", fixed_basis: "Enter fixed amount", fixed_payment: "250",
  };
  const { creditMinimumComparison: { paths } } = creditMinimumComparisonResult(comparison);
  const labels = { minimum: "Minimum only", extra: "Minimum + $190", fixed: "Fixed $250" };

  return (
    <section className="search-tasks repayment-task-links card-minimum-examples" aria-labelledby="minimum-payment-example-heading">
      <h2 id="minimum-payment-example-heading">How do I work out the minimum payment on my credit card?</h2>
      <p>For a percentage-based minimum, multiply the balance specified in your agreement by the stated percentage. Add interest if the rule calls for it, then take the larger of that amount and the minimum dollar amount (the floor). The payment cannot exceed what you owe. Check your statement for the exact amount and due date.</p>
      <p>For example, suppose you owe <strong>$3,000 at 24% APR</strong> and the rule is 2% plus interest, with a $25 floor. With no fees or new spending, the first minimum is <strong>$120</strong>.</p>
      <ol>
        <li>Multiply the opening balance by the percentage. $3,000 × 2% = <strong>$60</strong>.</li>
        <li>Estimate one month of interest. $3,000 × 24% ÷ 12 = <strong>$60</strong>.</li>
        <li>Add the two amounts. $120 exceeds the $25 floor, so you pay $120. The balance falls by $60 to $2,940.</li>
      </ol>

      <h3 id="minimum-payment-percentage">What percentage of my balance will I pay?</h3>
      <p>At 24% APR, a 2% rule plus one month’s interest gives a first payment of <strong>4% of the opening balance</strong> before applying any floor. Choose <strong>Yes</strong> to add interest. If your agreement instead says 3% of the balance alone, choose <strong>No</strong> and enter 3%. On the same $3,000 at 24% APR, you pay $90, of which $60 covers interest and $30 reduces the balance.</p>
      <p><SiteLink href={calculatorPresetHref(path, "minimum", { ...rule, principal: 3000, rate: 24, minimum: 3, interest_extra: "No" })}>Try the 3% balance-only rule</SiteLink> · <SiteLink href="https://www.citi.com/credit-cards/understanding-credit-cards/how-do-credit-card-minimum-payments-work">Citi’s examples of minimum payment rules</SiteLink></p>

      <h3 id="minimum-payment-by-balance">How much would my minimum payment be at 0% or 24% APR?</h3>
      <p>Both columns use 2% of the opening balance plus one month of interest, with a $25 floor. Select any payment to load that example in the calculator.</p>
      <table>
        <caption>First minimum payment in USD, with no fees</caption>
        <thead><tr><th scope="col">Balance</th><th scope="col">0% APR</th><th scope="col">24% APR</th></tr></thead>
        <tbody>
          {[20, 500, 3000, 4500, 5000, 15000].map(balance => (
            <tr key={balance}>
              <th scope="row">{usd.format(balance)}</th>
              <td>{firstMinimumLink(balance, 0)}</td>
              <td>{firstMinimumLink(balance, 24)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>On $500, the formula gives $10 at 0% or $20 at 24%. The $25 floor applies in both cases. On $20 at 24%, the full amount owed is only $20.40, so the payment stops there.</p>
      <p><strong>Reading a UK statement?</strong> Look for “minimum repayment”. For example, at 0% APR a 2% rule with a £5 floor would give £60 on £3,000 or £100 on £5,000. Check your own agreement. Barclaycard compares several amounts, including a calculation with interest and fees. This calculator shows USD and models one percentage rule at a time. <SiteLink href="https://www.barclays.co.uk/help/cards/barclaycard/minimum-payment-calc">See how Barclaycard works out the minimum repayment</SiteLink>.</p>

      <h2 id="zero-apr-minimum">What is the minimum payment on a 0% credit card?</h2>
      <p>At 0% APR you still owe a minimum each month. With a $3,000 balance, a 2% rule and a $25 floor, the first minimum is <strong>$60</strong>. After you pay it, 2% of the remaining $2,940 is <strong>$58.80</strong>.</p>
      <p>To clear $3,000 in 12 interest-free payments, divide $3,000 by 12. That gives a fixed <strong>$250 per month</strong>. Adding $190 to each minimum also starts at $250, but the second payment drops to $245 as the minimum shrinks.</p>
      <table>
        <caption>One year at 0% APR on $3,000, with no new spending or fees</caption>
        <thead><tr><th scope="col">Plan</th><th scope="col">Month 1</th><th scope="col">Month 2</th><th scope="col">Left after 12 payments</th></tr></thead>
        <tbody>
          {paths.map(plan => {
            const rows = plan.sourceMinimum?.rows ?? plan.sourceResult?.rows;
            if (!rows?.[11]) throw new Error("The 0% example needs 12 monthly payments for each plan.");
            return (
              <tr key={plan.key}>
                <th scope="row">{labels[plan.key]}</th>
                <td>{usd.format(Number(rows[0][1]))}</td>
                <td>{usd.format(Number(rows[1][1]))}</td>
                <td>{usd.format(Number(rows[11][4]))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>After 12 payments, adding $190 to each minimum leaves <strong>$274.54</strong> to repay. The fixed $250 payment clears the balance in month 12.</p>
      <p><SiteLink href={calculatorPresetHref(path, "minimum", zeroApr)}>Try the 0% APR example</SiteLink> · <SiteLink href={calculatorPresetHref(path, creditMinimumComparisonMode, comparison)}>Compare all three payment schedules</SiteLink></p>
      <p>Check which transactions qualify and how many payments are left before the offer ends. This calculator holds the APR constant. For a full transfer, use the <SiteLink href={routeFor("balance-transfer")}>balance transfer calculator</SiteLink> to include a fee and a later APR. <SiteLink href="https://www.lloydsbank.com/credit-cards/help-and-guidance/0-percent-credit-cards-explained.html">Lloyds Bank explains 0% offers and minimum payments</SiteLink>.</p>
    </section>
  );
}
