# CalculatorFree.io 第二批示例内容优化实施报告

- 日期：2026-12-01，北京时间。
- 分支：`seo-optimization-v2`。
- 基线及完成时 HEAD：`354b88ca620dcbd1f25e3aa8914c0a04c6752254`。
- 依据：仓库 `SECOND_BATCH_CONTENT_PLAN.md`（SHA-256 `895a57881be73dc295a84b50544a869bb604c5b9486b1a76d6544a05ed69d0ac`）、原审计 P2-02、第一批已审核报告，以及本次用户的两项额外文案修正。
- 状态：已完成本批内容修改及验证，未暂存、未提交、未推送、未合并、未部署。停止等待审核。

## 0. 审核后的最终措辞微调（2026-12-01）

第二批整体审核通过后，按用户要求，仅在 `src/lib/roa-assumption-content.json` 的第三个现有案例（JSON 索引 2）将以下三个展示字符串中的 `saved` 改为 `preset`，明确这些是示例预设参数，不是用户已保存的个人设置。本报告的最终文案、附录 A 和实际 Git diff 已同步更新。

| 精确 JSON 路径 | 修改前短语 | 最终短语 |
| --- | --- | --- |
| `$["assumable-mortgage"]["examples"][2]["inputs"]` | The saved second-loan settings are | The preset second-loan settings are |
| `$["assumable-mortgage"]["examples"][2]["steps"][1]` | saved $99,999 fee | preset $99,999 fee |
| `$["assumable-mortgage"]["examples"][2]["answer"]` | The saved gap-loan fee | The preset gap-loan fee |

相对已审核的第二批版本，本轮只有上述 3 次单词替换及本报告更新。六个 JSON 重新解析全部通过；另外五个 JSON 字节完全一致；本文件三个目标字符串以外字节完全一致。包括原始 values、mode、expected、tolerance、默认值、所有公式、预设链接和计算逻辑在内的其他内容未改变。

本轮验证在仓库外隔离副本执行：

- `npm test`：3,996 通过，0 失败。
- `npm run typecheck`：通过，退出码 0。
- 重新运行 18 例完整 typed Result 精确对照：全部一致，567 行明细一致；输入、预设链接、恢复值、181 个模型字段、默认值和公式一致；其他指南和全部术语内容一致。
- `git diff --check` 通过；分支仍为 `seo-optimization-v2`，HEAD 仍为 `354b88ca620dcbd1f25e3aa8914c0a04c6752254`，暂存区为空。

本轮未重新构建或重跑视口、静态 HTML、SEO/AdSense 校验。第 7 节中的这些结果属于三词微调前的第二批完整验证，不应视为本轮重新执行的结果；本轮仅运行用户要求的 JSON 校验、测试、typecheck 和精确结果复核。

本轮证据目录：`/workspace/work/second-batch-preset-wording-20261201/`；包含修改前六文件副本、修改前报告、前后完整快照、`wording-verification.json`、`result-verification.json`、`tests.log`、`typecheck.log` 和 `final-verification.json`。

## 1. 实施结论与范围

严格替换六个 JSON 文件内计划指定的 **70 个既有字符串值**，覆盖五页 **18 个既有案例**。没有新增、删除或重排案例、步骤或 JSON 键。用 JSON 字符串 token 的起止位置替换原值，没有重新序列化整个文件；70 个 token 以外的原文件字节全部一致。

| 页面 | URL | 案例数 |
| --- | --- | --- |
| Credit Card Minimum Payment Calculator | https://www.calculatorfree.io/credit-card-minimum-payment-calculator | 4 |
| Construction Loan Calculator | https://www.calculatorfree.io/construction-loan-calculator | 3 |
| Assumable Mortgage Calculator | https://www.calculatorfree.io/assumable-mortgage-calculator | 6 |
| Mortgage Assumption Glossary | https://www.calculatorfree.io/glossary/mortgage-assumption/ | 1 |
| Debt-to-Equity Ratio Calculator | https://www.calculatorfree.io/debt-to-equity-ratio-calculator | 4 |

18 个完整、保留类型的 Result 对象（包括全部指标、说明、表头和 **567 行逐期/区间/比较明细**）逐项精确一致。验证不使用容差，不以两位小数显示相同代替原始结果相同。全部 181 个模型定义、字段、公式和默认值一致。

生产构建输出比较覆盖 505 个正式页面，正文仅五个目标页面变化，其余 500 页正文一致；全部 505 页的 Title、Meta、H1、Canonical、Schema 和链接一致。

## 2. 六个 JSON 文件的实际修改边界

| 数据文件 | 实际字符串数 | 限定对象 / 展示字段 | 其他字节 |
| --- | --- | --- | --- |
| src/lib/expansion-four-content.json | 13 | $["construction-loan"]["examples"][0..2]：inputs、steps、answer | 一致 |
| src/lib/priority-two-content.json | 2 | $["credit-card-minimum-payment"]["examples"][0..1]：只改 inputs | 一致 |
| src/lib/ratio-property-three-content.json | 20 | $["debt-to-equity-ratio"]["examples"][0..3]：inputs、steps、answer | 一致 |
| src/lib/repayment-expanded-examples.json | 6 | $["credit-card-minimum-payment"][0..1]：inputs、steps、answer | 一致 |
| src/lib/roa-assumption-content.json | 24 | $["assumable-mortgage"]["examples"][0..5]：inputs、steps、answer | 一致 |
| src/lib/roa-assumption-glossary.json | 5 | $[1]["example"]（已确认 slug=mortgage-assumption）：intro、steps、answer、assumptions | 一致 |

完整精确叶路径及实际前后值见附录 A。原值逐条与已审核计划匹配后才修改；未发现计划与当前数据不一致。初次实施时，62 个字符串完全采用计划建议稿，其余 8 个在同一批准路径内落实下述用户修正。审核后又将其中 3 个既有字符串中的 saved 改为 preset（其中 1 个与前述 8 个修正重叠）；最终 60 个字符串与计划建议稿完全一致，其余 10 个按照用户明确要求调整。展示字符串总数仍为 70。

### 2.1 两项额外修正的落实

1. Assumable Mortgage 的案例 1、2、3 及术语案例明确：modeled cash at closing 只包含购房现金贡献及已输入费用，不是全部实际交割费用估计。涵盖 7 个既有字符串。
2. Construction Loan 案例 3 的既有 answer 同时说明 $509.59 利息、$1,000 独立费用、$1,509.59 模型利息加费用成本，以及仍未偿还的 $100,000 已提款本金。涵盖 1 个字符串。

**`src/lib/expansion-four-content.json` · `$["construction-loan"]["examples"][2]["answer"]`**

最终文案：

> Total construction interest is $509.59 (USD). Add $1,000 in separately paid fees for a modeled interest-plus-fee cost of $1,509.59. The $100,000 in drawn principal remains outstanding.

**`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][0]["steps"][1]`**

最终文案：

> Modeled cash at closing covers only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for the new mortgage. Actual closing costs may include other items.

**`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][0]["answer"]`**

最终文案：

> The price gap requires $150,000.00 toward the purchase. Adding only the entered $3,000 assumption fee gives $153,000.00 in modeled cash at closing; this is not a complete closing-cost estimate.

**`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][1]["steps"][0]`**

最终文案：

> Gap loan = $450,000 price − $300,000 assumed balance − $50,000 buyer cash = $100,000. Modeled assumption cash at closing is the $50,000 purchase contribution plus entered fees of $3,000 and $2,000, totaling $55,000; unentered closing costs are excluded.

**`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][1]["steps"][1]`**

最终文案：

> The new mortgage is $450,000 − $50,000 = $400,000, matching total initial debt. Its modeled cash at closing is $50,000 plus the entered $6,000 fee, or $56,000. These figures exclude unentered closing costs. Compare both paths over 60 months; gap financing is only an assumed scenario.

**`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][2]["steps"][1]`**

最终文案：

> With no gap loan, its payment, interest and preset $99,999 fee are ignored. Modeled cash at closing is $150,000 toward the price plus the entered $3,000 assumption fee, or $153,000; other actual closing costs are not included.

**`src/lib/roa-assumption-glossary.json` · `$[1]["example"]["steps"][1]`**

最终文案：

> Modeled cash at closing includes only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for a new mortgage. These figures do not estimate every closing cost.

**`src/lib/roa-assumption-glossary.json` · `$[1]["example"]["answer"]`**

最终文案：

> The purchase-price gap is $150,000.00 before fees. Add only the entered $3,000 assumption fee for modeled cash at closing of $153,000.00; this excludes other closing costs and does not determine loan approval.

## 3. 字段、单位、币种及公式验证

核对实际计算器字段定义和计算函数；下列规则与原始模型一致，未修改模型。金钱案例明确为 USD；比例、天数和期限不加货币单位。这里的结论限于本批工具，不推定全站所有金额都使用 USD。

### 3.1 信用卡最低还款：6 个字段

源码：`src/lib/calculators/credit-card-minimum-payment.ts`、`src/lib/credit-minimum.ts`。

| 字段 | 实际含义 / 单位 | 文案规则 |
|---|---|---|
| principal | 当前单一信用卡余额，USD | Credit card balance，不是原贷款本金或当月消费 |
| rate | 年化 APR，%；模型按 APR/12 计月息 | 首次写 annual percentage rate (APR)，不称为收益率 |
| minimum | 当期起始余额上的比例，% | 明确 2% 的基数；不是固定 $2 或总付款的百分比 |
| floor | 每期最低金额下限，USD | floor 仍受实际所欠本金加利息上限约束 |
| interest_extra | Yes/No，是否把当月利息加到百分比金额上，再应用 floor | 用完整规则替代程序布尔值；不能解释成 extra 中又加一次利息 |
| extra | 每个重新计算的最低还款额之上的固定追加，USD/月 | Extra 固定，总付款可以下降；不是固定总月供 |

公式：`I=B×APR/1200`；`M=min(B+I,max(floor,B×minimum/100 + (Yes?I:0)))`；`payment=min(B+I,M+extra)`。模型内部保留小数分，未模拟每日计息、账单舍入、新消费或费用。

### 3.2 Construction Loan：8 个字段

源码：`src/lib/calculators/expansion-four.ts` 的 constructionLoan/constructionLoanCalculator，及 expansion-common.ts 的日期/金额解析。

| 字段 | 实际含义 / 单位 | 文案规则 |
|---|---|---|
| commitment | 贷款承诺上限，USD | Loan commitment limit；不是初始余额或全程计息本金 |
| opening | 起始日之前已经借出的本金，USD | Opening principal；本批均为 $0 |
| start | 第一个计息日，日历日期 | 本批 November 1, 2026，计入计息 |
| end | 最后一个计息日，日历日期 | 本批 November 30, 2026，也计入计息，共 30 天 |
| draws | 每行提款日期及金额；金额 USD | 文案可以写日期和 $50,000，但不能把 values 中的机器账本改成带 $ 或千位逗号的输入 |
| apr | 在本模型中为用户设定的固定年利率，% | 写 constant annual interest rate；内部键叫 apr 不代表模型计算了监管 APR |
| day_basis | 年利率除数的枚举字符串 365 / 360 | actual calendar days / 365 或 /360；不是 30/360，不把 360 写成期限或币种 |
| fees | 独立支付的费用总额，USD，本模型不安排具体付款日期 | 不加入本金，不产生额外利息，不按每段重复计费 |

公式：各段 `interest=实际已提款本金×年利率×实际天数/年基数`，再累加。提款当天开始计息，终日计入；利息单独支付，不资本化。没有对未提款承诺额计息。

### 3.3 Assumable Mortgage：13 个字段

源码：`src/lib/calculators/assumable-mortgage.ts` 的 common、两种 mode、fixedMonthlyPayment 和 assumableMortgage。

| 字段 | 实际含义 / 单位 | 文案规则 |
|---|---|---|
| price | 购买价格，USD | Home price；不能用卖方原购买价代替 |
| assumed_balance | 承接时现有贷款的未偿本金，USD | Existing balance to assume，不是原始贷款额 |
| assumed_rate | 承接贷款的固定名义年利率，% | 作为 annual interest rate 说明；模型除以 12，不等同于含费用 APR |
| remaining_months | 承接贷款真实剩余月数 | 240 或 12 months；不得重置为新 30 年期限 |
| assumption_fees | 承接费用总额，USD，在交割单独支付 | 不融资、不加到本金 |
| buyer_cash | financed-gap 模式中用于房价的现金，USD，不含费用 | $50,000 或 $150,000；cash-gap 模式由 price−balance 推导，不新增该键 |
| gap_rate | 第二贷款固定年利率，%，只在其本金大于零时使用 | 零第二贷款时，即便保存 9% 也不生效 |
| gap_months | 第二贷款期限，月，只在本金大于零时使用 | 本批 120；不能与 60 月比较窗口混淆 |
| gap_fees | 第二贷款费用总额，USD | $2,000 或测试用 $99,999；零第二贷款时忽略，不删值 |
| new_rate | 替代新房贷的固定年利率，% | 6.5%、2%、0% 都是假设，不是市场报价 |
| new_months | 替代新房贷期限，月 | 360 或 24；与承接剩余期限分别表述 |
| new_fees | 替代新贷款交割费用总额，USD | 与房价现金和本金分开 |
| horizon_months | 同一个比较窗口，月 | 60、24 或 1；不是所有贷款都在窗口内还清 |

Mortgage Assumption 术语使用上述 cash-gap 模式的 9 个字段：price、assumed_balance、assumed_rate、remaining_months、assumption_fees、new_rate、new_months、new_fees、horizon_months；不会新增 buyer_cash 或第二贷款字段。

公式与解释边界：

- 价格缺口 `G=price−assumed_balance`；现金模式现金 `C=G`，第二贷款为 0；融资模式第二贷款 `S=G−buyer_cash`。替代贷款本金必须是 `price−同一C`。
- 固定月供按 `r=年利率/1200`、`payment=P×r/[1−(1+r)^−n]`；零利率为 P/n；期限结束后不继续计付款，期末余额必须保留。
- 成本差额为 `新贷款利息+新费 − (承接利息+第二贷款利息+承接费+有效第二贷款费)`。正值表示承接情景成本较低，负值表示新贷款情景成本较低；初始月供高低不等于融资成本高低。
- 首付、交割费用、利息、剩余债务分别解释；模型的含期末偿债现金桥接不能把尚欠本金当作节省。没有模拟房产升值、全部持有费用或现金机会成本，也不决定可承接资格或第二贷款可获得性。

### 3.4 Debt-to-Equity：5 个字段

源码：`src/lib/calculators/debt-to-equity-ratio.ts`，以及 `src/lib/calculators/working-capital-common.ts` 的 ratioMetric。

| 字段 | 实际含义 / 单位 | 文案规则 |
|---|---|---|
| debt_basis | Total liabilities 或 Interest-bearing debt 的口径枚举 | 说明究竟比较总负债还是有息借款，不把两者都泛称相同 debt |
| debt | 所选口径金额，USD | 不推定其等于全部负债或自动包含其他 $80,000 负债 |
| equity | 同日期、同主体的账面股东权益，USD，可为负 | 不是市值或个人收入；非正数时比率标为无意义 |
| repayment | 从既有公司现金偿还所选负债的金额，USD | 减少负债和现金，不改变权益；模型不验证现金是否足够 |
| equity_injection | 单独新增并留在公司的股权资本，USD | 增加现金和账面权益；不能改写成同一笔钱直接偿还上述债务 |

公式：正权益时 `D/E=selected numerator/book equity`；变动后 `(debt−repayment)/(equity+equity_injection)`。`selected debt/(selected debt+equity)` 是另一个百分比，不是 D/E，也不总等于 debt/assets。负权益时 displayValue 的警示必须保留；底层占位 value=0 不能在分析或文案里解释成真实零杠杆。

