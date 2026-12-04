# Investment Fee Calculator

Independent user-requested fixed-formula tool. No external data, policy parameters or original-source equivalence claim. USD display; user-entered rates/costs.

## Fee Impact (`impact`)

Estimate expense-ratio and advisor-fee costs and their long-term effect on your balance.

Formula: Balance = opening × (1 + return) × (1 − applicable fund fee) × (1 − advisor fee) + year-end deposit.

- balance: Starting investment; default 10000; unit $
- deposit: Annual contribution; default 1000; unit $
- years: Investment years; default 20; unit years
- rate: Annual rate; default 8; unit %
- basis: Return input basis; default Before fund fees; unit selection; options Before fund fees, After fund fees
- fund: Fund expense ratio; default 0.2; unit %
- advisor: Annual advisor fee; default 0; unit %

## Compare Fees (`compare`)

Compare two fee structures under the same return and annual contribution assumptions.

Formula: Compare annual balance recurrences for option A and B; advantage = B − A.

- balance: Starting investment; default 10000; unit $
- deposit: Annual contribution; default 1000; unit $
- years: Investment years; default 20; unit years
- rate: Annual rate; default 8; unit %
- basis: Return input basis; default Before fund fees; unit selection; options Before fund fees, After fund fees
- fund: Fund expense ratio; default 0.2; unit %
- advisor: Annual advisor fee; default 0; unit %
- fund_b: Option B fund expense ratio; default 0.05; unit %
- advisor_b: Option B advisor fee; default 0; unit %

See evergreen-additions-2026-10-21.md for assumptions, overlap decisions and checks.


## Flexible Fee Plan frequency extension (2026-12-04)

- Mode id remains `planning`; all 27 field keys and default values are retained.
- Contribution frequency values, in order: Monthly (12/year), Annually (1/year), Weekly (52/year), Every other week (26/year), Quarterly (4/year). These are equal model-year periods, not calendar payroll dates.
- Contribution is USD per selected period; changing frequency does not rescale it. Both options share contribution assumptions and the effective annual before-fee return.
- New periodic growth is `exp(log1p(r)/periodsPerYear)`. Released monthly and annual operation paths are preserved exactly.
- Fund fees, then advisor fees, are deducted only at year end after growth and before a year-end end-of-period deposit. Earlier deposits enter the fee base; future deposits cannot cover an unaffordable flat fee.
- Subannual schedules include per-period details, annual aggregation and annual advisor fee bases. Weekly 100-year schedules contain 5,200 main rows; CSV includes every row and the new-frequency context.
- Flat annual, percentage and two/three marginal tiered advisor fees remain available. No daily fee accrual, quarterly advisory billing, taxes, inflation, sales loads or real-fund quotes are added.
- The prior eight examples remain in order; three weekly/every-other-week/quarterly examples are appended.
