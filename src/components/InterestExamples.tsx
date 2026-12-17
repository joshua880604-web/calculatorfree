import SiteLink from "./SiteLink";
import { routeFor } from "@/lib/catalog";
import { calculatorPresetHref } from "@/lib/preset-links";

export default function InterestExamples({ id }: { id: string }) {
  if (id === "interest") {
    const apyExample = calculatorPresetHref(routeFor(id), "accumulation", {
      principal: 10000, rate: 5, compound: "Annually", years: 1, months: 0,
      monthly: 0, annual: 0, timing: "End of period", tax: 0, inflation: 0,
    });
    const convertApy = calculatorPresetHref(routeFor("compound-interest"), "conversion", {
      rate: 5, from: "Annually", to: "Monthly",
    });
    return (
      <section className="search-tasks" aria-labelledby="interest-apy-example">
        <h2 id="interest-apy-example">How to enter a bank’s APY</h2>
        <p>A $10,000 deposit at <strong>5% APY</strong> earns <strong>$500.00</strong> in one year and ends at <strong>$10,500.00</strong>, assuming a constant rate and no withdrawals, additional deposits, fees or taxes. Enter 10,000 as the starting amount, 5% as the rate and select <strong>Annually</strong>. APY already includes compounding.</p>
        <p>Read <strong>Net investment earnings</strong> in the result for the interest earned. Ending balance includes the money you put in as well as the earnings.</p>
        <p>Entering 5% and selecting Monthly treats 5% as a nominal annual rate compounded monthly. That gives <strong>$10,511.62</strong> in the same example. Check whether the bank quotes an APY or a nominal rate before choosing a frequency.</p>
        <p><SiteLink href={apyExample}>Try the 5% APY example</SiteLink></p>
        <p><SiteLink href={convertApy}>Convert 5% APY to an equivalent nominal rate for monthly compounding</SiteLink></p>
        <p><SiteLink href={routeFor("simple-interest")}>Use simple interest when interest applies only to the original principal</SiteLink></p>
      </section>
    );
  }

  if (id === "compound-interest") {
    const convertMonthlyToDaily = calculatorPresetHref(routeFor(id), "conversion", {
      rate: 6, from: "Monthly", to: "Daily",
    });
    return (
      <section className="search-tasks" aria-labelledby="equivalent-yield-example">
        <h2 id="equivalent-yield-example">Compare monthly and daily compounding at the same annual yield</h2>
        <p>Use <strong>Equivalent Interest Rate</strong> to put two nominal rates on the same basis. A 6% nominal annual rate compounded monthly yields <strong>6.1678% APY</strong>. With 365 compounding periods per year, a nominal rate of about <strong>5.9855%</strong> compounded daily gives that same yield.</p>
        <p>Open <strong>Result breakdown</strong> to see the effective annual yield. If you keep the nominal rate at 6% and change the frequency to daily, the modeled yield rises to 6.1831%. Use <strong>Compound Growth</strong> to project a balance with your chosen rate and frequency.</p>
        <p><SiteLink href={convertMonthlyToDaily}>Convert 6% nominal from monthly to daily compounding</SiteLink></p>
        <p><SiteLink href={routeFor("interest") + "#interest-apy-example"}>See how to enter an APY quoted by a bank</SiteLink></p>
      </section>
    );
  }

  if (id === "simple-interest") {
    const annualRateExample = calculatorPresetHref(routeFor(id), "rate", {
      principal: 10000, balance: 10900, years: 18, rate_unit: "Annual", term_unit: "Months",
    });
    return (
      <section className="search-tasks" aria-labelledby="simple-rate-example">
        <h2 id="simple-rate-example">Find the annual simple interest rate from two balances</h2>
        <p>Suppose $10,000 grows to $10,900 in 18 months, with interest based on the original principal and no deposits, payments or fees. In <strong>Rate</strong> mode, enter 10,000 as Principal, 10,900 as End balance and 18 with <strong>Months</strong> as the time unit. Select <strong>Annual</strong> as the rate period.</p>
        <p>The gain is $900 over 1.5 years. Dividing $900 by $10,000 and then by 1.5 gives a <strong>6% annual simple rate</strong>. Choosing Monthly as the rate period reports the same simple rate as 0.5% per month.</p>
        <p><SiteLink href={annualRateExample}>Try the 18-month simple interest example</SiteLink></p>
        <p><SiteLink href={routeFor("compound-interest")}>Use compound interest when past interest also earns interest</SiteLink></p>
      </section>
    );
  }

  return null;
}