### 3.5 本次精确保护检查

- `values` 内数字、字符串、枚举、日期账本以及类型均保持；mode、expected、tolerance 完全不变。
- 信用卡 APR 仍按 APR/12 计月息；$50/$100 是各期变化最低还款额之上的固定追加额，不是固定总付款。
- 施工贷款只对已经提款的本金计息；终日计入，实际天数除以 360/365。$1,000 费用不进入本金，也不对尚未提款的 $100,000 额度收息。
- 承接房贷主贷款、第二贷款及替代新贷款分别计算；同一现金投入、同一比较窗口。零第二贷款时保存的 $99,999 费用没有删除，但继续被模型忽略。
- 负成本差额保持负数；比较窗口末尚欠本金继续单列，不作为利息节省。
- D/E 保留总负债和有息债务两种口径；负权益的原警示状态和 displayValue 不变。

## 4. 五页全部 18 个案例：修改前后内容与结果

以下展示所有案例的完整用户可见示例文案。示例标题、顺序、步骤数和原始输入保留。金额的两位小数是页面显示格式，后续结果表另外给出未经显示舍入的原始数值。原来没有 answer 的信用卡前两例保持没有该键，原步骤已经包含结果。

### Credit Card Minimum Payment Calculator

页面：https://www.calculatorfree.io/credit-card-minimum-payment-calculator

#### 案例 1：A percentage plus interest gives a $200 initial minimum

数据：`src/lib/priority-two-content.json` · `$["credit-card-minimum-payment"]["examples"][0]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "A percentage plus interest gives a $200 initial minimum",
  "mode": "minimum",
  "values": {
    "principal": "5000",
    "rate": "24",
    "minimum": "2",
    "floor": "25",
    "interest_extra": "Yes",
    "extra": "0"
  },
  "expected": {
    "label": "Initial modeled minimum payment",
    "value": 200,
    "tolerance": 1e-09
  }
}
```

**修改前文案：**

输入 / 场景：

> $5,000 balance, 24% APR, 2% opening-balance minimum plus interest and a $25 floor.

计算步骤：

1. First-month interest is $5,000 × 24% / 12 = $100.
2. The percentage component is $100. The modeled minimum is max($25, $100 + $100) = $200.
3. The first principal reduction is $100. Later minimums change with the opening balance until the floor applies.

结果解释：沿用以上步骤；原始数据没有单独 answer 键，保持不新增。

**修改后文案：**

输入 / 场景：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. Each month, the minimum is 2% of the opening balance plus that month's interest, with a $25 payment floor. Pay no extra above the recalculated minimum.

计算步骤：

1. First-month interest is $5,000 × 24% / 12 = $100.
2. The percentage component is $100. The modeled minimum is max($25, $100 + $100) = $200.
3. The first principal reduction is $100. Later minimums change with the opening balance until the floor applies.

结果解释：沿用以上步骤；原始数据没有单独 answer 键，保持不新增。

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Initial modeled minimum payment | 200 | 200 | 精确一致 |
| Initial payment including extra | 200 | 200 | 精确一致 |
| Months to repay | 138 | 138 | 精确一致 |
| Total interest | 4625.069128731746 | 4625.069128731746 | 精确一致 |
| Total payments | 9625.069128731746 | 9625.069128731746 | 精确一致 |
| First-month interest | 100 | 100 | 精确一致 |
| First-month principal reduction | 100 | 100 | 精确一致 |
| Months saved versus minimum only | 0 | 0 | 精确一致 |
| Interest saved versus minimum only | 0 | 0 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`bfc800e4b859176c209bdc48d4db88eaa4dda99395e2cec789a3ad1d79af73e6`；明细行数：138。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/credit-card-minimum-payment-calculator#calc=share_version=1&mode=minimum&principal=5000&rate=24&minimum=2&floor=25&interest_extra=Yes&extra=0
```

#### 案例 2：A small balance caps the final payment

数据：`src/lib/priority-two-content.json` · `$["credit-card-minimum-payment"]["examples"][1]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "A small balance caps the final payment",
  "mode": "minimum",
  "values": {
    "principal": "10",
    "rate": "24",
    "minimum": "2",
    "floor": "25",
    "interest_extra": "Yes",
    "extra": "50"
  },
  "expected": {
    "label": "Initial payment including extra",
    "value": 10.2,
    "tolerance": 1e-09
  }
}
```

**修改前文案：**

输入 / 场景：

> $10 balance at 24% APR, $25 minimum floor and $50 extra.

计算步骤：

1. One month’s modeled interest is $0.20, so only $10.20 is owed.
2. The floor and extra cannot force an overpayment. The entire $10.20 is paid in one month.

结果解释：沿用以上步骤；原始数据没有单独 answer 键，保持不新增。

**修改后文案：**

输入 / 场景：

> Credit card balance: $10 (USD); annual percentage rate (APR): 24%. Use a 2% opening-balance minimum plus monthly interest, a $25 payment floor, and $50 extra above the minimum. The payment cannot exceed the balance plus interest owed.

计算步骤：

1. One month’s modeled interest is $0.20, so only $10.20 is owed.
2. The floor and extra cannot force an overpayment. The entire $10.20 is paid in one month.

结果解释：沿用以上步骤；原始数据没有单独 answer 键，保持不新增。

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Initial modeled minimum payment | 10.2 | 10.2 | 精确一致 |
| Initial payment including extra | 10.2 | 10.2 | 精确一致 |
| Months to repay | 1 | 1 | 精确一致 |
| Total interest | 0.2 | 0.2 | 精确一致 |
| Total payments | 10.2 | 10.2 | 精确一致 |
| First-month interest | 0.2 | 0.2 | 精确一致 |
| First-month principal reduction | 10 | 10 | 精确一致 |
| Months saved versus minimum only | 0 | 0 | 精确一致 |
| Interest saved versus minimum only | 0 | 0 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`390d9a45780df475651c59434b77efeb15e40e9b73c32bdabbc96a7edb649e28`；明细行数：1。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/credit-card-minimum-payment-calculator#calc=share_version=1&mode=minimum&principal=10&rate=24&minimum=2&floor=25&interest_extra=Yes&extra=50
```

#### 案例 3：Recalculated minimum + $50 — full payoff comparison

数据：`src/lib/repayment-expanded-examples.json` · `$["credit-card-minimum-payment"][0]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Recalculated minimum + $50 — full payoff comparison",
  "mode": "minimum",
  "values": {
    "principal": "5000",
    "rate": "24",
    "minimum": "2",
    "floor": "25",
    "interest_extra": "Yes",
    "extra": "50"
  },
  "expected": {
    "label": "Total interest",
    "value": 2273.94144439179,
    "tolerance": 1e-06
  }
}
```

**修改前文案：**

输入 / 场景：

> principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 50

计算步骤：

1. The first modeled payment is $250.00; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 53 monthly periods, with $2,273.94 in total interest.
3. Interest differs from the stated baseline by $2,351.13. Final payments are capped at the amount owed.

结果解释：

> 53 payments; $2,273.94 total interest under these assumptions.

**修改后文案：**

输入 / 场景：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $50 above each changing minimum.

计算步骤：

1. The first month has $100.00 in interest and a $200.00 minimum. Adding $50 makes the first payment $250.00; the second modeled payment falls to $244.00.
2. The balance is cleared in 53 monthly periods, with $2,273.94 in total interest.
3. Compared with minimum-only payments under the same rule, interest is $2,351.13 lower. The $50 extra stays fixed; the total payment changes and is capped at the amount owed.

结果解释：

> 53 payments; $2,273.94 total interest under these assumptions.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Initial modeled minimum payment | 200 | 200 | 精确一致 |
| Initial payment including extra | 250 | 250 | 精确一致 |
| Months to repay | 53 | 53 | 精确一致 |
| Total interest | 2273.9414443917904 | 2273.9414443917904 | 精确一致 |
| Total payments | 7273.94144439179 | 7273.94144439179 | 精确一致 |
| First-month interest | 100 | 100 | 精确一致 |
| First-month principal reduction | 150 | 150 | 精确一致 |
| Months saved versus minimum only | 85 | 85 | 精确一致 |
| Interest saved versus minimum only | 2351.1276843399555 | 2351.1276843399555 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`a97c3c0792a2d3157daadb609de0b34e19ddc62981393f23689dec61b9d497ee`；明细行数：53。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/credit-card-minimum-payment-calculator#calc=share_version=1&mode=minimum&principal=5000&rate=24&minimum=2&floor=25&interest_extra=Yes&extra=50
```

#### 案例 4：Recalculated minimum + $100 — full payoff comparison

数据：`src/lib/repayment-expanded-examples.json` · `$["credit-card-minimum-payment"][1]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Recalculated minimum + $100 — full payoff comparison",
  "mode": "minimum",
  "values": {
    "principal": "5000",
    "rate": "24",
    "minimum": "2",
    "floor": "25",
    "interest_extra": "Yes",
    "extra": "100"
  },
  "expected": {
    "label": "Total interest",
    "value": 1567.2555222846145,
    "tolerance": 1e-06
  }
}
```

**修改前文案：**

输入 / 场景：

> principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 100

计算步骤：

1. The first modeled payment is $300.00; the model then follows each monthly interest and principal amount.
2. The balance is cleared in 34 monthly periods, with $1,567.26 in total interest.
3. Interest differs from the stated baseline by $3,057.81. Final payments are capped at the amount owed.

结果解释：

> 34 payments; $1,567.26 total interest under these assumptions.

**修改后文案：**

输入 / 场景：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $100 above each changing minimum.

计算步骤：

1. The first month has $100.00 in interest and a $200.00 minimum. Adding $100 makes the first payment $300.00; the second modeled payment falls to $292.00.
2. The balance is cleared in 34 monthly periods, with $1,567.26 in total interest.
3. Compared with minimum-only payments under the same rule, interest is $3,057.81 lower. The $100 extra stays fixed; the total payment changes and is capped at the amount owed.

结果解释：

> 34 payments; $1,567.26 total interest under these assumptions.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Initial modeled minimum payment | 200 | 200 | 精确一致 |
| Initial payment including extra | 300 | 300 | 精确一致 |
| Months to repay | 34 | 34 | 精确一致 |
| Total interest | 1567.2555222846142 | 1567.2555222846142 | 精确一致 |
| Total payments | 6567.255522284614 | 6567.255522284614 | 精确一致 |
| First-month interest | 100 | 100 | 精确一致 |
| First-month principal reduction | 200 | 200 | 精确一致 |
| Months saved versus minimum only | 104 | 104 | 精确一致 |
| Interest saved versus minimum only | 3057.813606447132 | 3057.813606447132 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`12822cf216bf649c4903a641c4877401864e33bd5bdb6420cf24484ac2caa596`；明细行数：34。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/credit-card-minimum-payment-calculator#calc=share_version=1&mode=minimum&principal=5000&rate=24&minimum=2&floor=25&interest_extra=Yes&extra=100
```

### Construction Loan Calculator

页面：https://www.calculatorfree.io/construction-loan-calculator

#### 案例 1：Two draws across a 30-day construction period

数据：`src/lib/expansion-four-content.json` · `$["construction-loan"]["examples"][0]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Two draws across a 30-day construction period",
  "mode": "draws",
  "values": {
    "commitment": 200000,
    "opening": 0,
    "start": "2026-11-01",
    "end": "2026-11-30",
    "draws": "2026-11-01, 50000\n2026-11-16, 50000",
    "apr": 12,
    "day_basis": "365",
    "fees": 1000
  },
  "expected": {
    "label": "Total construction interest",
    "value": 739.7260273972603,
    "tolerance": 1e-07
  }
}
```

**修改前文案：**

输入 / 场景：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-16, 50000; apr: 12; day_basis: 365; fees: 1000

计算步骤：

1. 50,000 is outstanding for November 1–15: 15 days.
2. 100,000 is outstanding for November 16–30: 15 days.
3. Interest = (50,000 × 15 + 100,000 × 15) × 0.12 / 365 = 739.72602740.

结果解释：

> Total construction interest: 739.73 under these assumptions.

**修改后文案：**

输入 / 场景：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and another $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.

计算步骤：

1. The first $50,000 draw accrues interest for November 1-15: 15 days. The unused commitment does not accrue interest.
2. After the second draw, $100,000 is outstanding for November 16-30: 15 days, including the draw date.
3. Interest = ($50,000 × 15 + $100,000 × 15) × 12% / 365 = $739.73, rounded for display. The separately paid $1,000 fee is not added to principal.

结果解释：

> Total construction interest is $739.73 (USD). Including the separately paid $1,000 fee, the modeled cost is $1,739.73; $100,000 in drawn principal remains outstanding.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Total construction interest | 739.7260273972603 | 739.7260273972603 | 精确一致 |
| Interest plus entered fees | 1739.7260273972602 | 1739.7260273972602 | 精确一致 |
| Ending drawn principal | 100000 | 100000 | 精确一致 |
| Undrawn commitment | 100000 | 100000 | 精确一致 |
| Average drawn balance | 75000 | 75000 | 精确一致 |
| Interest days | 30 | 30 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`e676e821b8d304d365cd8bc76e8c392243bd8e6e9610b433bc27914dafd18efc`；明细行数：2。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/construction-loan-calculator#calc=share_version=1&mode=draws&commitment=200000&opening=0&start=2026-11-01&end=2026-11-30&draws=2026-11-01%2C+50000%0A2026-11-16%2C+50000&apr=12&day_basis=365&fees=1000
```

#### 案例 2：Choose an actual/360 rate convention

数据：`src/lib/expansion-four-content.json` · `$["construction-loan"]["examples"][1]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Choose an actual/360 rate convention",
  "mode": "draws",
  "values": {
    "commitment": 200000,
    "opening": 0,
    "start": "2026-11-01",
    "end": "2026-11-30",
    "draws": "2026-11-01, 50000\n2026-11-16, 50000",
    "apr": 12,
    "day_basis": "360",
    "fees": 1000
  },
  "expected": {
    "label": "Interest plus entered fees",
    "value": 1750,
    "tolerance": 1e-07
  }
}
```

**修改前文案：**

输入 / 场景：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-16, 50000; apr: 12; day_basis: 360; fees: 1000

计算步骤：

1. Use the same draw timeline and divide actual days by 360 instead of 365.
2. Interest = 2,250,000 × 0.12 / 360 = 750. Add separately paid fees of 1,000 for cost of 1,750.

结果解释：

> Interest plus entered fees: 1,750.00 under these assumptions.

**修改后文案：**

输入 / 场景：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 360, and $1,000 in fees paid separately.

计算步骤：

1. Use $50,000 for the first 15 days and $100,000 for the next 15 days. Actual/360 means counting the actual calendar days and using 360 as the annual rate divisor.
2. Interest = ($50,000 × 15 + $100,000 × 15) × 12% / 360 = $750. Add the separately paid $1,000 fee for a total of $1,750.

结果解释：

> Interest plus entered fees totals $1,750.00 (USD): $750 in interest and $1,000 in fees. The fees do not increase the $100,000 ending principal.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Total construction interest | 750 | 750 | 精确一致 |
| Interest plus entered fees | 1750 | 1750 | 精确一致 |
| Ending drawn principal | 100000 | 100000 | 精确一致 |
| Undrawn commitment | 100000 | 100000 | 精确一致 |
| Average drawn balance | 75000 | 75000 | 精确一致 |
| Interest days | 30 | 30 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`e4f502629df88ce582abe425d9e057c3eaf4d607b4cd5ee6072da7820c9618ad`；明细行数：2。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/construction-loan-calculator#calc=share_version=1&mode=draws&commitment=200000&opening=0&start=2026-11-01&end=2026-11-30&draws=2026-11-01%2C+50000%0A2026-11-16%2C+50000&apr=12&day_basis=360&fees=1000
```

