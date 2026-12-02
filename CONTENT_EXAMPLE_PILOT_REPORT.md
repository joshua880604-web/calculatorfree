# CalculatorFree.io 示例内容优化试点报告

- 日期：2026-11-30，北京时间。
- 分支：`seo-optimization-v2`。
- 基线及当前 HEAD：`b47cbed1033d6c9fc827293676b435921c898598`，上一阶段 CLS Commit 保持不变。
- 状态：三个试点的示例文案已优化并通过验证；没有 Git 暂存、提交、推送、合并或部署。等待用户审核。
- 证据目录：`/workspace/work/content-example-pilot-20261130/`。before/after 是仓库外隔离副本；构建及后置生成记录没有写回当前工作区。

## 1. 范围和结果

| 试点页面 | 修改前示例数 | 修改后示例数 | 本次优化数量 |
|---|---:|---:|---:|
| https://www.calculatorfree.io/amortization-calculator | 6 | 6 | 4 |
| https://www.calculatorfree.io/cobra-cost-calculator | 4 | 4 | 4 |
| https://www.calculatorfree.io/glossary/factoring-reserve/ | 1 | 1 | 1 |

只优化 9 个案例的展示文案，保留全部 11 个现有案例。Amortization 原有的另 2 个案例来自 `extended-guides.json`，本次未改动。没有批量处理其他 48 个审计候选页面。

开始时工作区仅有未跟踪的 `SEO_AUDIT_REPORT.md`。修改前保存了：所有指南/术语内容、模型字段/单位/默认值/公式、11 个案例的原始 values、预设链接、恢复后的有效输入、完整指标、逐期明细及其他结果数据。数值验证基于完整模型输出，而不只看四舍五入后的页面答案。

## 2. 修改涉及的文件

| 文件 | 允许范围内的修改 |
|---|---|
| `src/lib/repayment-expanded-examples.json` | 仅 `amortization` 下 4 个案例的 `inputs` 和第 1、3 条 `steps`，共 12 个字符串 |
| `src/lib/cash-cobra-content.json` | 仅 `cobra-cost.examples` 下 4 个 `inputs` 字符串 |
| `src/lib/expansion-four-glossary.json` | 仅 `factoring-reserve.example` 的 intro、3 条 steps、answer、assumptions，共 6 个字符串 |
| `CONTENT_EXAMPLE_PILOT_REPORT.md` | 新增本报告 |

网站源码共改变 3 个数据文件、22 个字符串；没有改变任何 JSON 数值、数值类型、values、mode、expected、案例标题、案例数量、来源、检查日期或字段结构。

`src/lib/expansion-four-content.json` 只用于核实配套计算器的案例，保持原样。修改它会改变非试点的 Invoice Factoring Calculator，因此未同步改写。`cash-cobra-content.json` 的 cash-advance-fee、`repayment-expanded-examples.json` 的 credit-card-minimum-payment、术语文件中的其他条目全部保持原样。

没有修改共享渲染组件、计算器 JavaScript/公式/默认值、CSS、UI、URL、Title、Meta Description、Canonical、Schema、Sitemap 或 Robots。

## 3. 字段含义、单位与公式验证

### 3.1 Amortization Calculator

核对路径：`src/lib/calculators/property.ts` 的 amortization/schedule、`extra()`、`datedExtraFields()`；`src/lib/calculators/helpers.ts` 的 baseLoanFields/extraFields/loanResult；`src/lib/finance.ts` 的 payment/amortize；`src/components/CalculatorClient.tsx` 的金额显示（默认 USD）。