#### 案例 3：Delay the second draw to the final day

数据：`src/lib/expansion-four-content.json` · `$["construction-loan"]["examples"][2]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Delay the second draw to the final day",
  "mode": "draws",
  "values": {
    "commitment": 200000,
    "opening": 0,
    "start": "2026-11-01",
    "end": "2026-11-30",
    "draws": "2026-11-01, 50000\n2026-11-30, 50000",
    "apr": 12,
    "day_basis": "365",
    "fees": 1000
  },
  "expected": {
    "label": "Total construction interest",
    "value": 509.5890410958904,
    "tolerance": 1e-07
  }
}
```

**修改前文案：**

输入 / 场景：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-30, 50000; apr: 12; day_basis: 365; fees: 1000

计算步骤：

1. 50,000 lasts 29 days, then 100,000 lasts one day.
2. Interest = (50,000 × 29 + 100,000) × 0.12 / 365 = 509.58904110.

结果解释：

> Total construction interest: 509.59 under these assumptions.

**修改后文案：**

输入 / 场景：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and delay the second $50,000 draw until November 30. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.

计算步骤：

1. The first $50,000 is outstanding for November 1-29: 29 days. Both draws total $100,000 on November 30, which counts as one interest day.
2. Interest = ($50,000 × 29 + $100,000 × 1) × 12% / 365 = $509.59, rounded for display. Add $1,000 in separately paid fees for a modeled cost of $1,509.59.

结果解释：

> Total construction interest is $509.59 (USD). Add $1,000 in separately paid fees for a modeled interest-plus-fee cost of $1,509.59. The $100,000 in drawn principal remains outstanding.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Total construction interest | 509.58904109589037 | 509.58904109589037 | 精确一致 |
| Interest plus entered fees | 1509.5890410958905 | 1509.5890410958905 | 精确一致 |
| Ending drawn principal | 100000 | 100000 | 精确一致 |
| Undrawn commitment | 100000 | 100000 | 精确一致 |
| Average drawn balance | 51666.66666666666 | 51666.66666666666 | 精确一致 |
| Interest days | 30 | 30 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`99080d5951c56b4af4e6e1837293d7153b3cfea960ae409a4651982e8f7f1b11`；明细行数：2。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/construction-loan-calculator#calc=share_version=1&mode=draws&commitment=200000&opening=0&start=2026-11-01&end=2026-11-30&draws=2026-11-01%2C+50000%0A2026-11-30%2C+50000&apr=12&day_basis=365&fees=1000
```

### Assumable Mortgage Calculator

页面：https://www.calculatorfree.io/assumable-mortgage-calculator

#### 案例 1：Compare the same 150,000 cash contribution

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][0]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Compare the same 150,000 cash contribution",
  "mode": "cash-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 3,
    "remaining_months": 240,
    "assumption_fees": 3000,
    "new_rate": 6.5,
    "new_months": 360,
    "new_fees": 6000,
    "horizon_months": 60
  },
  "expected": {
    "label": "Purchase price minus assumed balance",
    "value": 150000,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60

计算步骤：

1. 450,000 price − 300,000 assumed balance = 150,000 cash toward price.
2. Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees.

结果解释：

> Purchase price minus assumed balance: 150,000.00 under these assumptions.

**修改后文案：**

输入 / 场景：

> Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months (20 years) remaining. Pay the $150,000 price gap in cash, plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months (30 years), with $6,000 in fees, over the same 60 months (5 years).

计算步骤：

1. Cash toward the purchase price = $450,000 price − $300,000 assumed balance = $150,000. This is separate from closing fees.
2. Modeled cash at closing covers only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for the new mortgage. Actual closing costs may include other items.

结果解释：

> The price gap requires $150,000.00 toward the purchase. Adding only the entered $3,000 assumption fee gives $153,000.00 in modeled cash at closing; this is not a complete closing-cost estimate.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 56851.309061261694 | 56851.309061261694 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 1663.792793561736 | 1663.792793561736 | 精确一致 |
| Initial new-loan monthly P&I | 1896.2040704788913 | 1896.2040704788913 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | 232.4112769171552 | 232.4112769171552 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 0 | 0 | 精确一致 |
| Cash at closing: assumption scenario | 153000 | 153000 | 精确一致 |
| Cash at closing: new-loan scenario | 156000 | 156000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 43753.867492163874 | 43753.867492163874 | 精确一致 |
| New-loan interest plus fees through horizon | 100605.17655342557 | 100605.17655342557 | 精确一致 |
| Assumption total debt remaining at horizon | 240926.29987845971 | 240926.29987845971 | 精确一致 |
| New-loan debt remaining at horizon | 280832.9323246921 | 280832.9323246921 | 精确一致 |
| Assumption cash through horizon including debt payoff | 493753.8674921639 | 493753.8674921639 | 精确一致 |
| New-loan cash through horizon including debt payoff | 550605.1765534256 | 550605.1765534256 | 精确一致 |
| Comparison horizon in months | 60 | 60 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`1c6ad417273b7ffd962ba307cfc824fdfc44f901573fc32d954978ff4e18fa90`；明细行数：60。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=cash-gap&price=450000&assumed_balance=300000&assumed_rate=3&remaining_months=240&assumption_fees=3000&new_rate=6.5&new_months=360&new_fees=6000&horizon_months=60
```

#### 案例 2：Borrow the remaining 100,000 gap

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][1]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Borrow the remaining 100,000 gap",
  "mode": "financed-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 3,
    "remaining_months": 240,
    "assumption_fees": 3000,
    "new_rate": 6.5,
    "new_months": 360,
    "new_fees": 6000,
    "horizon_months": 60,
    "buyer_cash": 50000,
    "gap_rate": 9,
    "gap_months": 120,
    "gap_fees": 2000
  },
  "expected": {
    "label": "Gap loan principal",
    "value": 100000,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000

计算步骤：

1. 450,000 − 300,000 − 50,000 buyer cash = 100,000 second loan.
2. The alternative new mortgage is 400,000, matching total initial borrowing.

结果解释：

> Gap loan principal: 100,000.00 under these assumptions.

**修改后文案：**

输入 / 场景：

> All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at 3% with 240 months remaining and a $3,000 closing fee. Finance the remaining $100,000 at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months. All rates are fixed annual interest rates.

计算步骤：

1. Gap loan = $450,000 price − $300,000 assumed balance − $50,000 buyer cash = $100,000. Modeled assumption cash at closing is the $50,000 purchase contribution plus entered fees of $3,000 and $2,000, totaling $55,000; unentered closing costs are excluded.
2. The new mortgage is $450,000 − $50,000 = $400,000, matching total initial debt. Its modeled cash at closing is $50,000 plus the entered $6,000 fee, or $56,000. These figures exclude unentered closing costs. Compare both paths over 60 months; gap financing is only an assumed scenario.

结果解释：

> Gap loan principal is $100,000.00 (USD), in addition to the $300,000 assumed loan. The model does not determine whether a lender will allow that second loan.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 49356.91001297522 | 49356.91001297522 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 2930.550531064231 | 2930.550531064231 | 精确一致 |
| Initial new-loan monthly P&I | 2528.2720939718547 | 2528.2720939718547 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | -402.2784370923764 | -402.2784370923764 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 100000 | 100000 | 精确一致 |
| Cash at closing: assumption scenario | 55000 | 55000 | 精确一致 |
| Cash at closing: new-loan scenario | 56000 | 56000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 82783.32539159211 | 82783.32539159211 | 精确一致 |
| New-loan interest plus fees through horizon | 132140.23540456733 | 132140.23540456733 | 精确一致 |
| Assumption total debt remaining at horizon | 301950.29352773825 | 301950.29352773825 | 精确一致 |
| New-loan debt remaining at horizon | 374443.90976625605 | 374443.90976625605 | 精确一致 |
| Assumption cash through horizon including debt payoff | 532783.3253915921 | 532783.3253915921 | 精确一致 |
| New-loan cash through horizon including debt payoff | 582140.2354045673 | 582140.2354045673 | 精确一致 |
| Comparison horizon in months | 60 | 60 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`56d3c9f361e21affee7106a49c54ee6566abdbb5cf43a9fe7921c7ca71e1c719`；明细行数：60。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=financed-gap&price=450000&assumed_balance=300000&assumed_rate=3&remaining_months=240&assumption_fees=3000&new_rate=6.5&new_months=360&new_fees=6000&horizon_months=60&buyer_cash=50000&gap_rate=9&gap_months=120&gap_fees=2000
```

#### 案例 3：Ignore gap-loan charges when the gap is fully cash-funded

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][2]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Ignore gap-loan charges when the gap is fully cash-funded",
  "mode": "financed-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 3,
    "remaining_months": 240,
    "assumption_fees": 3000,
    "new_rate": 6.5,
    "new_months": 360,
    "new_fees": 6000,
    "horizon_months": 60,
    "buyer_cash": 150000,
    "gap_rate": 9,
    "gap_months": 120,
    "gap_fees": 99999
  },
  "expected": {
    "label": "Gap loan principal",
    "value": 0,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 150000; gap_rate: 9; gap_months: 120; gap_fees: 99999

计算步骤：

1. Buyer cash covers the full 150,000 gap, leaving zero gap principal.
2. No gap-loan payment, interest or fee is charged; the entered gap fee is ignored.

结果解释：

> Gap loan principal: 0.00 under these assumptions.

**修改后文案：**

输入 / 场景：

> Home price: $450,000 (USD). Assume $300,000 at a fixed 3% annual interest rate for the remaining 240 months, with $3,000 in fees. Pay the entire $150,000 price gap in cash. Compare with a $300,000 new loan at 6.5% for 360 months, with $6,000 in fees, over 60 months. The preset second-loan settings are 9%, 120 months and a $99,999 fee; they do not apply because no second loan is needed.

计算步骤：

1. Buyer cash of $150,000 covers the whole price gap, so the second loan has $0 principal. The assumed loan still has a $300,000 balance.
2. With no gap loan, its payment, interest and preset $99,999 fee are ignored. Modeled cash at closing is $150,000 toward the price plus the entered $3,000 assumption fee, or $153,000; other actual closing costs are not included.

结果解释：

> Gap loan principal is $0.00. The preset gap-loan fee is an ignored input in this test, not an actual closing charge.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 56851.309061261694 | 56851.309061261694 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 1663.792793561736 | 1663.792793561736 | 精确一致 |
| Initial new-loan monthly P&I | 1896.2040704788913 | 1896.2040704788913 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | 232.4112769171552 | 232.4112769171552 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 0 | 0 | 精确一致 |
| Cash at closing: assumption scenario | 153000 | 153000 | 精确一致 |
| Cash at closing: new-loan scenario | 156000 | 156000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 43753.867492163874 | 43753.867492163874 | 精确一致 |
| New-loan interest plus fees through horizon | 100605.17655342557 | 100605.17655342557 | 精确一致 |
| Assumption total debt remaining at horizon | 240926.29987845971 | 240926.29987845971 | 精确一致 |
| New-loan debt remaining at horizon | 280832.9323246921 | 280832.9323246921 | 精确一致 |
| Assumption cash through horizon including debt payoff | 493753.8674921639 | 493753.8674921639 | 精确一致 |
| New-loan cash through horizon including debt payoff | 550605.1765534256 | 550605.1765534256 | 精确一致 |
| Comparison horizon in months | 60 | 60 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`18667abc726db73ef0a3a92ba295555e6b7d3a5467d85ee4105fbdd33f7d41b5`；明细行数：60。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=financed-gap&price=450000&assumed_balance=300000&assumed_rate=3&remaining_months=240&assumption_fees=3000&new_rate=6.5&new_months=360&new_fees=6000&horizon_months=60&buyer_cash=150000&gap_rate=9&gap_months=120&gap_fees=99999
```

#### 案例 4：Track payoff at a horizon beyond the old remaining term

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][3]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Track payoff at a horizon beyond the old remaining term",
  "mode": "cash-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 0,
    "remaining_months": 12,
    "assumption_fees": 0,
    "new_rate": 0,
    "new_months": 24,
    "new_fees": 0,
    "horizon_months": 24
  },
  "expected": {
    "label": "New-loan cost minus assumption cost through horizon",
    "value": 0,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 0; remaining_months: 12; assumption_fees: 0; new_rate: 0; new_months: 24; new_fees: 0; horizon_months: 24

计算步骤：

1. Both zero-rate loans finish by month 24.
2. Different payment timing does not create financing profit: interest and fees are zero on both paths.

结果解释：

> New-loan cost minus assumption cost through horizon: 0.00 under these assumptions.

**修改后文案：**

输入 / 场景：

> Home price: $450,000 (USD); assumed balance: $300,000. Pay the $150,000 price gap in cash. Compare the assumed loan at 0% for its remaining 12 months with a $300,000 new loan at 0% for 24 months. Both have $0 in fees; compare them after 24 months.

计算步骤：

1. At 0%, the assumed loan requires $300,000 / 12 = $25,000 per month for 12 months; the new loan requires $300,000 / 24 = $12,500 per month for 24 months.
2. Both loans are fully repaid by month 24. Each path has $0 in interest and fees, despite different payment timing; the model does not assign an opportunity cost to the cash.

结果解释：

> The new-loan cost minus assumption cost is $0.00 after 24 months. Both loans have no modeled interest or fees; different initial monthly payments do not create a financing profit.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 0 | 0 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 25000 | 25000 | 精确一致 |
| Initial new-loan monthly P&I | 12500 | 12500 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | -12500 | -12500 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 0 | 0 | 精确一致 |
| Cash at closing: assumption scenario | 150000 | 150000 | 精确一致 |
| Cash at closing: new-loan scenario | 150000 | 150000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 0 | 0 | 精确一致 |
| New-loan interest plus fees through horizon | 0 | 0 | 精确一致 |
| Assumption total debt remaining at horizon | 0 | 0 | 精确一致 |
| New-loan debt remaining at horizon | 0 | 0 | 精确一致 |
| Assumption cash through horizon including debt payoff | 450000 | 450000 | 精确一致 |
| New-loan cash through horizon including debt payoff | 450000 | 450000 | 精确一致 |
| Comparison horizon in months | 24 | 24 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`c43946eed2a288002bba6b8bf44d6b8e4a9ac8191b5f58d788407259457b70f1`；明细行数：24。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=cash-gap&price=450000&assumed_balance=300000&assumed_rate=0&remaining_months=12&assumption_fees=0&new_rate=0&new_months=24&new_fees=0&horizon_months=24
```

#### 案例 5：Retain a negative assumption advantage when new borrowing is cheaper

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][4]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Retain a negative assumption advantage when new borrowing is cheaper",
  "mode": "financed-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 12,
    "remaining_months": 240,
    "assumption_fees": 9000,
    "new_rate": 2,
    "new_months": 360,
    "new_fees": 0,
    "horizon_months": 60,
    "buyer_cash": 50000,
    "gap_rate": 9,
    "gap_months": 120,
    "gap_fees": 2000
  },
  "expected": {
    "label": "New-loan cost minus assumption cost through horizon",
    "value": -183931.82621330972,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 12; remaining_months: 240; assumption_fees: 9000; new_rate: 2; new_months: 360; new_fees: 0; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000

计算步骤：

1. The assumed first loan has the higher note rate and fees in this hypothetical case.
2. The signed cost difference is negative, so the model does not present assumption as universally cheaper.

结果解释：

> New-loan cost minus assumption cost through horizon: -183,931.83 under these assumptions.

**修改后文案：**

输入 / 场景：

> All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at a fixed 12% annual interest rate with 240 months remaining and a $9,000 fee. Borrow the $100,000 gap at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 2% for 360 months and $0 fees over 60 months.

计算步骤：

1. The assumed-loan and gap-loan scenario has $221,457.95 in interest plus fees through month 60. The new-loan scenario has $37,526.12. These are hypothetical fixed-rate comparisons, not loan quotes.
2. New-loan cost minus assumption cost = $37,526.12 − $221,457.95 = -$183,931.83, rounded for display. The negative sign means the new-loan scenario costs less.

结果解释：

> The signed cost difference is -$183,931.83 over 60 months: the new-loan scenario has $183,931.83 less modeled interest and fees than the assumption scenario.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | -183931.82621330966 | -183931.82621330966 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 4570.016138211325 | 4570.016138211325 | 精确一致 |
| Initial new-loan monthly P&I | 1478.4778907552825 | 1478.4778907552825 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | -3091.538247456042 | -3091.538247456042 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 100000 | 100000 | 精确一致 |
| Cash at closing: assumption scenario | 61000 | 61000 | 精确一致 |
| Cash at closing: new-loan scenario | 50000 | 50000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 221457.94847488528 | 221457.94847488528 | 精确一致 |
| New-loan interest plus fees through horizon | 37526.12226157564 | 37526.12226157564 | 精确一致 |
| Assumption total debt remaining at horizon | 336256.9801822058 | 336256.9801822058 | 精确一致 |
| New-loan debt remaining at horizon | 348817.4488162587 | 348817.4488162587 | 精确一致 |
| Assumption cash through horizon including debt payoff | 671457.9484748853 | 671457.9484748853 | 精确一致 |
| New-loan cash through horizon including debt payoff | 487526.12226157566 | 487526.12226157566 | 精确一致 |
| Comparison horizon in months | 60 | 60 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`5ee06426c8c586f0b47831a2c8893de98f29a57190c8f3934e7099230d8bc510`；明细行数：60。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=financed-gap&price=450000&assumed_balance=300000&assumed_rate=12&remaining_months=240&assumption_fees=9000&new_rate=2&new_months=360&new_fees=0&horizon_months=60&buyer_cash=50000&gap_rate=9&gap_months=120&gap_fees=2000
```

#### 案例 6：Show remaining debt before either loan is fully repaid

数据：`src/lib/roa-assumption-content.json` · `$["assumable-mortgage"]["examples"][5]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Show remaining debt before either loan is fully repaid",
  "mode": "cash-gap",
  "values": {
    "price": 450000,
    "assumed_balance": 300000,
    "assumed_rate": 3,
    "remaining_months": 240,
    "assumption_fees": 3000,
    "new_rate": 6.5,
    "new_months": 360,
    "new_fees": 6000,
    "horizon_months": 1
  },
  "expected": {
    "label": "Assumption total debt remaining at horizon",
    "value": 299086.20720643824,
    "tolerance": 1e-05
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 1

计算步骤：

1. After one monthly payment, most principal remains outstanding.
2. The comparison includes that remaining payoff rather than counting a lower payment as a reduction of debt.

结果解释：

> Assumption total debt remaining at horizon: 299,086.21 under these assumptions.

**修改后文案：**

输入 / 场景：

> Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months remaining, and pay the $150,000 price gap in cash plus $3,000 in fees. Compare with a $300,000 new mortgage at 6.5% for 360 months and $6,000 in fees. Set the comparison horizon to just 1 month.

计算步骤：

1. The first assumed-loan principal-and-interest payment is $1,663.79. After that payment, $299,086.21 of principal remains; the lower payment has not erased the debt.
2. After the same first payment date, the new mortgage still owes $299,728.80. Include each remaining payoff balance when comparing acquisition cash through the horizon.

结果解释：

> Assumption debt remaining after 1 monthly payment is $299,086.21 (USD). This is outstanding principal, not a payment or an interest saving.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 3875.0000000000655 | 3875.0000000000655 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 1663.792793561736 | 1663.792793561736 | 精确一致 |
| Initial new-loan monthly P&I | 1896.2040704788913 | 1896.2040704788913 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | 232.4112769171552 | 232.4112769171552 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 0 | 0 | 精确一致 |
| Cash at closing: assumption scenario | 153000 | 153000 | 精确一致 |
| Cash at closing: new-loan scenario | 156000 | 156000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 3749.9999999999736 | 3749.9999999999736 | 精确一致 |
| New-loan interest plus fees through horizon | 7625.000000000039 | 7625.000000000039 | 精确一致 |
| Assumption total debt remaining at horizon | 299086.20720643824 | 299086.20720643824 | 精确一致 |
| New-loan debt remaining at horizon | 299728.79592952115 | 299728.79592952115 | 精确一致 |
| Assumption cash through horizon including debt payoff | 453750 | 453750 | 精确一致 |
| New-loan cash through horizon including debt payoff | 457625 | 457625 | 精确一致 |
| Comparison horizon in months | 1 | 1 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`7634d5e02a33401ad1e25a72ab97731c91f082f1606c53db8fcac807a01ec4f3`；明细行数：1。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=cash-gap&price=450000&assumed_balance=300000&assumed_rate=3&remaining_months=240&assumption_fees=3000&new_rate=6.5&new_months=360&new_fees=6000&horizon_months=1
```

### Mortgage Assumption Glossary

页面：https://www.calculatorfree.io/glossary/mortgage-assumption/

#### 案例 1：Compare the same 150,000 cash contribution

数据：`src/lib/roa-assumption-glossary.json` · `$[1]["example"]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Compare the same 150,000 cash contribution",
  "calculator": {
    "id": "assumable-mortgage",
    "mode": "cash-gap",
    "values": {
      "price": 450000,
      "assumed_balance": 300000,
      "assumed_rate": 3,
      "remaining_months": 240,
      "assumption_fees": 3000,
      "new_rate": 6.5,
      "new_months": 360,
      "new_fees": 6000,
      "horizon_months": 60
    },
    "expected": [
      {
        "label": "Purchase price minus assumed balance",
        "value": 150000,
        "tolerance": 1e-05
      }
    ]
  }
}
```

**修改前文案：**

输入 / 场景：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60

计算步骤：

1. 450,000 price − 300,000 assumed balance = 150,000 cash toward price.
2. Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees.

结果解释：

> Purchase price minus assumed balance: 150,000.00 under these assumptions.

假设与范围：

> One hypothetical USD purchase with an assumed fixed-rate amortizing loan and optional fixed-rate gap financing; compare with one new loan at the same cash contribution and monthly horizon. Fees paid separately. No underwater transaction, escrow/insurance, FHA/VA fee table, eligibility, APR, entitlement/release decision, appreciation or cash opportunity return.

**修改后文案：**

输入 / 场景：

> A buyer considers taking over a $300,000 mortgage on a $450,000 home (USD). The loan has a fixed 3% annual interest rate and 240 months left. The buyer pays the $150,000 price gap in cash plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months.

计算步骤：

1. The price gap is $450,000 − $300,000 = $150,000. This cash goes toward the home price; it is separate from the $3,000 assumption fee.
2. Modeled cash at closing includes only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for a new mortgage. These figures do not estimate every closing cost.

结果解释：

> The purchase-price gap is $150,000.00 before fees. Add only the entered $3,000 assumption fee for modeled cash at closing of $153,000.00; this excludes other closing costs and does not determine loan approval.

假设与范围：

> The entire price gap is paid in cash; there is no second loan. Both mortgages have fixed annual interest rates and monthly payments, and both are compared over 60 months. Fees are paid separately at closing. Property taxes, homeowners and mortgage insurance, escrow, and eligibility or approval decisions are excluded.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| New-loan cost minus assumption cost through horizon | 56851.309061261694 | 56851.309061261694 | 精确一致 |
| Initial assumption plus gap-loan monthly P&I | 1663.792793561736 | 1663.792793561736 | 精确一致 |
| Initial new-loan monthly P&I | 1896.2040704788913 | 1896.2040704788913 | 精确一致 |
| Initial monthly P&I difference: new minus assumption | 232.4112769171552 | 232.4112769171552 | 精确一致 |
| Purchase price minus assumed balance | 150000 | 150000 | 精确一致 |
| Gap loan principal | 0 | 0 | 精确一致 |
| Cash at closing: assumption scenario | 153000 | 153000 | 精确一致 |
| Cash at closing: new-loan scenario | 156000 | 156000 | 精确一致 |
| Assumption scenario interest plus fees through horizon | 43753.867492163874 | 43753.867492163874 | 精确一致 |
| New-loan interest plus fees through horizon | 100605.17655342557 | 100605.17655342557 | 精确一致 |
| Assumption total debt remaining at horizon | 240926.29987845971 | 240926.29987845971 | 精确一致 |
| New-loan debt remaining at horizon | 280832.9323246921 | 280832.9323246921 | 精确一致 |
| Assumption cash through horizon including debt payoff | 493753.8674921639 | 493753.8674921639 | 精确一致 |
| New-loan cash through horizon including debt payoff | 550605.1765534256 | 550605.1765534256 | 精确一致 |
| Comparison horizon in months | 60 | 60 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`1c6ad417273b7ffd962ba307cfc824fdfc44f901573fc32d954978ff4e18fa90`；明细行数：60。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/assumable-mortgage-calculator#calc=share_version=1&mode=cash-gap&price=450000&assumed_balance=300000&assumed_rate=3&remaining_months=240&assumption_fees=3000&new_rate=6.5&new_months=360&new_fees=6000&horizon_months=60
```

### Debt-to-Equity Ratio Calculator

页面：https://www.calculatorfree.io/debt-to-equity-ratio-calculator

#### 案例 1：Total liabilities divided by book equity

数据：`src/lib/ratio-property-three-content.json` · `$["debt-to-equity-ratio"]["examples"][0]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Total liabilities divided by book equity",
  "mode": "snapshot",
  "values": {
    "debt_basis": "Total liabilities",
    "debt": "240000",
    "equity": "160000"
  },
  "expected": {
    "label": "Debt-to-equity ratio",
    "value": 1.5,
    "tolerance": 1e-08
  }
}
```

**修改前文案：**

输入 / 场景：

> debt basis: Total liabilities; debt: 240000; equity: 160000

计算步骤：

1. Use $240,000 total liabilities and $160,000 matching book equity.
2. D/E = 240,000 / 160,000.
3. Selected liabilities / (liabilities + equity) = 240,000 / 400,000.

结果解释：

> D/E is 1.5000 and the selected numerator/capital share is 60%.

**修改后文案：**

输入 / 场景：

> At the same balance-sheet date, a company reports $240,000 in total liabilities and $160,000 in book shareholders' equity (assets minus liabilities). Use USD and the same company scope for both amounts. Select total liabilities, not just interest-bearing borrowing.

计算步骤：

1. Use $240,000 in total liabilities and $160,000 in matching book equity.
2. Debt-to-equity = $240,000 / $160,000 = 1.5000: $1.50 of liabilities for each $1 of book equity.
3. Selected liabilities / (liabilities + book equity) = $240,000 / $400,000 = 60%. This percentage has a different denominator from D/E.

结果解释：

> D/E is 1.5000. Total liabilities are 60% of total liabilities plus book equity; neither figure alone establishes a safe borrowing level.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Debt-to-equity ratio | 1.5 | 1.5 | 精确一致 |
| Selected numerator / (numerator + book equity) | 60 | 60 | 精确一致 |
| Selected numerator amount used | 240000 | 240000 | 精确一致 |
| Book equity used | 160000 | 160000 | 精确一致 |
| Numerator definition | 0; displayValue=Total liabilities | 0; displayValue=Total liabilities | 精确一致 |
| Equity interpretation | 0; displayValue=Positive book equity; compare only matching definitions | 0; displayValue=Positive book equity; compare only matching definitions | 精确一致 |

完整 typed Result SHA-256（前后相同）：`73060cd4b80f32c70c10c547126ea064cd31156ff9371ce181d755a1ab9db5d5`；明细行数：1。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/debt-to-equity-ratio-calculator#calc=share_version=1&mode=snapshot&debt_basis=Total+liabilities&debt=240000&equity=160000
```

#### 案例 2：A narrower debt definition gives a different ratio

数据：`src/lib/ratio-property-three-content.json` · `$["debt-to-equity-ratio"]["examples"][1]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "A narrower debt definition gives a different ratio",
  "mode": "snapshot",
  "values": {
    "debt_basis": "Interest-bearing debt",
    "debt": "160000",
    "equity": "160000"
  },
  "expected": {
    "label": "Debt-to-equity ratio",
    "value": 1,
    "tolerance": 1e-08
  }
}
```

**修改前文案：**

输入 / 场景：

> debt basis: Interest-bearing debt; debt: 160000; equity: 160000

计算步骤：

1. For the same company and $160,000 equity, select $160,000 interest-bearing debt rather than $240,000 total liabilities.
2. D/E becomes 160,000 / 160,000 = 1.
3. The selected capital denominator is 160,000 + 160,000, excluding $80,000 other liabilities.

结果解释：

> Borrowing-based D/E is 1.0000 and selected debt/capital is 50%; debt/total assets would instead be 40% if assets are $400,000.

**修改后文案：**

输入 / 场景：

> For the same company, select $160,000 in interest-bearing debt, meaning borrowing that carries interest, and $160,000 in book shareholders' equity. All amounts are USD at the same date and company scope. This numerator excludes other liabilities.

计算步骤：

1. Select $160,000 in interest-bearing debt rather than the $240,000 total liabilities used in the first example; book equity stays $160,000.
2. D/E = $160,000 / $160,000 = 1.0000.
3. Selected debt / (selected debt + book equity) = $160,000 / $320,000 = 50%, excluding the illustrative $80,000 of other liabilities.

结果解释：

> Borrowing-based D/E is 1.0000, and selected debt/capital is 50%. If total assets are $400,000, debt/assets would be 40%; that is a separate calculation, not the selected 50% measure.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Debt-to-equity ratio | 1 | 1 | 精确一致 |
| Selected numerator / (numerator + book equity) | 50 | 50 | 精确一致 |
| Selected numerator amount used | 160000 | 160000 | 精确一致 |
| Book equity used | 160000 | 160000 | 精确一致 |
| Numerator definition | 0; displayValue=Interest-bearing debt | 0; displayValue=Interest-bearing debt | 精确一致 |
| Equity interpretation | 0; displayValue=Positive book equity; compare only matching definitions | 0; displayValue=Positive book equity; compare only matching definitions | 精确一致 |