| 字段 | 实际含义及单位 | 本次表达与边界 |
|---|---|---|
| `principal` | 初始借款本金，美元显示单位 | Loan amount；试点为 $100,000 (USD)，不能称为总还款额 |
| `years` | 原始期限中的年数，转换为 ×12 个月 | 10 years；与 months 合计为 120 months |
| `months` | 原始期限额外增加的月数 | 本组为 0；整合为 original loan term: 10 years (120 months)，不是实际加速还清时间 |
| `rate` | 以百分数输入的名义年利率；模型按年利率 / 12 计月息 | 6% annual interest rate；步骤明确 6% / 12 = 0.5%，没有称为有效年收益率或监管 APR |
| `start` | 日历展示的起始月份；代码先将日期调整为当月 1 日再生成月份 | 原值 2026-10-01 保留；写 first schedule month: October 2026，不虚构放款或扣款的具体到期日 |
| `extra_monthly` | 除常规付款外、每期追加的本金金额，USD | Additional $100 toward principal each month；不是总月供 $100 |
| `extra_yearly` | 每隔 12 个付款期追加的本金金额，USD | $1,200 with payment 12 and every 12 payments after that；不是直接写成日历年底 |
| `extra_once` | 一次追加本金，USD | One $5,000 principal payment；不是年费或利息 |
| `extra_once_month` | 一次付款所在的期数，1 起算 | 第 12 个付款期；金额为 0 时其保留值不产生额外付款 |
| `extra_start` | 每月追加还款开始的期数，1 起算 | $100 方案从 payment 1 开始；零月度追加时无需单独展示该闲置期数 |
| `extra_yearly_start` | 首次年度追加所在期数，此后每 12 期重复 | 本组为 12；没有改默认值、期数或频率 |
| `dated` | 附加一次性付款行：payment month, amount；并非每日计息日期 | 本组为空；用 no additional extra payments 表达，原始空字符串保留 |

固定月度模型：`N = years × 12 + months`，`r = rate / 100 / 12`；常规付款 `A = P × r / (1 − (1+r)^−N)`，零利率时 `A=P/N`。每期利息按期初余额计提，追加本金在该期利息后减少本金；实际付款不超过剩余本金加利息。页面原公式和实现未改。

### 3.2 COBRA Cost Calculator

核对路径：`src/lib/calculators/cobra-cost.ts` 的 cobraCost 和两个 mode 的 fields/formula；`src/lib/calculators/expansion-common.ts` 的 usd/percentage/whole。

| 字段 | 实际含义及单位 | 本次表达与边界 |
|---|---|---|
| `employee_share` | 原员工每月承担的保费，USD/month | Previous employee contribution；不是当前 COBRA 全保费 |
| `employer_share` | 原雇主每月承担的保费，USD/month | Previous employer contribution；与员工份额使用相同保障层级 |
| `total_premium` | 已知完整月保费、未加管理费，USD/month | Full plan premium before the administrative charge；不再重复加雇主贡献 |
| `previous_payment` | 原员工月付款，USD/month；用于变化对比 | Previous employee payment；不把它当成应从新保费减去的补贴 |
| `admin_rate` | 完整月保费上的百分比，支持 0–2% | Administrative charge: 2% of the full premium；0% 案例不暗示必须收 2% |
| `monthly_subsidy` | 用户输入、每个规划月相同的补贴，USD/month | Entered subsidy；$300 方案明确适用于全部 6 个月，不宣称存在法定或已获批的补贴 |
| `months` | 规划乘数，整月，支持 1–36 | planning period；不暗示获得相同月份的 COBRA 资格 |

贡献模式：`full premium = employee_share + employer_share`。已知保费模式直接使用 total_premium。`monthly cost = full premium × (1 + admin_rate/100) − monthly_subsidy`；`planning total = monthly cost × months`。资格、医保自付支出及延长保障规则仍由原页面范围说明约束；没有扩大模型适用性。

### 3.3 Factoring Reserve Glossary

核对路径：`src/lib/calculators/expansion-four.ts:23` 的 invoiceFactoring 与 invoiceFactoringCalculator；术语内的 calculator 预设及 `src/lib/expansion-four-content.json` 的配套案例。