完整 typed Result SHA-256（前后相同）：`70425d9d55ed35c199ac13274aa09f02935b23cb1c96dca91090fa47928b821f`；明细行数：1。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/debt-to-equity-ratio-calculator#calc=share_version=1&mode=snapshot&debt_basis=Interest-bearing+debt&debt=160000&equity=160000
```

#### 案例 3：Repayment and new equity affect different balances

数据：`src/lib/ratio-property-three-content.json` · `$["debt-to-equity-ratio"]["examples"][2]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "Repayment and new equity affect different balances",
  "mode": "changes",
  "values": {
    "debt_basis": "Total liabilities",
    "debt": "240000",
    "equity": "160000",
    "repayment": "40000",
    "equity_injection": "40000"
  },
  "expected": {
    "label": "Debt-to-equity after entered changes",
    "value": 1,
    "tolerance": 1e-08
  }
}
```

**修改前文案：**

输入 / 场景：

> debt basis: Total liabilities; debt: 240000; equity: 160000; repayment: 40000; equity injection: 40000

计算步骤：

1. Repay $40,000 from existing company cash: liabilities fall to $200,000 and equity stays $160,000.
2. Separately raise $40,000 new equity retained as cash: equity becomes $200,000.
3. Apply both independent entries: D/E = 200,000 / 200,000.

结果解释：

> D/E moves from 1.5000 to 1.0000; repayment alone gives 1.2500 and new equity alone gives 1.2000.

**修改后文案：**

输入 / 场景：

> Start with $240,000 in total liabilities and $160,000 in book shareholders' equity (USD). Repay $40,000 from existing company cash. Separately raise $40,000 in new equity capital and retain it as company cash. Use matching company scope and balance-sheet amounts.

计算步骤：

1. Repaying $40,000 from existing cash reduces liabilities to $200,000; book equity stays $160,000.
2. The separate $40,000 equity injection increases book equity to $200,000 and is retained as cash; it is not counted as the source of the first repayment.
3. Applying both independent changes gives D/E = $200,000 / $200,000 = 1.0000. Cash availability, fees and taxes are not tested by this worksheet.

结果解释：

> D/E changes from 1.5000 to 1.0000 with both entries. Repayment alone gives 1.2500; new equity alone gives 1.2000. These are ratios, not percentages.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Debt-to-equity after entered changes | 1 | 1 | 精确一致 |
| Selected numerator / (numerator + book equity) | 50 | 50 | 精确一致 |
| Selected numerator amount used | 200000 | 200000 | 精确一致 |
| Book equity used | 200000 | 200000 | 精确一致 |
| Numerator definition | 0; displayValue=Total liabilities | 0; displayValue=Total liabilities | 精确一致 |
| Equity interpretation | 0; displayValue=Positive book equity; compare only matching definitions | 0; displayValue=Positive book equity; compare only matching definitions | 精确一致 |
| Debt-to-equity before entered changes | 1.5 | 1.5 | 精确一致 |
| Entered repayment from existing company cash | 40000 | 40000 | 精确一致 |
| New equity capital retained in the company | 40000 | 40000 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`9c32781f85d18d704bb0ecdd46dac48018d1615c3524a822fe3e29713e01e64b`；明细行数：4。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/debt-to-equity-ratio-calculator#calc=share_version=1&mode=changes&debt_basis=Total+liabilities&debt=240000&equity=160000&repayment=40000&equity_injection=40000
```

#### 案例 4：New equity can restore a positive denominator

数据：`src/lib/ratio-property-three-content.json` · `$["debt-to-equity-ratio"]["examples"][3]`。

**冻结且未修改的原始案例参数与校验键：**

```json
{
  "title": "New equity can restore a positive denominator",
  "mode": "changes",
  "values": {
    "debt_basis": "Total liabilities",
    "debt": "100000",
    "equity": "-20000",
    "repayment": "0",
    "equity_injection": "70000"
  },
  "expected": {
    "label": "Debt-to-equity after entered changes",
    "value": 2,
    "tolerance": 1e-08
  }
}
```

**修改前文案：**

输入 / 场景：

> debt basis: Total liabilities; debt: 100000; equity: -20000; repayment: 0; equity injection: 70000

计算步骤：

1. The initial $−20,000 book equity does not receive a meaningful D/E score.
2. A $70,000 new equity injection retained in the company increases equity to $50,000.
3. Debt remains $100,000, giving an after-change ratio of 2.

结果解释：

> The before-change ratio stays flagged. After-change D/E is 2.0000 once equity becomes positive.

**修改后文案：**

输入 / 场景：

> A company has $100,000 in total liabilities and -$20,000 in book shareholders' equity (USD). Enter $0 repayment and $70,000 in new equity capital retained as company cash. Keep the same company scope; a negative equity balance represents a book deficit.

计算步骤：

1. With -$20,000 in book equity, the starting D/E is flagged as not meaningful and cannot be used as a positive-equity leverage comparison.
2. The $70,000 equity injection changes book equity to -$20,000 + $70,000 = $50,000. No liabilities are repaid.
3. Liabilities remain $100,000, so after-change D/E = $100,000 / $50,000 = 2.0000.

结果解释：

> The before-change ratio remains flagged. After-change D/E is 2.0000 once book equity is positive; restoring a positive denominator does not by itself establish financial health.

**原始计算结果逐项比较：**

| 指标 | 修改前原始值 | 修改后原始值 | 结果 |
| --- | --- | --- | --- |
| Debt-to-equity after entered changes | 2 | 2 | 精确一致 |
| Selected numerator / (numerator + book equity) | 66.66666666666666 | 66.66666666666666 | 精确一致 |
| Selected numerator amount used | 100000 | 100000 | 精确一致 |
| Book equity used | 50000 | 50000 | 精确一致 |
| Numerator definition | 0; displayValue=Total liabilities | 0; displayValue=Total liabilities | 精确一致 |
| Equity interpretation | 0; displayValue=Positive book equity; compare only matching definitions | 0; displayValue=Positive book equity; compare only matching definitions | 精确一致 |
| Debt-to-equity before entered changes | 0; displayValue=Not meaningful: book equity is zero or negative | 0; displayValue=Not meaningful: book equity is zero or negative | 精确一致 |
| Entered repayment from existing company cash | 0 | 0 | 精确一致 |
| New equity capital retained in the company | 70000 | 70000 | 精确一致 |

完整 typed Result SHA-256（前后相同）：`d959b0e1b7f2ed2b0a25972f1804227982bf395c78cbea4f40cb6aec3172820e`；明细行数：4。完整对象和每行明细已在仓库外快照中保留并用 Node `assert.deepStrictEqual` 比较。

原预设链接（前后完全一致）：

```text
/debt-to-equity-ratio-calculator#calc=share_version=1&mode=changes&debt_basis=Total+liabilities&debt=100000&equity=-20000&repayment=0&equity_injection=70000
```

## 5. 共享数据与上一批保护

| 文件 | 其他内容 / 引用 | 实际保护结果 |
| --- | --- | --- |
| priority-two-content.json | cap-rate；信用卡 items / summary / scope / sources / updatedOn；long-tail-content.ts 读取的问答和日期 | 指定案例之外字节一致 |
| repayment-expanded-examples.json | 第一批 amortization 全部 4 例；由 guides.ts 追加示例 | amortization 全对象深度相等 |
| expansion-four-content.json | ebitda、invoice-factoring、average-daily-balance；配套术语使用独立文件 | 其他对象字节一致；Factoring Reserve 术语内容深度相等 |
| roa-assumption-content.json | return-on-assets；独立的对比指南文件 | 其他对象字节一致；相关页面正文一致 |
| roa-assumption-glossary.json | return-on-assets 术语；术语目录和 Key terms 使用 definition / name | 其他对象以及本术语非 example 字段不变 |
| ratio-property-three-content.json | sortino-ratio、gross-rent-multiplier；配套术语文件 | 其他对象字节一致；术语数据不变 |

运行时全量 guides 比较只有四个目标计算器的 examples 变化；全量 glossary 比较只有 mortgage-assumption 的 example 变化。第一批 Amortization、COBRA 和 Factoring Reserve 内容均深度相等。上一阶段 `GuideDirectoryControls.tsx`、已提交的 CLS 报告及第一批报告没有修改。

Git 历史中 CLS Commit `b47cbed1033d6c9fc827293676b435921c898598` 及第一批 Commit `354b88ca620dcbd1f25e3aa8914c0a04c6752254` 保留。原来未跟踪的 `SEO_AUDIT_REPORT.md` 和 `SECOND_BATCH_CONTENT_PLAN.md` 保持原字节，不暂存。

## 6. SEO 与 GEO 内容改进及边界

- 直接解释用户能识别的输入、USD 金额、APR / 年利率、期限及日计息基础，减少程序变量名造成的阅读负担。
- 将输入、计算过程、结果和适用范围连在同一案例中，便于搜索系统与 AI 区分本金、利息、费用、现金投入和期末债务。
- 比较期限和贷款真实剩余期限分别说明；保留负差额、非正权益警示及假设利率，未声称市场报价、审批结果或金融专业审核。
- 5 页禁用 JavaScript 访问验证全部 18 例的更新文案存在于静态 HTML，可解析与可抓取；保持现有折叠区域及链接，不改变 UI。
- Title / Meta / H1 / Canonical / Schema 未变；没有关键词堆砌、新增来源、虚构审核或 SEO 效果承诺。
- 静态可读不等于 Google 已收录或 AI 会引用。本次没有 GSC、排名、搜索量、CrUX 或 AI 引用数据，也未部署生产。

## 7. 测试和构建结果

修改前后均使用仓库外隔离副本，复制相同依赖，在 `SITE_URL=https://www.calculatorfree.io`、`SITE_INDEXABLE=true` 下构建。构建和审计脚本的生成文件留在隔离目录，不回写实际 Git 工作区。

| 检查 | 实际结果 | 证据文件（仓库外目录） |
| --- | --- | --- |
| 修改前 npm run build | 通过（退出码 0） | before-build.log |
| 修改后 npm test | 3,996 通过；0 失败 | tests.log |
| 修改后 npm run typecheck | 通过（退出码 0） | typecheck.log |
| 修改后 npm run build | 通过（退出码 0） | after-build.log |
| scripts/check-seo-build.py https://www.calculatorfree.io | 通过：505 页、4 子 Sitemap、36,898 次站内链接、3,195 状态链接、212 跳转规则 | seo-check.log |
| scripts/check-adsense-build.mjs | 通过：596 HTML；publisher ca-pub-5145325695425659；嵌入页 / 错误页无广告校验通过 | adsense-check.log |
| 完整数值与类型比较 | 18 / 18 个完整 Result 精确一致；567 行明细一致；181 模型定义一致 | data-verification.json / before-snapshot.json / after-snapshot.json |
| JSON 精确替换边界 | 六文件70 token；其他字节全相同 | token-scope-verification.json / applied-string-edits.json |
| 静态 HTML 与全站输出比较 | 505 页元信息 / 链接一致；500 非目标页正文不变 | export-verification.json |
| 无 JavaScript SSR 阅读 | 5 页 / 18 例全部更新文案可读取 | browser-qa.json |
| 四视口响应式回归 | 5 × 4 = 20 场景通过；无页面 / 示例文本水平溢出、无未捕获异常或 console error | browser-qa.json / after-*.png / example-*.png |
| 实际点击示例预设 | 18 / 18 通过：链接一致、输入恢复一致、相应结果显示一致 | browser-qa.json |

### 7.1 四视口逐页结果

| 页面 | 320px | 390px | 768px | 1440px |
| --- | --- | --- | --- | --- |
| Credit Card Minimum Payment Calculator | 通过 | 通过 | 通过 | 通过 |
| Construction Loan Calculator | 通过 | 通过 | 通过 | 通过 |
| Assumable Mortgage Calculator | 通过 | 通过 | 通过 | 通过 |
| Mortgage Assumption Glossary | 通过 | 通过 | 通过 | 通过 |
| Debt-to-Equity Ratio Calculator | 通过 | 通过 | 通过 | 通过 |

自动化使用本机 Chromium，视口高度 844px。逐页展开示例的祖先折叠容器，检查文本盒边界及文档宽度；同时对照修改前后的元信息、Schema、链接、默认输入与默认计算结果。另人工查看五页 390px 示例截图和施工贷款 320px 截图：美元金额、日期、百分比及新增交割范围限定正常换行，没有为容纳文案修改 CSS。

### 7.2 示例预设实际点击回归

| 页面 / 例号 | 对应校验指标 | 页面显示 | 恢复字段数 | 结果 |
| --- | --- | --- | --- | --- |
| credit-card-minimum-payment #1 | Initial modeled minimum payment | $200.00 | 6 | 通过 |
| credit-card-minimum-payment #2 | Initial payment including extra | $10.20 | 6 | 通过 |
| credit-card-minimum-payment #3 | Total interest | $2,273.94 | 6 | 通过 |
| credit-card-minimum-payment #4 | Total interest | $1,567.26 | 6 | 通过 |
| construction-loan #1 | Total construction interest | $739.73 | 8 | 通过 |
| construction-loan #2 | Interest plus entered fees | $1,750.00 | 8 | 通过 |
| construction-loan #3 | Total construction interest | $509.59 | 8 | 通过 |
| assumable-mortgage #1 | Purchase price minus assumed balance | $150,000.00 | 9 | 通过 |
| assumable-mortgage #2 | Gap loan principal | $100,000.00 | 13 | 通过 |
| assumable-mortgage #3 | Gap loan principal | $0.00 | 10 | 通过 |
| assumable-mortgage #4 | New-loan cost minus assumption cost through horizon | $0.00 | 9 | 通过 |
| assumable-mortgage #5 | New-loan cost minus assumption cost through horizon | -$183,931.83 | 13 | 通过 |
| assumable-mortgage #6 | Assumption total debt remaining at horizon | $299,086.21 | 9 | 通过 |
| mortgage-assumption #1 | Purchase price minus assumed balance | $150,000.00 | 9 | 通过 |
| debt-to-equity-ratio #1 | Debt-to-equity ratio | 1.5000 | 3 | 通过 |
| debt-to-equity-ratio #2 | Debt-to-equity ratio | 1.0000 | 3 | 通过 |
| debt-to-equity-ratio #3 | Debt-to-equity after entered changes | 1.0000 | 5 | 通过 |
| debt-to-equity-ratio #4 | Debt-to-equity after entered changes | 2.0000 | 5 | 通过 |

这些浏览器显示检查是额外的功能回归；完整精度保证来自前述全部 Result 深度精确比较，而不是只检查表内显示值。

### 7.3 输出保护文件

以下生产导出文件前后字节一致：`sitemap.xml`、`sitemap-calculators.xml`、`sitemap-guides.xml`、`sitemap-glossary.xml`、`sitemap-pages.xml`、`robots.txt`、`_redirects`、`_headers`、`ads.txt`、`llms.txt`。全部 CSS 文件的路径和 SHA-256 一致。脚本已确认全站 URL、内部链接和状态 fragment 未变；应用 JS 源码、UI 组件和 CSS 源码的 tracked 哈希也未变。构建产物可能产生内容 chunk 哈希变化，这不等于修改计算器代码。

## 8. Git diff 与最终工作区

本次没有暂存。实际源码 diff 为六文件 **70 行增加、70 行删除**，每个修改行仅替换一个批准的字符串。新增本实施报告；原计划和原审计报告继续未跟踪。HEAD 保持基线，生产分支未切换或修改。