| 字段 | 实际含义及单位 | 本次表达与边界 |
|---|---|---|
| `invoice` | 发票面值，USD | $10,000 invoice (USD) |
| `advance_rate` | 发票面值中提前支付的比例，% | advances 80% today；不是融资年利率 |
| `fee_rate` | 每个收费间隔的费率，%/billing interval | 2% per 30-day billing period；不是 APR |
| `interval` | 每个收费间隔长度，days | 30 days |
| `days` | 完全收款前经过的天数，days | 45 days until full collection |
| `billing` | 部分收费间隔按比例还是按开始即计整期；枚举，无币种 | 保留 Prorated periods；45 / 30 = 1.5，不向上取整成 2 |
| `fee_base` | 费用乘法基数的枚举；可选发票面值或预付款 | 本例仍是 Invoice face value，即 full invoice amount，不是 $8,000 advance |
| `other_fees` | 收款时扣除的其他费用，USD | $50 in other fees at collection；不是每月或每期重复收取 |

本例：预付款 `$10,000 × 80%=$8,000`；保留款 `$2,000`；总费用 `$10,000 × 2% × 1.5 + $50=$350`；最终结算 `$2,000−$350=$1,650`；净回款 `$8,000+$1,650=$9,650`。假设一次完整收款、先发预付款、收款时扣费；没有把净回款称为利润，也没有声称给出贷款报价或 APR。

## 4. 三个页面修改前后的完整示例文案对照

以下展示实际数据文件中的 before/after，不是另行拟写的建议稿。未改的步骤和答案明确标注，案例参数完整保留在证据快照。美元符号是已核实的 USD 展示单位，不改变原计算值。

### Amortization Calculator

#### No extra principal — full payoff comparison

修改前输入说明：

```text
principal: 100000; years: 10; months: 0; rate: 6; start: 2026-10-01; extra_monthly: 0; extra_yearly: 0; extra_once: 0; extra_once_month: 1; extra_start: 1; extra_yearly_start: 12; dated: 
```

修改后输入说明：

> Loan amount: $100,000 (USD); original loan term: 10 years (120 months); annual interest rate: 6%; first schedule month: October 2026. No monthly, yearly, one-time, or additional extra payments are entered.

修改前步骤：

1. The first modeled payment is $1,110.21; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 120 monthly periods, with $33,224.60 in total interest.
3. Interest differs from the stated baseline by $0.00. Final payments are capped at the amount owed.

修改后步骤：

1. The monthly interest rate is 6% / 12 = 0.5%, so the first month's interest is $500.00. The first principal-and-interest payment is $1,110.21.
2. The balance is cleared in 120 monthly periods, with $33,224.60 in total interest.
3. With no extra principal payments, this is the comparison baseline. The final payment is capped at the remaining principal plus interest; lender billing may differ.

答案保持不变：120 payments; $33,224.60 total interest under these assumptions.

#### Add $100 each month — full payoff comparison

修改前输入说明：

```text
principal: 100000; years: 10; months: 0; rate: 6; start: 2026-10-01; extra_monthly: 100; extra_yearly: 0; extra_once: 0; extra_once_month: 1; extra_start: 1; extra_yearly_start: 12; dated: 
```

修改后输入说明：

> Loan amount: $100,000 (USD); original loan term: 10 years (120 months); annual interest rate: 6%; first schedule month: October 2026. Pay an additional $100 toward principal each month, starting with payment 1. No yearly or one-time extras are entered.

修改前步骤：

1. The first modeled payment is $1,210.21; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 107 monthly periods, with $29,328.37 in total interest.
3. Interest differs from the stated baseline by $3,896.24. Final payments are capped at the amount owed.

修改后步骤：

1. The regular principal-and-interest payment is $1,110.21. Adding $100 makes the first modeled payment $1,210.21; monthly interest is 0.5% of the opening balance.
2. The balance is cleared in 107 monthly periods, with $29,328.37 in total interest.
3. Compared with the same loan without extra payments, total interest is $3,896.24 lower. The final payment is capped at the amount owed.

答案保持不变：107 payments; $29,328.37 total interest under these assumptions.