```diff
diff --git a/src/lib/expansion-four-content.json b/src/lib/expansion-four-content.json
index 80a25d2..62098ea 100644
--- a/src/lib/expansion-four-content.json
+++ b/src/lib/expansion-four-content.json
@@ -315,13 +315,13 @@
           "day_basis": "365",
           "fees": 1000
         },
-        "inputs": "commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000\n2026-11-16, 50000; apr: 12; day_basis: 365; fees: 1000",
+        "inputs": "Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and another $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.",
         "steps": [
-          "50,000 is outstanding for November 1\u201315: 15 days.",
-          "100,000 is outstanding for November 16\u201330: 15 days.",
-          "Interest = (50,000 \u00d7 15 + 100,000 \u00d7 15) \u00d7 0.12 / 365 = 739.72602740."
+          "The first $50,000 draw accrues interest for November 1-15: 15 days. The unused commitment does not accrue interest.",
+          "After the second draw, $100,000 is outstanding for November 16-30: 15 days, including the draw date.",
+          "Interest = ($50,000 \u00d7 15 + $100,000 \u00d7 15) \u00d7 12% / 365 = $739.73, rounded for display. The separately paid $1,000 fee is not added to principal."
         ],
-        "answer": "Total construction interest: 739.73 under these assumptions.",
+        "answer": "Total construction interest is $739.73 (USD). Including the separately paid $1,000 fee, the modeled cost is $1,739.73; $100,000 in drawn principal remains outstanding.",
         "expected": {
           "label": "Total construction interest",
           "value": 739.7260273972603,
@@ -341,12 +341,12 @@
           "day_basis": "360",
           "fees": 1000
         },
-        "inputs": "commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000\n2026-11-16, 50000; apr: 12; day_basis: 360; fees: 1000",
+        "inputs": "Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 360, and $1,000 in fees paid separately.",
         "steps": [
-          "Use the same draw timeline and divide actual days by 360 instead of 365.",
-          "Interest = 2,250,000 \u00d7 0.12 / 360 = 750. Add separately paid fees of 1,000 for cost of 1,750."
+          "Use $50,000 for the first 15 days and $100,000 for the next 15 days. Actual/360 means counting the actual calendar days and using 360 as the annual rate divisor.",
+          "Interest = ($50,000 \u00d7 15 + $100,000 \u00d7 15) \u00d7 12% / 360 = $750. Add the separately paid $1,000 fee for a total of $1,750."
         ],
-        "answer": "Interest plus entered fees: 1,750.00 under these assumptions.",
+        "answer": "Interest plus entered fees totals $1,750.00 (USD): $750 in interest and $1,000 in fees. The fees do not increase the $100,000 ending principal.",
         "expected": {
           "label": "Interest plus entered fees",
           "value": 1750,
@@ -366,12 +366,12 @@
           "day_basis": "365",
           "fees": 1000
         },
-        "inputs": "commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000\n2026-11-30, 50000; apr: 12; day_basis: 365; fees: 1000",
+        "inputs": "Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and delay the second $50,000 draw until November 30. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.",
         "steps": [
-          "50,000 lasts 29 days, then 100,000 lasts one day.",
-          "Interest = (50,000 \u00d7 29 + 100,000) \u00d7 0.12 / 365 = 509.58904110."
+          "The first $50,000 is outstanding for November 1-29: 29 days. Both draws total $100,000 on November 30, which counts as one interest day.",
+          "Interest = ($50,000 \u00d7 29 + $100,000 \u00d7 1) \u00d7 12% / 365 = $509.59, rounded for display. Add $1,000 in separately paid fees for a modeled cost of $1,509.59."
         ],
-        "answer": "Total construction interest: 509.59 under these assumptions.",
+        "answer": "Total construction interest is $509.59 (USD). Add $1,000 in separately paid fees for a modeled interest-plus-fee cost of $1,509.59. The $100,000 in drawn principal remains outstanding.",
         "expected": {
           "label": "Total construction interest",
           "value": 509.5890410958904,
diff --git a/src/lib/priority-two-content.json b/src/lib/priority-two-content.json
index f10d7fc..661b85e 100644
--- a/src/lib/priority-two-content.json
+++ b/src/lib/priority-two-content.json
@@ -277,7 +277,7 @@
           "interest_extra": "Yes",
           "extra": "0"
         },
-        "inputs": "$5,000 balance, 24% APR, 2% opening-balance minimum plus interest and a $25 floor.",
+        "inputs": "Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. Each month, the minimum is 2% of the opening balance plus that month's interest, with a $25 payment floor. Pay no extra above the recalculated minimum.",
         "steps": [
           "First-month interest is $5,000 × 24% / 12 = $100.",
           "The percentage component is $100. The modeled minimum is max($25, $100 + $100) = $200.",
@@ -300,7 +300,7 @@
           "interest_extra": "Yes",
           "extra": "50"
         },
-        "inputs": "$10 balance at 24% APR, $25 minimum floor and $50 extra.",
+        "inputs": "Credit card balance: $10 (USD); annual percentage rate (APR): 24%. Use a 2% opening-balance minimum plus monthly interest, a $25 payment floor, and $50 extra above the minimum. The payment cannot exceed the balance plus interest owed.",
         "steps": [
           "One month’s modeled interest is $0.20, so only $10.20 is owed.",
           "The floor and extra cannot force an overpayment. The entire $10.20 is paid in one month."
diff --git a/src/lib/ratio-property-three-content.json b/src/lib/ratio-property-three-content.json
index 292b999..5a3ef5c 100644
--- a/src/lib/ratio-property-three-content.json
+++ b/src/lib/ratio-property-three-content.json
@@ -267,13 +267,13 @@
           "debt": "240000",
           "equity": "160000"
         },
-        "inputs": "debt basis: Total liabilities; debt: 240000; equity: 160000",
+        "inputs": "At the same balance-sheet date, a company reports $240,000 in total liabilities and $160,000 in book shareholders' equity (assets minus liabilities). Use USD and the same company scope for both amounts. Select total liabilities, not just interest-bearing borrowing.",
         "steps": [
-          "Use $240,000 total liabilities and $160,000 matching book equity.",
-          "D/E = 240,000 / 160,000.",
-          "Selected liabilities / (liabilities + equity) = 240,000 / 400,000."
+          "Use $240,000 in total liabilities and $160,000 in matching book equity.",
+          "Debt-to-equity = $240,000 / $160,000 = 1.5000: $1.50 of liabilities for each $1 of book equity.",
+          "Selected liabilities / (liabilities + book equity) = $240,000 / $400,000 = 60%. This percentage has a different denominator from D/E."
         ],
-        "answer": "D/E is 1.5000 and the selected numerator/capital share is 60%.",
+        "answer": "D/E is 1.5000. Total liabilities are 60% of total liabilities plus book equity; neither figure alone establishes a safe borrowing level.",
         "expected": {
           "label": "Debt-to-equity ratio",
           "value": 1.5,
@@ -288,13 +288,13 @@
           "debt": "160000",
           "equity": "160000"
         },
-        "inputs": "debt basis: Interest-bearing debt; debt: 160000; equity: 160000",
+        "inputs": "For the same company, select $160,000 in interest-bearing debt, meaning borrowing that carries interest, and $160,000 in book shareholders' equity. All amounts are USD at the same date and company scope. This numerator excludes other liabilities.",
         "steps": [
-          "For the same company and $160,000 equity, select $160,000 interest-bearing debt rather than $240,000 total liabilities.",
-          "D/E becomes 160,000 / 160,000 = 1.",
-          "The selected capital denominator is 160,000 + 160,000, excluding $80,000 other liabilities."
+          "Select $160,000 in interest-bearing debt rather than the $240,000 total liabilities used in the first example; book equity stays $160,000.",
+          "D/E = $160,000 / $160,000 = 1.0000.",
+          "Selected debt / (selected debt + book equity) = $160,000 / $320,000 = 50%, excluding the illustrative $80,000 of other liabilities."
         ],
-        "answer": "Borrowing-based D/E is 1.0000 and selected debt/capital is 50%; debt/total assets would instead be 40% if assets are $400,000.",
+        "answer": "Borrowing-based D/E is 1.0000, and selected debt/capital is 50%. If total assets are $400,000, debt/assets would be 40%; that is a separate calculation, not the selected 50% measure.",
         "expected": {
           "label": "Debt-to-equity ratio",
           "value": 1.0,
@@ -311,13 +311,13 @@
           "repayment": "40000",
           "equity_injection": "40000"
         },
-        "inputs": "debt basis: Total liabilities; debt: 240000; equity: 160000; repayment: 40000; equity injection: 40000",
+        "inputs": "Start with $240,000 in total liabilities and $160,000 in book shareholders' equity (USD). Repay $40,000 from existing company cash. Separately raise $40,000 in new equity capital and retain it as company cash. Use matching company scope and balance-sheet amounts.",
         "steps": [
-          "Repay $40,000 from existing company cash: liabilities fall to $200,000 and equity stays $160,000.",
-          "Separately raise $40,000 new equity retained as cash: equity becomes $200,000.",
-          "Apply both independent entries: D/E = 200,000 / 200,000."
+          "Repaying $40,000 from existing cash reduces liabilities to $200,000; book equity stays $160,000.",
+          "The separate $40,000 equity injection increases book equity to $200,000 and is retained as cash; it is not counted as the source of the first repayment.",
+          "Applying both independent changes gives D/E = $200,000 / $200,000 = 1.0000. Cash availability, fees and taxes are not tested by this worksheet."
         ],
-        "answer": "D/E moves from 1.5000 to 1.0000; repayment alone gives 1.2500 and new equity alone gives 1.2000.",
+        "answer": "D/E changes from 1.5000 to 1.0000 with both entries. Repayment alone gives 1.2500; new equity alone gives 1.2000. These are ratios, not percentages.",
         "expected": {
           "label": "Debt-to-equity after entered changes",
           "value": 1.0,
@@ -334,13 +334,13 @@
           "repayment": "0",
           "equity_injection": "70000"
         },
-        "inputs": "debt basis: Total liabilities; debt: 100000; equity: -20000; repayment: 0; equity injection: 70000",
+        "inputs": "A company has $100,000 in total liabilities and -$20,000 in book shareholders' equity (USD). Enter $0 repayment and $70,000 in new equity capital retained as company cash. Keep the same company scope; a negative equity balance represents a book deficit.",
         "steps": [
-          "The initial $−20,000 book equity does not receive a meaningful D/E score.",
-          "A $70,000 new equity injection retained in the company increases equity to $50,000.",
-          "Debt remains $100,000, giving an after-change ratio of 2."
+          "With -$20,000 in book equity, the starting D/E is flagged as not meaningful and cannot be used as a positive-equity leverage comparison.",
+          "The $70,000 equity injection changes book equity to -$20,000 + $70,000 = $50,000. No liabilities are repaid.",
+          "Liabilities remain $100,000, so after-change D/E = $100,000 / $50,000 = 2.0000."
         ],
-        "answer": "The before-change ratio stays flagged. After-change D/E is 2.0000 once equity becomes positive.",
+        "answer": "The before-change ratio remains flagged. After-change D/E is 2.0000 once book equity is positive; restoring a positive denominator does not by itself establish financial health.",
         "expected": {
           "label": "Debt-to-equity after entered changes",
           "value": 2.0,
diff --git a/src/lib/repayment-expanded-examples.json b/src/lib/repayment-expanded-examples.json
index eeb8215..9e95113 100644
--- a/src/lib/repayment-expanded-examples.json
+++ b/src/lib/repayment-expanded-examples.json
@@ -133,11 +133,11 @@
         "interest_extra": "Yes",
         "extra": "50"
       },
-      "inputs": "principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 50",
+      "inputs": "Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $50 above each changing minimum.",
       "steps": [
-        "The first modeled payment is $250.00; the model then follows each monthly interest and principal amount.",
+        "The first month has $100.00 in interest and a $200.00 minimum. Adding $50 makes the first payment $250.00; the second modeled payment falls to $244.00.",
         "The balance is cleared in 53 monthly periods, with $2,273.94 in total interest.",
-        "Interest differs from the stated baseline by $2,351.13. Final payments are capped at the amount owed."
+        "Compared with minimum-only payments under the same rule, interest is $2,351.13 lower. The $50 extra stays fixed; the total payment changes and is capped at the amount owed."
       ],
       "answer": "53 payments; $2,273.94 total interest under these assumptions.",
       "expected": {
@@ -157,11 +157,11 @@
         "interest_extra": "Yes",
         "extra": "100"
       },
-      "inputs": "principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 100",
+      "inputs": "Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $100 above each changing minimum.",
       "steps": [
-        "The first modeled payment is $300.00; the model then follows each monthly interest and principal amount.",
+        "The first month has $100.00 in interest and a $200.00 minimum. Adding $100 makes the first payment $300.00; the second modeled payment falls to $292.00.",
         "The balance is cleared in 34 monthly periods, with $1,567.26 in total interest.",
-        "Interest differs from the stated baseline by $3,057.81. Final payments are capped at the amount owed."
+        "Compared with minimum-only payments under the same rule, interest is $3,057.81 lower. The $100 extra stays fixed; the total payment changes and is capped at the amount owed."
       ],
       "answer": "34 payments; $1,567.26 total interest under these assumptions.",
       "expected": {
diff --git a/src/lib/roa-assumption-content.json b/src/lib/roa-assumption-content.json
index 8c38bae..2992eae 100644
--- a/src/lib/roa-assumption-content.json
+++ b/src/lib/roa-assumption-content.json
@@ -151,12 +151,12 @@
           "new_fees": 6000,
           "horizon_months": 60
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60",
+        "inputs": "Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months (20 years) remaining. Pay the $150,000 price gap in cash, plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months (30 years), with $6,000 in fees, over the same 60 months (5 years).",
         "steps": [
-          "450,000 price \u2212 300,000 assumed balance = 150,000 cash toward price.",
-          "Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees."
+          "Cash toward the purchase price = $450,000 price \u2212 $300,000 assumed balance = $150,000. This is separate from closing fees.",
+          "Modeled cash at closing covers only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for the new mortgage. Actual closing costs may include other items."
         ],
-        "answer": "Purchase price minus assumed balance: 150,000.00 under these assumptions.",
+        "answer": "The price gap requires $150,000.00 toward the purchase. Adding only the entered $3,000 assumption fee gives $153,000.00 in modeled cash at closing; this is not a complete closing-cost estimate.",
         "expected": {
           "label": "Purchase price minus assumed balance",
           "value": 150000.0,
@@ -181,12 +181,12 @@
           "gap_months": 120,
           "gap_fees": 2000
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000",
+        "inputs": "All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at 3% with 240 months remaining and a $3,000 closing fee. Finance the remaining $100,000 at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months. All rates are fixed annual interest rates.",
         "steps": [
-          "450,000 \u2212 300,000 \u2212 50,000 buyer cash = 100,000 second loan.",
-          "The alternative new mortgage is 400,000, matching total initial borrowing."
+          "Gap loan = $450,000 price \u2212 $300,000 assumed balance \u2212 $50,000 buyer cash = $100,000. Modeled assumption cash at closing is the $50,000 purchase contribution plus entered fees of $3,000 and $2,000, totaling $55,000; unentered closing costs are excluded.",
+          "The new mortgage is $450,000 \u2212 $50,000 = $400,000, matching total initial debt. Its modeled cash at closing is $50,000 plus the entered $6,000 fee, or $56,000. These figures exclude unentered closing costs. Compare both paths over 60 months; gap financing is only an assumed scenario."
         ],
-        "answer": "Gap loan principal: 100,000.00 under these assumptions.",
+        "answer": "Gap loan principal is $100,000.00 (USD), in addition to the $300,000 assumed loan. The model does not determine whether a lender will allow that second loan.",
         "expected": {
           "label": "Gap loan principal",
           "value": 100000.0,
@@ -211,12 +211,12 @@
           "gap_months": 120,
           "gap_fees": 99999
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 150000; gap_rate: 9; gap_months: 120; gap_fees: 99999",
+        "inputs": "Home price: $450,000 (USD). Assume $300,000 at a fixed 3% annual interest rate for the remaining 240 months, with $3,000 in fees. Pay the entire $150,000 price gap in cash. Compare with a $300,000 new loan at 6.5% for 360 months, with $6,000 in fees, over 60 months. The preset second-loan settings are 9%, 120 months and a $99,999 fee; they do not apply because no second loan is needed.",
         "steps": [
-          "Buyer cash covers the full 150,000 gap, leaving zero gap principal.",
-          "No gap-loan payment, interest or fee is charged; the entered gap fee is ignored."
+          "Buyer cash of $150,000 covers the whole price gap, so the second loan has $0 principal. The assumed loan still has a $300,000 balance.",
+          "With no gap loan, its payment, interest and preset $99,999 fee are ignored. Modeled cash at closing is $150,000 toward the price plus the entered $3,000 assumption fee, or $153,000; other actual closing costs are not included."
         ],
-        "answer": "Gap loan principal: 0.00 under these assumptions.",
+        "answer": "Gap loan principal is $0.00. The preset gap-loan fee is an ignored input in this test, not an actual closing charge.",
         "expected": {
           "label": "Gap loan principal",
           "value": 0.0,
@@ -237,12 +237,12 @@
           "new_fees": 0,
           "horizon_months": 24
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 0; remaining_months: 12; assumption_fees: 0; new_rate: 0; new_months: 24; new_fees: 0; horizon_months: 24",
+        "inputs": "Home price: $450,000 (USD); assumed balance: $300,000. Pay the $150,000 price gap in cash. Compare the assumed loan at 0% for its remaining 12 months with a $300,000 new loan at 0% for 24 months. Both have $0 in fees; compare them after 24 months.",
         "steps": [
-          "Both zero-rate loans finish by month 24.",
-          "Different payment timing does not create financing profit: interest and fees are zero on both paths."
+          "At 0%, the assumed loan requires $300,000 / 12 = $25,000 per month for 12 months; the new loan requires $300,000 / 24 = $12,500 per month for 24 months.",
+          "Both loans are fully repaid by month 24. Each path has $0 in interest and fees, despite different payment timing; the model does not assign an opportunity cost to the cash."
         ],
-        "answer": "New-loan cost minus assumption cost through horizon: 0.00 under these assumptions.",
+        "answer": "The new-loan cost minus assumption cost is $0.00 after 24 months. Both loans have no modeled interest or fees; different initial monthly payments do not create a financing profit.",
         "expected": {
           "label": "New-loan cost minus assumption cost through horizon",
           "value": 0.0,
@@ -267,12 +267,12 @@
           "gap_months": 120,
           "gap_fees": 2000
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 12; remaining_months: 240; assumption_fees: 9000; new_rate: 2; new_months: 360; new_fees: 0; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000",
+        "inputs": "All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at a fixed 12% annual interest rate with 240 months remaining and a $9,000 fee. Borrow the $100,000 gap at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 2% for 360 months and $0 fees over 60 months.",
         "steps": [
-          "The assumed first loan has the higher note rate and fees in this hypothetical case.",
-          "The signed cost difference is negative, so the model does not present assumption as universally cheaper."
+          "The assumed-loan and gap-loan scenario has $221,457.95 in interest plus fees through month 60. The new-loan scenario has $37,526.12. These are hypothetical fixed-rate comparisons, not loan quotes.",
+          "New-loan cost minus assumption cost = $37,526.12 \u2212 $221,457.95 = -$183,931.83, rounded for display. The negative sign means the new-loan scenario costs less."
         ],
-        "answer": "New-loan cost minus assumption cost through horizon: -183,931.83 under these assumptions.",
+        "answer": "The signed cost difference is -$183,931.83 over 60 months: the new-loan scenario has $183,931.83 less modeled interest and fees than the assumption scenario.",
         "expected": {
           "label": "New-loan cost minus assumption cost through horizon",
           "value": -183931.82621330972,
@@ -293,12 +293,12 @@
           "new_fees": 6000,
           "horizon_months": 1
         },
-        "inputs": "price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 1",
+        "inputs": "Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months remaining, and pay the $150,000 price gap in cash plus $3,000 in fees. Compare with a $300,000 new mortgage at 6.5% for 360 months and $6,000 in fees. Set the comparison horizon to just 1 month.",
         "steps": [
-          "After one monthly payment, most principal remains outstanding.",
-          "The comparison includes that remaining payoff rather than counting a lower payment as a reduction of debt."
+          "The first assumed-loan principal-and-interest payment is $1,663.79. After that payment, $299,086.21 of principal remains; the lower payment has not erased the debt.",
+          "After the same first payment date, the new mortgage still owes $299,728.80. Include each remaining payoff balance when comparing acquisition cash through the horizon."
         ],
-        "answer": "Assumption total debt remaining at horizon: 299,086.21 under these assumptions.",
+        "answer": "Assumption debt remaining after 1 monthly payment is $299,086.21 (USD). This is outstanding principal, not a payment or an interest saving.",
         "expected": {
           "label": "Assumption total debt remaining at horizon",
           "value": 299086.20720643824,
diff --git a/src/lib/roa-assumption-glossary.json b/src/lib/roa-assumption-glossary.json
index 2bae94e..8378ebc 100644
--- a/src/lib/roa-assumption-glossary.json
+++ b/src/lib/roa-assumption-glossary.json
@@ -80,13 +80,13 @@
     "formulaNote": "One hypothetical USD purchase with an assumed fixed-rate amortizing loan and optional fixed-rate gap financing; compare with one new loan at the same cash contribution and monthly horizon. Fees paid separately. No underwater transaction, escrow/insurance, FHA/VA fee table, eligibility, APR, entitlement/release decision, appreciation or cash opportunity return.",
     "example": {
       "title": "Compare the same 150,000 cash contribution",
-      "intro": "price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60",
+      "intro": "A buyer considers taking over a $300,000 mortgage on a $450,000 home (USD). The loan has a fixed 3% annual interest rate and 240 months left. The buyer pays the $150,000 price gap in cash plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months.",
       "steps": [
-        "450,000 price \u2212 300,000 assumed balance = 150,000 cash toward price.",
-        "Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees."
+        "The price gap is $450,000 \u2212 $300,000 = $150,000. This cash goes toward the home price; it is separate from the $3,000 assumption fee.",
+        "Modeled cash at closing includes only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for a new mortgage. These figures do not estimate every closing cost."
       ],
-      "answer": "Purchase price minus assumed balance: 150,000.00 under these assumptions.",
-      "assumptions": "One hypothetical USD purchase with an assumed fixed-rate amortizing loan and optional fixed-rate gap financing; compare with one new loan at the same cash contribution and monthly horizon. Fees paid separately. No underwater transaction, escrow/insurance, FHA/VA fee table, eligibility, APR, entitlement/release decision, appreciation or cash opportunity return.",
+      "answer": "The purchase-price gap is $150,000.00 before fees. Add only the entered $3,000 assumption fee for modeled cash at closing of $153,000.00; this excludes other closing costs and does not determine loan approval.",
+      "assumptions": "The entire price gap is paid in cash; there is no second loan. Both mortgages have fixed annual interest rates and monthly payments, and both are compared over 60 months. Fees are paid separately at closing. Property taxes, homeowners and mortgage insurance, escrow, and eligibility or approval decisions are excluded.",
       "calculator": {
         "id": "assumable-mortgage",
         "mode": "cash-gap",
```