#### Add $1,200 every year, starting month 12 — full payoff comparison

修改前输入说明：

```text
principal: 100000; years: 10; months: 0; rate: 6; start: 2026-10-01; extra_monthly: 0; extra_yearly: 1200; extra_once: 0; extra_once_month: 1; extra_start: 1; extra_yearly_start: 12; dated: 
```

修改后输入说明：

> Loan amount: $100,000 (USD); original loan term: 10 years (120 months); annual interest rate: 6%; first schedule month: October 2026. Pay an additional $1,200 toward principal with payment 12 and every 12 payments after that. No monthly or one-time extras are entered.

修改前步骤：

1. The first modeled payment is $1,110.21; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 108 monthly periods, with $29,715.84 in total interest.
3. Interest differs from the stated baseline by $3,508.76. Final payments are capped at the amount owed.

修改后步骤：

1. The first modeled payment is $1,110.21. Each $1,200 annual extra is applied after that month's interest, beginning with payment 12; monthly interest is 0.5% of the opening balance.
2. The balance is cleared in 108 monthly periods, with $29,715.84 in total interest.
3. Compared with the same loan without extra payments, total interest is $3,508.76 lower. The final payment is capped at the amount owed.

答案保持不变：108 payments; $29,715.84 total interest under these assumptions.

#### Add $5,000 once in month 12 — full payoff comparison

修改前输入说明：

```text
principal: 100000; years: 10; months: 0; rate: 6; start: 2026-10-01; extra_monthly: 0; extra_yearly: 0; extra_once: 5000; extra_once_month: 12; extra_start: 1; extra_yearly_start: 12; dated: 
```

修改后输入说明：

> Loan amount: $100,000 (USD); original loan term: 10 years (120 months); annual interest rate: 6%; first schedule month: October 2026. Add one $5,000 principal payment with payment 12. No recurring extras or additional one-time payments are entered.

修改前步骤：

1. The first modeled payment is $1,110.21; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 113 monthly periods, with $29,796.97 in total interest.
3. Interest differs from the stated baseline by $3,427.64. Final payments are capped at the amount owed.

修改后步骤：

1. The first modeled payment remains $1,110.21. The $5,000 extra reduces principal with payment 12, after that month's interest; monthly interest is 0.5% of the opening balance.
2. The balance is cleared in 113 monthly periods, with $29,796.97 in total interest.
3. Compared with the same loan without extra payments, total interest is $3,427.64 lower. The final payment is capped at the amount owed.

答案保持不变：113 payments; $29,796.97 total interest under these assumptions.

### COBRA Cost Calculator

#### Combine employee and employer contributions

修改前输入说明：

```text
employee_share: 200; employer_share: 600; admin_rate: 2; monthly_subsidy: 0; months: 6
```

修改后输入说明：

> Previous employee contribution: $200 per month; previous employer contribution: $600 per month, for the same coverage tier. Administrative charge: 2% of the full monthly premium; monthly subsidy: $0; planning period: 6 months. All amounts are in USD.

步骤保持不变：

1. Full monthly plan cost is $200 + $600 = $800.
2. The selected 2% administrative charge adds $16.
3. Monthly amount is $816, or $4,896 over six selected months.

答案保持不变：Estimated monthly amount you pay: $816.00 under these stated assumptions.

#### Use an already-known full plan premium

修改前输入说明：

```text
total_premium: 800; previous_payment: 200; admin_rate: 2; monthly_subsidy: 0; months: 6
```

修改后输入说明：

> Full plan premium before the administrative charge: $800 per month; previous employee payment: $200 per month. Administrative charge: 2% of the full premium; monthly subsidy: $0; planning period: 6 months. Use matching coverage tiers; all amounts are in USD.

步骤保持不变：

1. Start with the already-known full $800 premium; do not add employer contributions again.
2. At 2% and no subsidy, monthly payment is $816.

答案保持不变：Estimated monthly amount you pay: $816.00 under these stated assumptions.

#### Model an entered monthly employer subsidy

修改前输入说明：

```text
employee_share: 200; employer_share: 600; admin_rate: 2; monthly_subsidy: 300; months: 6
```

修改后输入说明：

> Previous employee contribution: $200 per month; previous employer contribution: $600 per month, for the same coverage tier. Administrative charge: 2% of the full premium. Entered subsidy: $300 per month for all 6 planning months. All amounts are in USD.

步骤保持不变：

1. Keep the $816 premium including the administrative charge.
2. Subtract the entered $300 monthly subsidy, leaving $516.
3. Six selected months cost $3,096.

答案保持不变：Estimated monthly amount you pay: $516.00 under these stated assumptions.

#### Model a plan with no administrative charge

修改前输入说明：

```text
total_premium: 800; previous_payment: 200; admin_rate: 0; monthly_subsidy: 0; months: 1
```

修改后输入说明：

> Full plan premium: $800 per month; previous employee payment: $200 per month, for the same coverage tier. No administrative charge (0%); monthly subsidy: $0; planning period: 1 month. All amounts are in USD.

步骤保持不变：

1. Select 0% administrative charge on the full $800 premium.
2. One planning month costs $800; the standard 2% ceiling is not a required fee.

答案保持不变：Estimated monthly amount you pay: $800.00 under these stated assumptions.

### Factoring Reserve Glossary

#### Prorate a 45-day fee interval

修改前输入说明：

```text
invoice: 10000; advance_rate: 80; fee_rate: 2; interval: 30; days: 45; billing: Prorated periods; fee_base: Invoice face value; other_fees: 50
```

修改后输入说明：

> You submit a $10,000 invoice (USD). The factoring company advances 80% today. It charges 2% of the full invoice amount per 30-day billing period, prorated over 45 days until full collection, plus $50 in other fees at collection.

修改前步骤：

1. Advance = 10,000 × 80% = 8,000; reserve = 2,000.
2. Chargeable periods = 45 / 30 = 1.5. Fee = 10,000 × 2% × 1.5 + 50 = 350.
3. Final settlement = 2,000 − 350 = 1,650. Total = 8,000 + 1,650 = 9,650.

修改后步骤：

1. Advance paid today = $10,000 × 80% = $8,000. The reserve held back before fees is $10,000 − $8,000 = $2,000.
2. Prorated billing periods = 45 days ÷ 30 days = 1.5. Total fees = $10,000 × 2% × 1.5 + $50 = $350.
3. Final settlement after collection = $2,000 reserve − $350 fees = $1,650. Total net proceeds = $8,000 advance + $1,650 settlement = $9,650.

修改前答案：Total net proceeds: 9,650.00 under these assumptions.

修改后答案：Total net proceeds: $9,650.00 (USD), including the $8,000 advance already received; do not add the advance again.

修改前假设：One fully collected invoice, one advance today and all fees deducted at collection. Select invoice-face or advance fee base, a constant per-interval rate, prorated or started intervals and separately entered other fees. No default, recourse, upfront deductions, statutory APR, lender quote or financing approval.

修改后假设：Assume one invoice collected in full on day 45, with the full advance paid today and all fees deducted at collection. No upfront fee deductions, customer default, or different extension rates are modeled; this is not a lender quote or an annual percentage rate (APR).

## 5. 计算结果、输入和公式的前后对比