最终 `git status --short`：

```text
 M src/lib/expansion-four-content.json
 M src/lib/priority-two-content.json
 M src/lib/ratio-property-three-content.json
 M src/lib/repayment-expanded-examples.json
 M src/lib/roa-assumption-content.json
 M src/lib/roa-assumption-glossary.json
?? SECOND_BATCH_CONTENT_IMPLEMENTATION_REPORT.md
?? SECOND_BATCH_CONTENT_PLAN.md
?? SEO_AUDIT_REPORT.md
```

## 9. 尚未解决的事项与停止状态

- 本批没有发现未解决的源数据不一致、计算结果变化、测试失败或目标页面排版问题。
- 本报告核验的是隔离生产导出和本机 Chromium，不是生产部署后的全浏览器 / 真机兼容性证明，也不是 CrUX 实际用户性能或 Core Web Vitals 认证。
- 广告检查覆盖既有静态加载器、publisher 及广告排除规则；没有重新评估真实投放下的动态广告体验或 AdSense 审核结果。
- 没有修改第三批内容、其他 SEO 项目或非目标页面；没有新增专业审核背书。
- **本次停止等待本报告审核，不暂存、提交、推送、合并或部署。**

## 附录 A：70 个精确叶路径及实际前后字符串

这是实际替换清单；JSON 索引为 0 起始。带“用户额外修正”的条目仅在已批准路径内进一步限定交割范围或解释施工总成本，不增加字段。

### A1 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][0]["inputs"]`。 与计划建议稿完全一致。

修改前：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-16, 50000; apr: 12; day_basis: 365; fees: 1000

修改后：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and another $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.

### A2 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][0]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> 50,000 is outstanding for November 1–15: 15 days.

修改后：

> The first $50,000 draw accrues interest for November 1-15: 15 days. The unused commitment does not accrue interest.

### A3 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][0]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> 100,000 is outstanding for November 16–30: 15 days.

修改后：

> After the second draw, $100,000 is outstanding for November 16-30: 15 days, including the draw date.

### A4 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][0]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Interest = (50,000 × 15 + 100,000 × 15) × 0.12 / 365 = 739.72602740.

修改后：

> Interest = ($50,000 × 15 + $100,000 × 15) × 12% / 365 = $739.73, rounded for display. The separately paid $1,000 fee is not added to principal.

### A5 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][0]["answer"]`。 与计划建议稿完全一致。

修改前：

> Total construction interest: 739.73 under these assumptions.

修改后：

> Total construction interest is $739.73 (USD). Including the separately paid $1,000 fee, the modeled cost is $1,739.73; $100,000 in drawn principal remains outstanding.

### A6 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][1]["inputs"]`。 与计划建议稿完全一致。

修改前：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-16, 50000; apr: 12; day_basis: 360; fees: 1000

修改后：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and $50,000 on November 16. Use a constant 12% annual interest rate, actual calendar days divided by 360, and $1,000 in fees paid separately.

### A7 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][1]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> Use the same draw timeline and divide actual days by 360 instead of 365.

修改后：

> Use $50,000 for the first 15 days and $100,000 for the next 15 days. Actual/360 means counting the actual calendar days and using 360 as the annual rate divisor.

### A8 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][1]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> Interest = 2,250,000 × 0.12 / 360 = 750. Add separately paid fees of 1,000 for cost of 1,750.

修改后：

> Interest = ($50,000 × 15 + $100,000 × 15) × 12% / 360 = $750. Add the separately paid $1,000 fee for a total of $1,750.

### A9 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][1]["answer"]`。 与计划建议稿完全一致。

修改前：

> Interest plus entered fees: 1,750.00 under these assumptions.

修改后：

> Interest plus entered fees totals $1,750.00 (USD): $750 in interest and $1,000 in fees. The fees do not increase the $100,000 ending principal.

### A10 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][2]["inputs"]`。 与计划建议稿完全一致。

修改前：

> commitment: 200000; opening: 0; start: 2026-11-01; end: 2026-11-30; draws: 2026-11-01, 50000
2026-11-30, 50000; apr: 12; day_basis: 365; fees: 1000

修改后：

> Loan commitment limit: $200,000 (USD); opening principal: $0. Model November 1-30, 2026, including both dates. Draw $50,000 on November 1 and delay the second $50,000 draw until November 30. Use a constant 12% annual interest rate, actual calendar days divided by 365, and $1,000 in fees paid separately.

### A11 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][2]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> 50,000 lasts 29 days, then 100,000 lasts one day.

修改后：

> The first $50,000 is outstanding for November 1-29: 29 days. Both draws total $100,000 on November 30, which counts as one interest day.

### A12 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][2]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> Interest = (50,000 × 29 + 100,000) × 0.12 / 365 = 509.58904110.

修改后：

> Interest = ($50,000 × 29 + $100,000 × 1) × 12% / 365 = $509.59, rounded for display. Add $1,000 in separately paid fees for a modeled cost of $1,509.59.

### A13 · `src/lib/expansion-four-content.json`

路径：`$["construction-loan"]["examples"][2]["answer"]`。 **用户额外修正。**

修改前：

> Total construction interest: 509.59 under these assumptions.

修改后：

> Total construction interest is $509.59 (USD). Add $1,000 in separately paid fees for a modeled interest-plus-fee cost of $1,509.59. The $100,000 in drawn principal remains outstanding.

### A14 · `src/lib/priority-two-content.json`

路径：`$["credit-card-minimum-payment"]["examples"][0]["inputs"]`。 与计划建议稿完全一致。

修改前：

> $5,000 balance, 24% APR, 2% opening-balance minimum plus interest and a $25 floor.

修改后：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. Each month, the minimum is 2% of the opening balance plus that month's interest, with a $25 payment floor. Pay no extra above the recalculated minimum.

### A15 · `src/lib/priority-two-content.json`

路径：`$["credit-card-minimum-payment"]["examples"][1]["inputs"]`。 与计划建议稿完全一致。

修改前：

> $10 balance at 24% APR, $25 minimum floor and $50 extra.

修改后：

> Credit card balance: $10 (USD); annual percentage rate (APR): 24%. Use a 2% opening-balance minimum plus monthly interest, a $25 payment floor, and $50 extra above the minimum. The payment cannot exceed the balance plus interest owed.

### A16 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][0]["inputs"]`。 与计划建议稿完全一致。

修改前：

> debt basis: Total liabilities; debt: 240000; equity: 160000

修改后：

> At the same balance-sheet date, a company reports $240,000 in total liabilities and $160,000 in book shareholders' equity (assets minus liabilities). Use USD and the same company scope for both amounts. Select total liabilities, not just interest-bearing borrowing.

### A17 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][0]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> Use $240,000 total liabilities and $160,000 matching book equity.

修改后：

> Use $240,000 in total liabilities and $160,000 in matching book equity.

### A18 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][0]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> D/E = 240,000 / 160,000.

修改后：

> Debt-to-equity = $240,000 / $160,000 = 1.5000: $1.50 of liabilities for each $1 of book equity.

### A19 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][0]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Selected liabilities / (liabilities + equity) = 240,000 / 400,000.

修改后：

> Selected liabilities / (liabilities + book equity) = $240,000 / $400,000 = 60%. This percentage has a different denominator from D/E.

### A20 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][0]["answer"]`。 与计划建议稿完全一致。

修改前：

> D/E is 1.5000 and the selected numerator/capital share is 60%.

修改后：

> D/E is 1.5000. Total liabilities are 60% of total liabilities plus book equity; neither figure alone establishes a safe borrowing level.

### A21 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][1]["inputs"]`。 与计划建议稿完全一致。

修改前：

> debt basis: Interest-bearing debt; debt: 160000; equity: 160000

修改后：

> For the same company, select $160,000 in interest-bearing debt, meaning borrowing that carries interest, and $160,000 in book shareholders' equity. All amounts are USD at the same date and company scope. This numerator excludes other liabilities.

### A22 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][1]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> For the same company and $160,000 equity, select $160,000 interest-bearing debt rather than $240,000 total liabilities.

修改后：

> Select $160,000 in interest-bearing debt rather than the $240,000 total liabilities used in the first example; book equity stays $160,000.

### A23 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][1]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> D/E becomes 160,000 / 160,000 = 1.

修改后：

> D/E = $160,000 / $160,000 = 1.0000.

### A24 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][1]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> The selected capital denominator is 160,000 + 160,000, excluding $80,000 other liabilities.

修改后：

> Selected debt / (selected debt + book equity) = $160,000 / $320,000 = 50%, excluding the illustrative $80,000 of other liabilities.

### A25 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][1]["answer"]`。 与计划建议稿完全一致。

修改前：

> Borrowing-based D/E is 1.0000 and selected debt/capital is 50%; debt/total assets would instead be 40% if assets are $400,000.

修改后：

> Borrowing-based D/E is 1.0000, and selected debt/capital is 50%. If total assets are $400,000, debt/assets would be 40%; that is a separate calculation, not the selected 50% measure.

### A26 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][2]["inputs"]`。 与计划建议稿完全一致。