| 案例 | 核对指标 | 修改前原始值 | 修改后原始值 | 对照 |
|---|---|---:|---:|---|
| amortization — Zero-interest amortization over 12 months | Payment per period | 1000 | 1000 | 完全一致 |
| amortization — Monthly repayment with a 12% nominal annual rate | Payment per period | 1066.1854641401005 | 1066.1854641401005 | 完全一致 |
| amortization — No extra principal — full payoff comparison | Total interest | 33224.602329979374 | 33224.602329979374 | 完全一致 |
| amortization — Add $100 each month — full payoff comparison | Total interest | 29328.366674719156 | 29328.366674719156 | 完全一致 |
| amortization — Add $1,200 every year, starting month 12 — full payoff comparison | Total interest | 29715.841938333127 | 29715.841938333127 | 完全一致 |
| amortization — Add $5,000 once in month 12 — full payoff comparison | Total interest | 29796.967059429917 | 29796.967059429917 | 完全一致 |
| cobra-cost — Combine employee and employer contributions | Estimated monthly amount you pay | 816 | 816 | 完全一致 |
| cobra-cost — Use an already-known full plan premium | Estimated monthly amount you pay | 816 | 816 | 完全一致 |
| cobra-cost — Model an entered monthly employer subsidy | Estimated monthly amount you pay | 516 | 516 | 完全一致 |
| cobra-cost — Model a plan with no administrative charge | Estimated monthly amount you pay | 800 | 800 | 完全一致 |
| factoring-reserve — Prorate a 45-day fee interval | Total net proceeds | 9650 | 9650 | 完全一致 |

额外核对：

- Amortization 四个优化案例的还款期数仍为 120、107、108、113；总利息显示分别为 $33,224.60、$29,328.37、$29,715.84、$29,796.97。
- 三种提前还款方案的利息节省仍为 $3,896.24、$3,508.76、$3,427.64。节省额由未四舍五入的原始结果相减后显示，不能用已显示的两位小数反推原始精度。
- COBRA 四个案例的月付款仍为 $816、$816、$516、$800；所选期间合计仍为 $4,896、$4,896、$3,096、$800。
- Factoring 预付款 $8,000、费用 $350、最终结算 $1,650、净回款 $9,650 均一致。
- 前后全部 11 个完整 Result 对象（含指标、行、说明、图表/附加明细等现有字段）使用精确相等比较；所有案例原始 values 的值和类型、mode、expected/tolerance、恢复输入及预设链接也完全一致。
- 全部 181 个目录/计算器定义的字段、默认值、主要公式及描述前后相同；实际计算器 JavaScript 源码和公式文件字节未变。
- 另用 Python Decimal 60 位精度重算六个还款案例；与 JavaScript 交叉核对容差为 0.000001 USD。COBRA 和 Factoring 用独立十进制算式复核。该容差仅用于不同数值实现的交叉验证，前后版本的相等断言没有使用容差。

原始证据：`before-snapshot.json`、`after-snapshot.json`、`data-verification.json`；脚本为 `snapshot.mjs`、`verify-data.py`。

## 6. SEO 和 GEO 检查

- 优化文字仍由原 `CalculatorGuide.tsx` / `glossary/[term]/page.tsx` 输出到静态 HTML。禁用 JavaScript 后，三页全部 6 / 4 / 1 个示例及优化后的输入、步骤、答案仍在 DOM 中；不依赖客户端计算或额外 AJAX 才能读取。
- 初始 HTML 将参数和单位放在同一句中，例如 $100 toward principal each month、2% of the full monthly premium、2% per 30-day billing period；读者和 AI 无需解释 extra_monthly/fee_base 等变量名。
- 三页 H1 和搜索任务未变：还款计划与额外本金、COBRA 保费规划、保留款及结算。没有新增关键词列表、FAQ、Schema 或宣称 AI 排名提升。
- 九个优化案例的输入段落互不相同，也没有残留下划线变量名。必要的相同贷款背景仍在独立案例中交代，不把共享假设当作新文章重复扩写；COBRA 原本清楚的步骤不重复改写，术语假设改为该案例的具体边界。
- 505 页前后静态对照：正文只在三个试点变化；其余 502 页正文保持一致。所有 505 页 Title、Meta、H1、Canonical、JSON-LD 和锚点链接均一致。
- Sitemap 索引、4 个子图、Robots、跳转/响应头、ads.txt、llms.txt 及全部 CSS 文件保持相同字节；没有 URL/索引规则变化。
- 来源、审核身份与原算术检查日期未改，没有新增虚构数据、专业审核或引用。既有检查日期不是本次独立金融专业审阅的声明。