修改前：

> debt basis: Total liabilities; debt: 240000; equity: 160000; repayment: 40000; equity injection: 40000

修改后：

> Start with $240,000 in total liabilities and $160,000 in book shareholders' equity (USD). Repay $40,000 from existing company cash. Separately raise $40,000 in new equity capital and retain it as company cash. Use matching company scope and balance-sheet amounts.

### A27 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][2]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> Repay $40,000 from existing company cash: liabilities fall to $200,000 and equity stays $160,000.

修改后：

> Repaying $40,000 from existing cash reduces liabilities to $200,000; book equity stays $160,000.

### A28 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][2]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> Separately raise $40,000 new equity retained as cash: equity becomes $200,000.

修改后：

> The separate $40,000 equity injection increases book equity to $200,000 and is retained as cash; it is not counted as the source of the first repayment.

### A29 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][2]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Apply both independent entries: D/E = 200,000 / 200,000.

修改后：

> Applying both independent changes gives D/E = $200,000 / $200,000 = 1.0000. Cash availability, fees and taxes are not tested by this worksheet.

### A30 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][2]["answer"]`。 与计划建议稿完全一致。

修改前：

> D/E moves from 1.5000 to 1.0000; repayment alone gives 1.2500 and new equity alone gives 1.2000.

修改后：

> D/E changes from 1.5000 to 1.0000 with both entries. Repayment alone gives 1.2500; new equity alone gives 1.2000. These are ratios, not percentages.

### A31 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][3]["inputs"]`。 与计划建议稿完全一致。

修改前：

> debt basis: Total liabilities; debt: 100000; equity: -20000; repayment: 0; equity injection: 70000

修改后：

> A company has $100,000 in total liabilities and -$20,000 in book shareholders' equity (USD). Enter $0 repayment and $70,000 in new equity capital retained as company cash. Keep the same company scope; a negative equity balance represents a book deficit.

### A32 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][3]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> The initial $−20,000 book equity does not receive a meaningful D/E score.

修改后：

> With -$20,000 in book equity, the starting D/E is flagged as not meaningful and cannot be used as a positive-equity leverage comparison.

### A33 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][3]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> A $70,000 new equity injection retained in the company increases equity to $50,000.

修改后：

> The $70,000 equity injection changes book equity to -$20,000 + $70,000 = $50,000. No liabilities are repaid.

### A34 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][3]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Debt remains $100,000, giving an after-change ratio of 2.

修改后：

> Liabilities remain $100,000, so after-change D/E = $100,000 / $50,000 = 2.0000.

### A35 · `src/lib/ratio-property-three-content.json`

路径：`$["debt-to-equity-ratio"]["examples"][3]["answer"]`。 与计划建议稿完全一致。

修改前：

> The before-change ratio stays flagged. After-change D/E is 2.0000 once equity becomes positive.

修改后：

> The before-change ratio remains flagged. After-change D/E is 2.0000 once book equity is positive; restoring a positive denominator does not by itself establish financial health.

### A36 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][0]["inputs"]`。 与计划建议稿完全一致。

修改前：

> principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 50

修改后：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $50 above each changing minimum.

### A37 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][0]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> The first modeled payment is $250.00; the model then follows each monthly interest and principal amount.

修改后：

> The first month has $100.00 in interest and a $200.00 minimum. Adding $50 makes the first payment $250.00; the second modeled payment falls to $244.00.

### A38 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][0]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Interest differs from the stated baseline by $2,351.13. Final payments are capped at the amount owed.

修改后：

> Compared with minimum-only payments under the same rule, interest is $2,351.13 lower. The $50 extra stays fixed; the total payment changes and is capped at the amount owed.

### A39 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][1]["inputs"]`。 与计划建议稿完全一致。

修改前：

> principal: 5000; rate: 24; minimum: 2; floor: 25; interest_extra: Yes; extra: 100

修改后：

> Credit card balance: $5,000 (USD); annual percentage rate (APR): 24%. The minimum is recalculated each month as 2% of the opening balance plus monthly interest, with a $25 floor. Add $100 above each changing minimum.

### A40 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][1]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> The first modeled payment is $300.00; the model then follows each monthly interest and principal amount.

修改后：

> The first month has $100.00 in interest and a $200.00 minimum. Adding $100 makes the first payment $300.00; the second modeled payment falls to $292.00.

### A41 · `src/lib/repayment-expanded-examples.json`

路径：`$["credit-card-minimum-payment"][1]["steps"][2]`。 与计划建议稿完全一致。

修改前：

> Interest differs from the stated baseline by $3,057.81. Final payments are capped at the amount owed.

修改后：

> Compared with minimum-only payments under the same rule, interest is $3,057.81 lower. The $100 extra stays fixed; the total payment changes and is capped at the amount owed.

### A42 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][0]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60

修改后：

> Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months (20 years) remaining. Pay the $150,000 price gap in cash, plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months (30 years), with $6,000 in fees, over the same 60 months (5 years).

### A43 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][0]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> 450,000 price − 300,000 assumed balance = 150,000 cash toward price.

修改后：

> Cash toward the purchase price = $450,000 price − $300,000 assumed balance = $150,000. This is separate from closing fees.

### A44 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][0]["steps"][1]`。 **用户额外修正。**

修改前：

> Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees.

修改后：

> Modeled cash at closing covers only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for the new mortgage. Actual closing costs may include other items.

### A45 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][0]["answer"]`。 **用户额外修正。**

修改前：

> Purchase price minus assumed balance: 150,000.00 under these assumptions.

修改后：

> The price gap requires $150,000.00 toward the purchase. Adding only the entered $3,000 assumption fee gives $153,000.00 in modeled cash at closing; this is not a complete closing-cost estimate.

### A46 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][1]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000

修改后：

> All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at 3% with 240 months remaining and a $3,000 closing fee. Finance the remaining $100,000 at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months. All rates are fixed annual interest rates.

### A47 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][1]["steps"][0]`。 **用户额外修正。**

修改前：

> 450,000 − 300,000 − 50,000 buyer cash = 100,000 second loan.

修改后：

> Gap loan = $450,000 price − $300,000 assumed balance − $50,000 buyer cash = $100,000. Modeled assumption cash at closing is the $50,000 purchase contribution plus entered fees of $3,000 and $2,000, totaling $55,000; unentered closing costs are excluded.

### A48 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][1]["steps"][1]`。 **用户额外修正。**

修改前：

> The alternative new mortgage is 400,000, matching total initial borrowing.

修改后：

> The new mortgage is $450,000 − $50,000 = $400,000, matching total initial debt. Its modeled cash at closing is $50,000 plus the entered $6,000 fee, or $56,000. These figures exclude unentered closing costs. Compare both paths over 60 months; gap financing is only an assumed scenario.

### A49 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][1]["answer"]`。 与计划建议稿完全一致。

修改前：

> Gap loan principal: 100,000.00 under these assumptions.

修改后：

> Gap loan principal is $100,000.00 (USD), in addition to the $300,000 assumed loan. The model does not determine whether a lender will allow that second loan.

### A50 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][2]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60; buyer_cash: 150000; gap_rate: 9; gap_months: 120; gap_fees: 99999

修改后：

> Home price: $450,000 (USD). Assume $300,000 at a fixed 3% annual interest rate for the remaining 240 months, with $3,000 in fees. Pay the entire $150,000 price gap in cash. Compare with a $300,000 new loan at 6.5% for 360 months, with $6,000 in fees, over 60 months. The preset second-loan settings are 9%, 120 months and a $99,999 fee; they do not apply because no second loan is needed.

### A51 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][2]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> Buyer cash covers the full 150,000 gap, leaving zero gap principal.

修改后：

> Buyer cash of $150,000 covers the whole price gap, so the second loan has $0 principal. The assumed loan still has a $300,000 balance.

### A52 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][2]["steps"][1]`。 **用户额外修正。**

修改前：

> No gap-loan payment, interest or fee is charged; the entered gap fee is ignored.

修改后：

> With no gap loan, its payment, interest and preset $99,999 fee are ignored. Modeled cash at closing is $150,000 toward the price plus the entered $3,000 assumption fee, or $153,000; other actual closing costs are not included.

### A53 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][2]["answer"]`。 与计划建议稿完全一致。

修改前：

> Gap loan principal: 0.00 under these assumptions.

修改后：

> Gap loan principal is $0.00. The preset gap-loan fee is an ignored input in this test, not an actual closing charge.

### A54 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][3]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 0; remaining_months: 12; assumption_fees: 0; new_rate: 0; new_months: 24; new_fees: 0; horizon_months: 24

修改后：

> Home price: $450,000 (USD); assumed balance: $300,000. Pay the $150,000 price gap in cash. Compare the assumed loan at 0% for its remaining 12 months with a $300,000 new loan at 0% for 24 months. Both have $0 in fees; compare them after 24 months.

### A55 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][3]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> Both zero-rate loans finish by month 24.

修改后：

> At 0%, the assumed loan requires $300,000 / 12 = $25,000 per month for 12 months; the new loan requires $300,000 / 24 = $12,500 per month for 24 months.

### A56 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][3]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> Different payment timing does not create financing profit: interest and fees are zero on both paths.

修改后：

> Both loans are fully repaid by month 24. Each path has $0 in interest and fees, despite different payment timing; the model does not assign an opportunity cost to the cash.

### A57 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][3]["answer"]`。 与计划建议稿完全一致。

修改前：

> New-loan cost minus assumption cost through horizon: 0.00 under these assumptions.

修改后：

> The new-loan cost minus assumption cost is $0.00 after 24 months. Both loans have no modeled interest or fees; different initial monthly payments do not create a financing profit.

### A58 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][4]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 12; remaining_months: 240; assumption_fees: 9000; new_rate: 2; new_months: 360; new_fees: 0; horizon_months: 60; buyer_cash: 50000; gap_rate: 9; gap_months: 120; gap_fees: 2000

修改后：

> All amounts are USD. Buy for $450,000 using $50,000 in cash toward the price. Assume $300,000 at a fixed 12% annual interest rate with 240 months remaining and a $9,000 fee. Borrow the $100,000 gap at 9% for 120 months with a $2,000 fee. Compare with a $400,000 new mortgage at 2% for 360 months and $0 fees over 60 months.

### A59 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][4]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> The assumed first loan has the higher note rate and fees in this hypothetical case.

修改后：

> The assumed-loan and gap-loan scenario has $221,457.95 in interest plus fees through month 60. The new-loan scenario has $37,526.12. These are hypothetical fixed-rate comparisons, not loan quotes.

### A60 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][4]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> The signed cost difference is negative, so the model does not present assumption as universally cheaper.

修改后：

> New-loan cost minus assumption cost = $37,526.12 − $221,457.95 = -$183,931.83, rounded for display. The negative sign means the new-loan scenario costs less.

### A61 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][4]["answer"]`。 与计划建议稿完全一致。

修改前：

> New-loan cost minus assumption cost through horizon: -183,931.83 under these assumptions.

修改后：

> The signed cost difference is -$183,931.83 over 60 months: the new-loan scenario has $183,931.83 less modeled interest and fees than the assumption scenario.

### A62 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][5]["inputs"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 1

修改后：

> Home price: $450,000 (USD). Assume a $300,000 loan at a fixed 3% annual interest rate with 240 months remaining, and pay the $150,000 price gap in cash plus $3,000 in fees. Compare with a $300,000 new mortgage at 6.5% for 360 months and $6,000 in fees. Set the comparison horizon to just 1 month.

### A63 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][5]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> After one monthly payment, most principal remains outstanding.

修改后：

> The first assumed-loan principal-and-interest payment is $1,663.79. After that payment, $299,086.21 of principal remains; the lower payment has not erased the debt.

### A64 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][5]["steps"][1]`。 与计划建议稿完全一致。

修改前：

> The comparison includes that remaining payoff rather than counting a lower payment as a reduction of debt.

修改后：

> After the same first payment date, the new mortgage still owes $299,728.80. Include each remaining payoff balance when comparing acquisition cash through the horizon.

### A65 · `src/lib/roa-assumption-content.json`

路径：`$["assumable-mortgage"]["examples"][5]["answer"]`。 与计划建议稿完全一致。

修改前：

> Assumption total debt remaining at horizon: 299,086.21 under these assumptions.

修改后：

> Assumption debt remaining after 1 monthly payment is $299,086.21 (USD). This is outstanding principal, not a payment or an interest saving.

### A66 · `src/lib/roa-assumption-glossary.json`

路径：`$[1]["example"]["intro"]`。 与计划建议稿完全一致。

修改前：

> price: 450000; assumed_balance: 300000; assumed_rate: 3; remaining_months: 240; assumption_fees: 3000; new_rate: 6.5; new_months: 360; new_fees: 6000; horizon_months: 60

修改后：

> A buyer considers taking over a $300,000 mortgage on a $450,000 home (USD). The loan has a fixed 3% annual interest rate and 240 months left. The buyer pays the $150,000 price gap in cash plus $3,000 in assumption fees. Compare with a $300,000 new mortgage at 6.5% for 360 months, with $6,000 in fees, over 60 months.

### A67 · `src/lib/roa-assumption-glossary.json`

路径：`$[1]["example"]["steps"][0]`。 与计划建议稿完全一致。

修改前：

> 450,000 price − 300,000 assumed balance = 150,000 cash toward price.

修改后：

> The price gap is $450,000 − $300,000 = $150,000. This cash goes toward the home price; it is separate from the $3,000 assumption fee.

### A68 · `src/lib/roa-assumption-glossary.json`

路径：`$[1]["example"]["steps"][1]`。 **用户额外修正。**

修改前：

> Add 3,000 assumption fees for 153,000 cash at closing. The alternative uses the same down payment, plus its own fees.

修改后：

> Modeled cash at closing includes only the purchase contribution plus entered fees: $150,000 + $3,000 = $153,000 for assumption, or $150,000 + $6,000 = $156,000 for a new mortgage. These figures do not estimate every closing cost.

### A69 · `src/lib/roa-assumption-glossary.json`

路径：`$[1]["example"]["answer"]`。 **用户额外修正。**

修改前：

> Purchase price minus assumed balance: 150,000.00 under these assumptions.

修改后：

> The purchase-price gap is $150,000.00 before fees. Add only the entered $3,000 assumption fee for modeled cash at closing of $153,000.00; this excludes other closing costs and does not determine loan approval.

### A70 · `src/lib/roa-assumption-glossary.json`

路径：`$[1]["example"]["assumptions"]`。 与计划建议稿完全一致。

修改前：

> One hypothetical USD purchase with an assumed fixed-rate amortizing loan and optional fixed-rate gap financing; compare with one new loan at the same cash contribution and monthly horizon. Fees paid separately. No underwater transaction, escrow/insurance, FHA/VA fee table, eligibility, APR, entitlement/release decision, appreciation or cash opportunity return.

修改后：

> The entire price gap is paid in cash; there is no second loan. Both mortgages have fixed annual interest rates and monthly payments, and both are compared over 60 months. Fees are paid separately at closing. Property taxes, homeowners and mortgage insurance, escrow, and eligibility or approval decisions are excluded.

## 附录 B：可复核证据位置

全部基线、数值对照、只读验证脚本、隔离构建、日志和截图保存在：

`/workspace/work/second-batch-content-implementation-20261201`

关键文件：`initial-state.json`、`before-snapshot.json`、`after-snapshot.json`、`approved-plan-edits.json`、`applied-string-edits.json`、`data-verification.json`、`token-scope-verification.json`、`export-verification.json`、`browser-qa.json`、`final-git-verification.json`、`source.diff`。核验脚本放在仓库外，未作为网站代码新增。