证据：`export-verification.json`、`verify-export.py`、`browser-qa.json`。

## 7. 测试及渲染结果

| 检查 | 结果 |
|---|---|
| 最终内容版本 `npm test` | 3,996 通过；0 失败、0 跳过 |
| `npm run typecheck` | 通过；生产构建也重新通过 TypeScript 检查 |
| 修改前生产构建 `npm run build` | 通过 |
| 修改后生产构建 `npm run build` | 通过，包含静态导出、嵌入页和广告覆盖检查 |
| `python scripts/check-seo-build.py https://www.calculatorfree.io` | 通过：505 正式页、4 子 Sitemap、36,898 次站内链接、3,195 个状态 fragment、212 条跳转 |
| `node scripts/check-adsense-build.mjs` | 通过 |
| 静态 HTML / JS 禁用检查 | 三个试点通过，示例数量和优化文字正确 |
| 前后模型与完整数值对照 | 181 个定义、11 个案例通过 |
| 预设链接浏览器测试 | 11 / 11 通过，输入恢复及显示结果正确 |
| 移动/桌面渲染 | 3 页 × 320、390、768、1440px，共 12 场景通过 |
| 页面及示例段落横向溢出 | 未发现；折叠区展开后文本也无水平溢出 |
| 浏览器未捕获异常 | 未发现 |
| `git diff --check` | 通过 |

人工查看了 Amortization 320px、COBRA 390px、Factoring Reserve 390px 截图：金额、百分比、计费天数和自然英文均正常换行，未改 UI。所有视口对照还检查了元信息、链接、默认输入和默认结果，均与修改前一致。原有折叠组件未重构，折叠内容仍存在于静态 HTML。

测试使用本地生产导出和 Chromium；广告脚本被屏蔽，没有真实广告展示或点击。这不是实机 Safari/Android、Googlebot IP、CrUX 或搜索排名验证。尚未部署，所以不能将截图或数据称为已发布生产页面结果。

日志与截图保存在证据目录：`tests-final.log`、`typecheck.log`、`before-build.log`、`after-build.log`、`seo-check.log`、`adsense-check.log`、`browser-qa.log`、`after-*-320.png`、`after-*-390.png`、`after-*-1440.png`。自动化脚本为 `browser-qa.mjs`。

## 8. 是否建议推广

建议用户审核这三页后，再按相同验证流程小批量推广；本次没有开始推广。优先处理无单位、下划线字段名、布尔选项和容易混淆收费基数的案例。

后续每批应先核对真实字段/币种/期间，再改展示文本；保留机器输入和预设链接，比较完整结果，并检查共享数据会影响哪些页面。不要对剩余页面进行字段名批量替换，也不要把所有金额默认当作美元或把所有 rate 当作年利率。专业内容和现有自然说明应逐例判断，不机械增加字数。

## 9. Git diff 与最终停止状态

跟踪文件 diff：

```text

 src/lib/cash-cobra-content.json          |  8 ++++----
 src/lib/expansion-four-glossary.json     | 12 ++++++------
 src/lib/repayment-expanded-examples.json | 24 ++++++++++++------------
 3 files changed, 22 insertions(+), 22 deletions(-)
```

当前 diff 仅含上列三个 JSON 数据文件，22 行新增、22 行删除，均为字符串替换；本报告是新增未跟踪文件，不在默认 diff 中。

最终 Git 状态：

```text
 M src/lib/cash-cobra-content.json
 M src/lib/expansion-four-glossary.json
 M src/lib/repayment-expanded-examples.json
?? CONTENT_EXAMPLE_PILOT_REPORT.md
?? SEO_AUDIT_REPORT.md
```

既有 `SEO_AUDIT_REPORT.md` 未修改，上一阶段 CLS Commit 和组件未修改。没有提交、暂存、推送、合并生产分支、GSC 提交或 Cloudflare 部署。

**本阶段到三个页面试点和报告为止，已暂停，等待用户审核。**
