# CalculatorFree.io 第三批 SEO + GEO 示例内容优化实施报告

- 完成日期：2026-12-01，北京时间。
- 分支：`seo-optimization-v2`。
- 基线及完成时 HEAD：`ce03f1dd49216654dfadc59c8461c2ddf6015ffa`。
- 依据：已审核 `THIRD_BATCH_CONTENT_PLAN.md`，SHA-256 `10be67c3ffaf8e8aa32cb04a1be24bdc9b5a4de19958fd119f60d0952ac5ea3e`；使用原证据目录 `/workspace/work/third-batch-content-plan-20261201`。
- 本次证据及隔离副本：`/workspace/work/third-batch-content-implementation-20261201`。原计划、原证据全部保持原字节。
- **已完成本批内容修改和验证，未暂存、提交、推送、合并或部署；停止等待审核。**

## 1. 实际范围与结论

按计划第 2.1 节 **29 个精确 JSON 路径**，仅替换四个 JSON 文件里的 **29 个既有展示字符串**。覆盖六页现有 29 例，其中 **22 例优化、7 例整例保留**。最终文案与审核通过的 Proposed Copy 逐字一致，没有临时扩写、补字段或额外文案修正。

| 页面 | URL | 全部示例 | 优化案例 | 整例保留 | 修改字符串 |
| --- | --- | --- | --- | --- | --- |
| FIRE Calculator | https://www.calculatorfree.io/fire-calculator | 3 | 3 | 0 | 3 |
| Coast FIRE Calculator | https://www.calculatorfree.io/coast-fire-calculator | 4 | 4 | 0 | 4 |
| Roth IRA Calculator | https://www.calculatorfree.io/roth-ira-calculator | 3 | 3 | 0 | 7 |
| Investment Calculator | https://www.calculatorfree.io/investment-calculator | 6 | 6 | 0 | 7 |
| Savings Calculator | https://www.calculatorfree.io/savings-calculator | 8 | 4 | 4 | 4 |
| Investment Fee Calculator | https://www.calculatorfree.io/investment-fee-calculator | 5 | 2 | 3 | 4 |

严格深度比较确认：29 个完整 typed Result、416 行主明细、21 行 annualRows、8 个 additionalTables，以及所有指标、图表、说明、displayValue、原始预设和恢复输入完全不变。全部 181 个模型字段、默认值及公式定义不变；前两批八页内容与 Guides CLS 修复保留。比较使用原始数字和类型，未用 expected 容差或两位小数相同来放宽结果变化。

3,996 项测试、typecheck、前后生产构建、SEO 与 AdSense 导出检查均通过。24 个视口场景、24 次折叠区键盘检查和 29 个真实示例链接操作均通过。505 个正式页面的导出比较中，仅六个目标页正文变化，其余 499 页正文相同；所有页面元信息、Schema、链接及 URL 不变。

视觉复核另记录一个既有 UI 限制：320px 的特定滚动位置，悬浮“返回顶部”按钮可能覆盖少量正文。修改前后均复现，本次依用户保护范围未修改 UI/CSS，详见第 10 节。自动视口检查通过指无水平溢出、行为及保护项一致，不表示已修复这个既有覆盖问题。

## 2. 四个 JSON 的精确修改范围与29字符串清单

| 文件 | 实际字符串数 | 实际 diff | 其余字节 |
| --- | --- | --- | --- |
| src/lib/coast-fire-content.json | 4 | 4 insertions / 4 deletions | 全部一致 |
| src/lib/extended-guides.json | 13 | 13 insertions / 13 deletions | 全部一致 |
| src/lib/researched-calculator-content.json | 9 | 9 insertions / 9 deletions | 全部一致 |
| src/lib/strategy-tools-content.json | 3 | 3 insertions / 3 deletions | 全部一致 |

实施脚本按真实对象/数组路径定位 JSON 字符串 token 的起止位置，先验证全部旧值，再倒序替换这些引号字符串。没有对全文件使用 JSON stringify/dumps 重写。已用“原文件 + 29 个精确 token 替换”重建结果，并与工作区、隔离 after 副本逐字节对照；四文件非目标 token 外的编码、缩进、顺序和数据字节均一致。

| 编号 | 页面 / 原案例号 | 文件 | 实际叶路径 |
| --- | --- | --- | --- |
| 1 | coast-fire #1 | src/lib/coast-fire-content.json | $["coast-fire"]["examples"][0]["inputs"] |
| 2 | coast-fire #2 | src/lib/coast-fire-content.json | $["coast-fire"]["examples"][1]["inputs"] |
| 3 | coast-fire #3 | src/lib/coast-fire-content.json | $["coast-fire"]["examples"][2]["inputs"] |
| 4 | coast-fire #4 | src/lib/coast-fire-content.json | $["coast-fire"]["examples"][3]["inputs"] |
| 5 | roth-ira #1 | src/lib/extended-guides.json | $["roth-ira"]["examples"][0]["inputs"] |
| 6 | roth-ira #1 | src/lib/extended-guides.json | $["roth-ira"]["examples"][0]["steps"][0] |
| 7 | roth-ira #1 | src/lib/extended-guides.json | $["roth-ira"]["examples"][0]["answer"] |
| 8 | investment #1 | src/lib/extended-guides.json | $["investment"]["examples"][0]["inputs"] |
| 9 | investment #1 | src/lib/extended-guides.json | $["investment"]["examples"][0]["answer"] |
| 10 | savings #1 | src/lib/extended-guides.json | $["savings"]["examples"][0]["inputs"] |
| 11 | savings #4 | src/lib/extended-guides.json | $["savings"]["examples"][3]["inputs"] |
| 12 | savings #5 | src/lib/extended-guides.json | $["savings"]["examples"][4]["inputs"] |
| 13 | savings #6 | src/lib/extended-guides.json | $["savings"]["examples"][5]["inputs"] |
| 14 | investment-fee #1 | src/lib/extended-guides.json | $["investment-fee"]["examples"][0]["inputs"] |
| 15 | investment-fee #1 | src/lib/extended-guides.json | $["investment-fee"]["examples"][0]["answer"] |
| 16 | investment-fee #2 | src/lib/extended-guides.json | $["investment-fee"]["examples"][1]["inputs"] |
| 17 | investment-fee #2 | src/lib/extended-guides.json | $["investment-fee"]["examples"][1]["answer"] |
| 18 | roth-ira #2 | src/lib/researched-calculator-content.json | $["roth-ira"]["examples"][0]["inputs"] |
| 19 | roth-ira #2 | src/lib/researched-calculator-content.json | $["roth-ira"]["examples"][0]["answer"] |
| 20 | roth-ira #3 | src/lib/researched-calculator-content.json | $["roth-ira"]["examples"][1]["inputs"] |
| 21 | roth-ira #3 | src/lib/researched-calculator-content.json | $["roth-ira"]["examples"][1]["answer"] |
| 22 | investment #2 | src/lib/researched-calculator-content.json | $["investment"]["examples"][0]["inputs"] |
| 23 | investment #3 | src/lib/researched-calculator-content.json | $["investment"]["examples"][1]["inputs"] |
| 24 | investment #4 | src/lib/researched-calculator-content.json | $["investment"]["examples"][2]["inputs"] |
| 25 | investment #5 | src/lib/researched-calculator-content.json | $["investment"]["examples"][3]["inputs"] |
| 26 | investment #6 | src/lib/researched-calculator-content.json | $["investment"]["examples"][4]["inputs"] |
| 27 | fire #1 | src/lib/strategy-tools-content.json | $["fire"]["examples"][0]["inputs"] |
| 28 | fire #2 | src/lib/strategy-tools-content.json | $["fire"]["examples"][1]["inputs"] |
| 29 | fire #3 | src/lib/strategy-tools-content.json | $["fire"]["examples"][2]["inputs"] |

各字符串完整旧值/新值见第 3 节和附录 A，四文件完整实际 diff 见第 9 节。没有改变任何数值或类型、mode、values、expected、tolerance、示例标题、个数、顺序、步骤个数、预设、日期、sources、scope、问答、元信息或 Schema。

## 3. 六页全部29例的完整修改前后文案

案例按原 guide.examples 的数据顺序编号，保留源文件 JSON 索引。界面原有首例提升规则不变：Savings 显示原案例 4 在最前，Roth IRA 显示原案例 2 在最前；这不是本批重排。下面7个保留案例也给出完整前后文本以便审核。

### FIRE Calculator

URL：https://www.calculatorfree.io/fire-calculator；当前示例总数 3。

现有页面范围说明（未修改）：

> A single current age and projection age limit, with all money in today’s USD. Constant effective nominal return is adjusted for inflation using the exact real-growth relationship. Monthly investments maintain purchasing power and occur at month end. The path ends at the first full-target crossing or the age limit. No withdrawals after FIRE, random or historical returns, success probability, benefit eligibility, tax return, contribution cap or early-account-access rules are modeled. Four percent and the default return are illustrations, not assurances of safe retirement.

#### 原案例 1：Reach a $1 million full FIRE target with monthly investing

源文件：`src/lib/strategy-tools-content.json`；示例根键：`$["fire"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Reach a $1 million full FIRE target with monthly investing",
  "mode": "plan",
  "values": {
    "age": "35",
    "max_age": "80",
    "balance": "150000",
    "spending": "40000",
    "monthly": "2000",
    "return": "7",
    "inflation": "2.5",
    "withdrawal": "4"
  },
  "expected": {
    "label": "Portfolio at projection endpoint",
    "value": 1003515.1746189375,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 35; max_age: 80; balance: 150000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.

计算步骤：

1. Annual portfolio-funded spending $40,000 / 4% = $1,000,000 in today’s USD.
2. Exact real return = 1.07 / 1.025 − 1 = approximately 4.39024%. Start with $150,000 and add $2,000 at each month end.
3. The first whole-month crossing occurs after 221 months. Deposits and the savings projection stop there.

结果解释：

> The modeled target crossing is age 53 years, 5 months. Total new investments are $442,000 and the endpoint is $1,003,515.17 in today’s USD; this is not a withdrawal-sustainability result.

**修改后完整文案：**

输入 / 场景：

> At age 35, start with $150,000 invested and add $2,000 at each month end. All amounts are in today's USD; monthly investments keep the same purchasing power. Fund a $40,000 annual budget using a 4% withdrawal assumption. Assume a constant 7% nominal annual return after fees and 2.5% inflation. Search through age 80 or stop earlier at the full target; the age limit is not a promised retirement date.

计算步骤：

1. Annual portfolio-funded spending $40,000 / 4% = $1,000,000 in today’s USD.
2. Exact real return = 1.07 / 1.025 − 1 = approximately 4.39024%. Start with $150,000 and add $2,000 at each month end.
3. The first whole-month crossing occurs after 221 months. Deposits and the savings projection stop there.

结果解释：

> The modeled target crossing is age 53 years, 5 months. Total new investments are $442,000 and the endpoint is $1,003,515.17 in today’s USD; this is not a withdrawal-sustainability result.

完整 typed Result 前后同一 SHA-256：`d4fe1dc420fe9807b9b1d50dc0ca1a7cdfb8bb4be40445d0b66767cde7455668`。主明细 19 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/fire-calculator#calc=share_version=1&mode=plan&age=35&max_age=80&balance=150000&spending=40000&monthly=2000&return=7&inflation=2.5&withdrawal=4
```

#### 原案例 2：Reach a target with no real investment growth

源文件：`src/lib/strategy-tools-content.json`；示例根键：`$["fire"]["examples"][1]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Reach a target with no real investment growth",
  "mode": "plan",
  "values": {
    "age": "40",
    "max_age": "50",
    "balance": "180000",
    "spending": "12000",
    "monthly": "1000",
    "return": "5",
    "inflation": "5",
    "withdrawal": "4"
  },
  "expected": {
    "label": "FIRE portfolio target",
    "value": 300000,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 40; max_age: 50; balance: 180000; spending: 12000; monthly: 1000; return: 5; inflation: 5; withdrawal: 4.

计算步骤：

1. $12,000 annual budget / 4% = $300,000 target.
2. Equal 5% nominal return and 5% inflation give zero real growth.
3. Starting with $180,000, 120 deposits of $1,000 produce $300,000.

结果解释：

> The target is first reached at age 50, after 10 years.

**修改后完整文案：**

输入 / 场景：

> At age 40, start with $180,000 invested and add $1,000 at each month end in today's USD. Size the target from a $12,000 annual budget and a 4% withdrawal assumption. Use a constant 5% nominal annual return after fees and 5% inflation, so real growth is zero. Search through age 50; monthly investments keep the same purchasing power.

计算步骤：

1. $12,000 annual budget / 4% = $300,000 target.
2. Equal 5% nominal return and 5% inflation give zero real growth.
3. Starting with $180,000, 120 deposits of $1,000 produce $300,000.

结果解释：

> The target is first reached at age 50, after 10 years.

完整 typed Result 前后同一 SHA-256：`628f03ea54704830033bde9715fe55cb606f3722c37ca1a7534f8e2691bdcfef`。主明细 10 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/fire-calculator#calc=share_version=1&mode=plan&age=40&max_age=50&balance=180000&spending=12000&monthly=1000&return=5&inflation=5&withdrawal=4
```

#### 原案例 3：Recognize an already-met sizing target

源文件：`src/lib/strategy-tools-content.json`；示例根键：`$["fire"]["examples"][2]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Recognize an already-met sizing target",
  "mode": "plan",
  "values": {
    "age": "35",
    "max_age": "80",
    "balance": "1000000",
    "spending": "40000",
    "monthly": "2000",
    "return": "7",
    "inflation": "2.5",
    "withdrawal": "4"
  },
  "expected": {
    "label": "New investments through endpoint",
    "value": 0,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 35; max_age: 80; balance: 1000000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.

计算步骤：

1. A $40,000 budget and 4% assumption imply $1,000,000.
2. Entered current assets already equal $1,000,000.
3. The projection ends now, so no future monthly investments are counted.

结果解释：

> The sizing target is met now; actual retirement feasibility still requires a separate review.

**修改后完整文案：**

输入 / 场景：

> At age 35, enter $1,000,000 invested, a $40,000 annual budget and a 4% withdrawal assumption, all in today's USD. Use a constant 7% nominal annual return after fees and 2.5% inflation, with an age-80 search limit. The preset monthly investment is $2,000 in today's dollars, but no new deposits are counted when current assets already meet the full target.

计算步骤：

1. A $40,000 budget and 4% assumption imply $1,000,000.
2. Entered current assets already equal $1,000,000.
3. The projection ends now, so no future monthly investments are counted.

结果解释：

> The sizing target is met now; actual retirement feasibility still requires a separate review.

完整 typed Result 前后同一 SHA-256：`6c9ac96f07d2d9e8b02672bb7c68a1260a6b7628712f2bef8c61606690d78300`。主明细 1 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/fire-calculator#calc=share_version=1&mode=plan&age=35&max_age=80&balance=1000000&spending=40000&monthly=2000&return=7&inflation=2.5&withdrawal=4
```

### Coast FIRE Calculator

URL：https://www.calculatorfree.io/coast-fire-calculator；当前示例总数 4。

现有页面范围说明（未修改）：

> All monetary inputs, outputs and timeline amounts are in today’s USD. Annual return is an assumed effective nominal rate after the fees and tax drag you choose to allow for; inflation is removed using (1 + return) / (1 + inflation), not simple subtraction. Monthly investments are constant in purchasing power, implying nominal increases with inflation, and stop at the first modeled Coast crossing. Individual and couple plans use one shared horizon. Couple plans combine each partner’s assets and monthly investments once, using one annual household budget; different ages and retirement dates are not separately modeled. Ages are whole years, current age must precede target age and no projection extends past age 120. Annual budget and withdrawal rate must be positive. Market paths, sequence risk, pre-retirement living costs, account eligibility or access, tax brackets, pensions and Social Security benefits are outside the model. An entered withdrawal rate is a target-sizing assumption, not a demonstrated safe withdrawal policy.

#### 原案例 1：Invest until age 49, then model a contribution-free path to 65

源文件：`src/lib/coast-fire-content.json`；示例根键：`$["coast-fire"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Invest until age 49, then model a contribution-free path to 65",
  "mode": "coast",
  "values": {
    "age": "35",
    "retire": "65",
    "balance": "150000",
    "spending": "40000",
    "withdrawal": "4",
    "monthly": "1000",
    "return": "7",
    "inflation": "2.5"
  },
  "expected": {
    "label": "Retirement balance on modeled path",
    "value": 1001701.2273836234,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 35; retire: 65; balance: 150000; spending: 40000; withdrawal: 4; monthly: 1000; return: 7; inflation: 2.5. All monetary inputs are in today’s USD.

计算步骤：

1. A $40,000 annual portfolio-funded budget at a 4% withdrawal assumption gives a $1,000,000 target in today’s USD.
2. Real annual growth = 1.07 / 1.025 − 1 = approximately 4.39024%.
3. Today’s Coast threshold = 1,000,000 / (1.07 / 1.025)^30 = $275,551.41.
4. Starting with $150,000 and adding $1,000 in today’s dollars at each month end first meets the moving threshold after 168 months. Deposits then stop.

结果解释：

> The first modeled crossing is at age 49. Total new investments are $168,000; the projected retirement balance is $1,001,701.23 in today’s USD. This is a constant-return scenario, not permission to retire at 49.

**修改后完整文案：**

输入 / 场景：

> Plan from age 35 to a target retirement age of 65 with $150,000 invested, a $40,000 annual portfolio-funded budget and $1,000 invested at each month end until the Coast threshold is reached. All amounts use today's USD; monthly deposits keep the same purchasing power. Assume a constant 7% nominal annual return after fees, 2.5% inflation and a 4% withdrawal rate for target sizing. Living costs before retirement must be funded separately.

计算步骤：

1. A $40,000 annual portfolio-funded budget at a 4% withdrawal assumption gives a $1,000,000 target in today’s USD.
2. Real annual growth = 1.07 / 1.025 − 1 = approximately 4.39024%.
3. Today’s Coast threshold = 1,000,000 / (1.07 / 1.025)^30 = $275,551.41.
4. Starting with $150,000 and adding $1,000 in today’s dollars at each month end first meets the moving threshold after 168 months. Deposits then stop.

结果解释：

> The first modeled crossing is at age 49. Total new investments are $168,000; the projected retirement balance is $1,001,701.23 in today’s USD. This is a constant-return scenario, not permission to retire at 49.

完整 typed Result 前后同一 SHA-256：`def849f223083db37ea7a6b36197d345c1f964efcccd4d53985d1275d1fad2cd`。主明细 30 行；annualRows 0 行；additionalTables 2 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/coast-fire-calculator#calc=share_version=1&mode=coast&age=35&retire=65&balance=150000&spending=40000&withdrawal=4&monthly=1000&return=7&inflation=2.5
```

#### 原案例 2：Meet the modeled threshold now without new investments

源文件：`src/lib/coast-fire-content.json`；示例根键：`$["coast-fire"]["examples"][1]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Meet the modeled threshold now without new investments",
  "mode": "coast",
  "values": {
    "age": "40",
    "retire": "50",
    "balance": "400000",
    "spending": "40000",
    "withdrawal": "4",
    "monthly": "0",
    "return": "10",
    "inflation": "0"
  },
  "expected": {
    "label": "Coast FIRE number today",
    "value": 385543.2894295317,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 40; retire: 50; balance: 400000; spending: 40000; withdrawal: 4; monthly: 0; return: 10; inflation: 0. All monetary inputs are in today’s USD.

计算步骤：

1. Age 40 to 50 leaves 10 years. The $40,000 budget and 4% withdrawal assumption give a $1,000,000 target.
2. At an illustrative 10% nominal return and zero inflation, the current threshold is 1,000,000 / 1.10^10 = $385,543.29.
3. The entered $400,000 exceeds that threshold; no deposits are needed on the modeled path.

结果解释：

> The portfolio meets the modeled Coast threshold now and projects to $1,037,496.98 at 50. The 10% return is illustrative, not an expected or promised outcome.

**修改后完整文案：**

输入 / 场景：

> At age 40, plan for retirement at 50 with $400,000 invested, a $40,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Assume a constant 10% nominal annual return after fees, zero inflation and a 4% withdrawal rate for target sizing. The 10% return is an illustration, not a forecast or guarantee; living costs before age 50 are separate.

计算步骤：

1. Age 40 to 50 leaves 10 years. The $40,000 budget and 4% withdrawal assumption give a $1,000,000 target.
2. At an illustrative 10% nominal return and zero inflation, the current threshold is 1,000,000 / 1.10^10 = $385,543.29.
3. The entered $400,000 exceeds that threshold; no deposits are needed on the modeled path.

结果解释：

> The portfolio meets the modeled Coast threshold now and projects to $1,037,496.98 at 50. The 10% return is illustrative, not an expected or promised outcome.

完整 typed Result 前后同一 SHA-256：`d8b6c13f31a0ef616080bc8eca88dd651049dbac4fadcfdedc33d27cf1b3f4a7`。主明细 10 行；annualRows 0 行；additionalTables 2 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/coast-fire-calculator#calc=share_version=1&mode=coast&age=40&retire=50&balance=400000&spending=40000&withdrawal=4&monthly=0&return=10&inflation=0
```

#### 原案例 3：Recognize a plan that reaches the threshold only at retirement

源文件：`src/lib/coast-fire-content.json`；示例根键：`$["coast-fire"]["examples"][2]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Recognize a plan that reaches the threshold only at retirement",
  "mode": "coast",
  "values": {
    "age": "40",
    "retire": "50",
    "balance": "180000",
    "spending": "12000",
    "withdrawal": "4",
    "monthly": "1000",
    "return": "5",
    "inflation": "5"
  },
  "expected": {
    "label": "Retirement balance on modeled path",
    "value": 300000,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 40; retire: 50; balance: 180000; spending: 12000; withdrawal: 4; monthly: 1000; return: 5; inflation: 5. All monetary inputs are in today’s USD.

计算步骤：

1. A $12,000 annual budget divided by 4% requires $300,000.
2. Equal 5% nominal return and 5% inflation give zero real growth.
3. Starting with $180,000, 120 month-end deposits of $1,000 bring the portfolio to $300,000.

结果解释：

> The threshold is reached only at age 50. There is no earlier contribution-free coast period in this scenario.

**修改后完整文案：**

输入 / 场景：

> At age 40, plan for retirement at 50 with $180,000 invested, a $12,000 annual portfolio-funded budget and $1,000 invested at each month end until the threshold is reached. Use today's USD and deposits with constant purchasing power. Assume a constant 5% nominal annual return after fees, 5% inflation and a 4% withdrawal rate for target sizing; equal return and inflation imply zero real growth.

计算步骤：

1. A $12,000 annual budget divided by 4% requires $300,000.
2. Equal 5% nominal return and 5% inflation give zero real growth.
3. Starting with $180,000, 120 month-end deposits of $1,000 bring the portfolio to $300,000.

结果解释：

> The threshold is reached only at age 50. There is no earlier contribution-free coast period in this scenario.

完整 typed Result 前后同一 SHA-256：`8ec93e8d78c197566ad2d32520308f813efffdbae211495b0a4aa56bf0a0195e`。主明细 10 行；annualRows 0 行；additionalTables 2 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/coast-fire-calculator#calc=share_version=1&mode=coast&age=40&retire=50&balance=180000&spending=12000&withdrawal=4&monthly=1000&return=5&inflation=5
```

#### 原案例 4：Show an unreached milestone rather than inventing a Coast age

源文件：`src/lib/coast-fire-content.json`；示例根键：`$["coast-fire"]["examples"][3]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Show an unreached milestone rather than inventing a Coast age",
  "mode": "coast",
  "values": {
    "age": "40",
    "retire": "50",
    "balance": "10000",
    "spending": "12000",
    "withdrawal": "4",
    "monthly": "0",
    "return": "0",
    "inflation": "0"
  },
  "expected": {
    "label": "Current gap to Coast threshold",
    "value": 290000,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> age: 40; retire: 50; balance: 10000; spending: 12000; withdrawal: 4; monthly: 0; return: 0; inflation: 0. All monetary inputs are in today’s USD.

计算步骤：

1. At a $12,000 annual budget and 4% withdrawal input, the target is $300,000.
2. With zero return, zero inflation and zero new deposits, $10,000 stays $10,000 for the whole 10-year horizon.
3. The result therefore reports that the Coast threshold is not reached by the target age.

结果解释：

> No Coast age is inferred beyond age 50. The current gap to the Coast threshold is $290,000.

**修改后完整文案：**

输入 / 场景：

> At age 40, plan for retirement at 50 with $10,000 invested, a $12,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Set the nominal annual return and inflation to 0%, and use a 4% withdrawal assumption to size the target. The search ends at age 50; it does not infer a later Coast age.

计算步骤：

1. At a $12,000 annual budget and 4% withdrawal input, the target is $300,000.
2. With zero return, zero inflation and zero new deposits, $10,000 stays $10,000 for the whole 10-year horizon.
3. The result therefore reports that the Coast threshold is not reached by the target age.

结果解释：

> No Coast age is inferred beyond age 50. The current gap to the Coast threshold is $290,000.

完整 typed Result 前后同一 SHA-256：`6cbc4e9045fdb5b1de9b3fafcf946e48dc21e00dc3cee5647274dc302f563f29`。主明细 10 行；annualRows 0 行；additionalTables 2 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/coast-fire-calculator#calc=share_version=1&mode=coast&age=40&retire=50&balance=10000&spending=12000&withdrawal=4&monthly=0&return=0&inflation=0
```

### Roth IRA Calculator

URL：https://www.calculatorfree.io/roth-ira-calculator；当前示例总数 3。

现有页面范围说明（未修改）：

> U.S. annual-deposit illustration using fixed 2026 IRA caps in every projected year, with the age-50 catch-up based on the entered annual age. It assumes eligible compensation, permitted contributions and qualified Roth distributions. It does not determine MAGI phaseouts, contribution eligibility, conversions, backdoor Roth steps or early-distribution ordering. The taxable comparison taxes positive returns annually at the entered rate; it does not model tax deferral, capital-gains realization or all investment tax rules.

#### 原案例 1：Separate IRA contributions from investment growth

源文件：`src/lib/extended-guides.json`；示例根键：`$["roth-ira"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Separate IRA contributions from investment growth",
  "mode": "comparison",
  "values": {
    "age": "35",
    "retire": "36",
    "balance": "1000",
    "contribution": "1000",
    "max": "No",
    "return": "0",
    "tax": "0"
  },
  "expected": {
    "label": "Roth IRA balance",
    "value": 2000,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

计算步骤：

1. With a zero assumed return over one projection year, opening savings of 1,000 plus a year-end contribution of 1,000 gives 2,000. Contribution eligibility must be checked separately.

结果解释：

> Roth IRA balance: 2,000 USD.

**修改后完整文案：**

输入 / 场景：

> Project a Roth IRA from age 35 to 36. Start with $1,000 (USD), contribute another $1,000 at year end and assume a 0% annual return. Use the entered contribution rather than the maximum-contribution option. The taxable-account comparison also uses a 0% tax rate; no inflation adjustment is applied.

计算步骤：

1. With no investment growth, the $1,000 opening balance plus one $1,000 year-end contribution produces a $2,000 balance at age 36. Contribution eligibility is assumed, not checked.

结果解释：

> The projected Roth IRA balance is $2,000 (USD): $1,000 of starting savings plus a $1,000 contribution. This projection does not establish that a withdrawal at age 36 would be qualified or tax-free.

完整 typed Result 前后同一 SHA-256：`6462821470f1c091b711a6fee26e6897b6090b307849b88042018c46dd310c13`。主明细 1 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/roth-ira-calculator#calc=share_version=1&mode=comparison&age=35&retire=36&balance=1000&contribution=1000&max=No&return=0&tax=0
```

#### 原案例 2：Project ten annual Roth IRA deposits of $6,000

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["roth-ira"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Project ten annual Roth IRA deposits of $6,000",
  "mode": "comparison",
  "values": {
    "age": "35",
    "retire": "45",
    "balance": "10000",
    "contribution": "6000",
    "max": "No",
    "return": "6",
    "tax": "22"
  },
  "expected": {
    "label": "Roth IRA balance",
    "value": 96993.2466197139,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Age 35 to 45; opening balance $10,000; $6,000 deposited at each year end; maximum-contribution switch off; 6% annual return; taxable comparison rate 22%.

计算步骤：

1. Opening balance grows for ten years.
2. The ten annual deposits total $60,000 and grow for different numbers of years.
3. Roth ending balance = 10,000 × 1.06^10 + 6,000 × (1.06^10 − 1) / 0.06.

结果解释：

> Modeled Roth balance is $96,993.25, assuming permitted contributions and qualified distributions.

**修改后完整文案：**

输入 / 场景：

> Project from age 35 to 45 with a $10,000 Roth IRA balance and $6,000 in after-tax cash contributed at each year end (USD). Use that contribution rather than the maximum option and assume a constant 6% annual return before inflation. The taxable-account comparison taxes positive returns annually at an assumed 22% rate. Contribution eligibility is assumed; there is no inflation adjustment.

计算步骤：

1. Opening balance grows for ten years.
2. The ten annual deposits total $60,000 and grow for different numbers of years.
3. Roth ending balance = 10,000 × 1.06^10 + 6,000 × (1.06^10 − 1) / 0.06.

结果解释：

> The projected Roth IRA balance at age 45 is $96,993.25 (USD), including the $10,000 opening balance and $60,000 in new contributions. The model assumes qualified Roth treatment; it does not determine whether an actual withdrawal at age 45 would qualify.

完整 typed Result 前后同一 SHA-256：`9fd05f18a35f6132e1b99aa1ca00cb42a2d488343f87db9e10a167c4fb5876a7`。主明细 10 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/roth-ira-calculator#calc=share_version=1&mode=comparison&age=35&retire=45&balance=10000&contribution=6000&max=No&return=6&tax=22
```

#### 原案例 3：Compare Roth growth with zero investment return

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["roth-ira"]["examples"][1]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Compare Roth growth with zero investment return",
  "mode": "comparison",
  "values": {
    "age": "35",
    "retire": "45",
    "balance": "10000",
    "contribution": "6000",
    "max": "No",
    "return": "0",
    "tax": "22"
  },
  "expected": {
    "label": "Roth IRA balance",
    "value": 70000,
    "tolerance": 0.01
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Keep the $10,000 opening balance and ten $6,000 year-end deposits; change the assumed return to 0%.

计算步骤：

1. New deposits = 6,000 × 10 = 60,000.
2. With zero growth, opening balance plus deposits = 10,000 + 60,000.
3. Both modeled account balances are the same because there are no gains to tax in the taxable comparison.

结果解释：

> Both modeled balances are $70,000; contribution and withdrawal eligibility still require separate checks.

**修改后完整文案：**

输入 / 场景：

> Project from age 35 to 45 with $10,000 already in the Roth IRA and ten $6,000 year-end contributions from after-tax cash (USD). Use the entered contribution, a 0% annual return and a 22% tax rate for the taxable comparison. No inflation adjustment applies; eligibility is assumed rather than verified.

计算步骤：

1. New deposits = 6,000 × 10 = 60,000.
2. With zero growth, opening balance plus deposits = 10,000 + 60,000.
3. Both modeled account balances are the same because there are no gains to tax in the taxable comparison.

结果解释：

> Both modeled balances are $70,000 (USD): $10,000 of starting savings plus $60,000 in new deposits, with no investment gains to tax. The age-45 projection does not establish eligibility for a qualified Roth withdrawal.

完整 typed Result 前后同一 SHA-256：`d776694386d569839da83ecfc20935515e92af7f9e29777aced1c8433d646948`。主明细 10 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/roth-ira-calculator#calc=share_version=1&mode=comparison&age=35&retire=45&balance=10000&contribution=6000&max=No&return=0&tax=22
```

### Investment Calculator

URL：https://www.calculatorfree.io/investment-calculator；当前示例总数 6。

现有页面范围说明（未修改）：

> Monthly cash-flow projection with a nominal annual rate and selected compounding frequency converted to a monthly equivalent. Monthly and annual deposits follow the selected beginning/end timing. Additional months are supported; time-to-target selects the first whole month reaching the goal within 200 years. The entered tax assumption is charged on positive interest at each year-end or final partial year, with no loss carryforward; it is not an account-specific tax calculation. Inflation discounts the ending amount separately. No live prices, stock selection, fees or uncertain return sequence are inferred.

#### 原案例 1：Investment growth with annual compounding

源文件：`src/lib/extended-guides.json`；示例根键：`$["investment"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Investment growth with annual compounding",
  "mode": "end",
  "values": {
    "principal": "1000",
    "years": "2",
    "months": "0",
    "rate": "10",
    "compound": "Annually",
    "annual": "0",
    "monthly": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0"
  },
  "expected": {
    "label": "Ending balance",
    "value": 1210,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

计算步骤：

1. Year one: 1,000 × 1.10 = 1,100. Year two: 1,100 × 1.10 = 1,210. There are no deposits, taxes or inflation adjustments.

结果解释：

> Ending balance: 1,210 USD.

**修改后完整文案：**

输入 / 场景：

> Project $1,000 (USD) for two years at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set the tax and inflation adjustments to 0%.

计算步骤：

1. Year one: 1,000 × 1.10 = 1,100. Year two: 1,100 × 1.10 = 1,210. There are no deposits, taxes or inflation adjustments.

结果解释：

> The modeled ending balance is $1,210 (USD), including $210 of growth on the $1,000 starting amount. The constant 10% return is an assumption, not an investment guarantee.

完整 typed Result 前后同一 SHA-256：`d3e6d8ef7b477550a1ed282909baf978190af2d32eaa23438b9699fe2f5ca1fb`。主明细 24 行；annualRows 2 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=end&principal=1000&years=2&months=0&rate=10&compound=Annually&annual=0&monthly=0&timing=End+of+period&tax=0&inflation=0
```

#### 原案例 2：Reconcile one-year compound growth without deposits

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["investment"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Reconcile one-year compound growth without deposits",
  "mode": "end",
  "values": {
    "principal": "1000",
    "years": "1",
    "months": "0",
    "rate": "10",
    "compound": "Annually",
    "annual": "0",
    "monthly": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0"
  },
  "expected": {
    "label": "Ending balance",
    "value": "1100",
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %. Amounts in USD.

计算步骤：

1. Start with $1,000, a 10% nominal rate compounded annually and no contributions.
2. One-year ending balance = $1,000 × 1.10. Set tax and inflation to zero to isolate growth.

结果解释：

> The ending balance is $1,100, including $100 growth.

**修改后完整文案：**

输入 / 场景：

> Invest $1,000 (USD) for one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This isolates one year of compound growth.

计算步骤：

1. Start with $1,000, a 10% nominal rate compounded annually and no contributions.
2. One-year ending balance = $1,000 × 1.10. Set tax and inflation to zero to isolate growth.

结果解释：

> The ending balance is $1,100, including $100 growth.

完整 typed Result 前后同一 SHA-256：`ec4d1423153e6c3a60110cf324ede7257241141ac423bcde388e64475e3e376a`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=end&principal=1000&years=1&months=0&rate=10&compound=Annually&annual=0&monthly=0&timing=End+of+period&tax=0&inflation=0
```

#### 原案例 3：Solve a monthly contribution at zero return

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["investment"]["examples"][1]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Solve a monthly contribution at zero return",
  "mode": "contribution",
  "values": {
    "principal": "0",
    "years": "1",
    "months": "0",
    "rate": "0",
    "compound": "Annually",
    "annual": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0",
    "end": "1200"
  },
  "expected": {
    "label": "Contribute Amount",
    "value": "100",
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Starting amount: $0; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.

计算步骤：

1. Start at zero, target $1,200 after 12 months, and set annual additions, tax and inflation to zero.
2. With no investment return, monthly contribution = $1,200 / 12.

结果解释：

> The required monthly contribution is $100. A 0% assumption is an arithmetic illustration.

**修改后完整文案：**

输入 / 场景：

> Find the monthly deposit needed to reach $1,200 (USD) in one year, starting from $0. Assume a 0% annual return, no separate annual contribution, and deposits at each month end. Tax and inflation adjustments are both 0%.

计算步骤：

1. Start at zero, target $1,200 after 12 months, and set annual additions, tax and inflation to zero.
2. With no investment return, monthly contribution = $1,200 / 12.

结果解释：

> The required monthly contribution is $100. A 0% assumption is an arithmetic illustration.

完整 typed Result 前后同一 SHA-256：`ed1865aa6eed6c4af562a8b037bf00670dae3c4ac6a01d3fc4e1b31c9d251c3f`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=contribution&principal=0&years=1&months=0&rate=0&compound=Annually&annual=0&timing=End+of+period&tax=0&inflation=0&end=1200
```

#### 原案例 4：Solve the annual return implied by a target

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["investment"]["examples"][2]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Solve the annual return implied by a target",
  "mode": "return",
  "values": {
    "principal": "1000",
    "years": "1",
    "months": "0",
    "compound": "Annually",
    "annual": "0",
    "monthly": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0",
    "end": "1100"
  },
  "expected": {
    "label": "Return Rate",
    "value": "10",
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.

计算步骤：

1. Start with $1,000 and target $1,100 after one year, with no deposits.
2. Use annual compounding and zero tax/inflation. Required rate = $1,100 / $1,000 − 1.

结果解释：

> The implied annual rate is 10%; the calculation does not establish that an investment can earn it.

**修改后完整文案：**

输入 / 场景：

> Find the nominal annual return needed for $1,000 to reach $1,100 (USD) in one year with annual compounding. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This solves a hypothetical target; it does not identify an available investment return.

计算步骤：

1. Start with $1,000 and target $1,100 after one year, with no deposits.
2. Use annual compounding and zero tax/inflation. Required rate = $1,100 / $1,000 − 1.

结果解释：

> The implied annual rate is 10%; the calculation does not establish that an investment can earn it.

完整 typed Result 前后同一 SHA-256：`de849432aca07294de1ee8d51e535f936a1c59ffb24a1b1a5584d31daaa3410f`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=return&principal=1000&years=1&months=0&compound=Annually&annual=0&monthly=0&timing=End+of+period&tax=0&inflation=0&end=1100
```

#### 原案例 5：Find the initial investment needed for a target

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["investment"]["examples"][3]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Find the initial investment needed for a target",
  "mode": "starting",
  "values": {
    "years": "1",
    "months": "0",
    "rate": "10",
    "compound": "Annually",
    "annual": "0",
    "monthly": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0",
    "end": "1100"
  },
  "expected": {
    "label": "Starting Amount",
    "value": "1000",
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.

计算步骤：

1. Target $1,100 in one year at 10% with annual compounding and no deposits.
2. Required starting amount = $1,100 / 1.10.

结果解释：

> The required initial amount is $1,000 under the entered assumptions.

**修改后完整文案：**

输入 / 场景：

> Find the starting investment needed to reach $1,100 (USD) in one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set tax and inflation adjustments to 0%.

计算步骤：

1. Target $1,100 in one year at 10% with annual compounding and no deposits.
2. Required starting amount = $1,100 / 1.10.

结果解释：

> The required initial amount is $1,000 under the entered assumptions.

完整 typed Result 前后同一 SHA-256：`d767ced2cfc7bf473cb9fec26e55f19e4eba8c9940b31245b3996175d810e4ea`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=starting&years=1&months=0&rate=10&compound=Annually&annual=0&monthly=0&timing=End+of+period&tax=0&inflation=0&end=1100
```

#### 原案例 6：Find the first whole month reaching a goal

源文件：`src/lib/researched-calculator-content.json`；示例根键：`$["investment"]["examples"][4]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Find the first whole month reaching a goal",
  "mode": "length",
  "values": {
    "principal": "0",
    "rate": "0",
    "compound": "Annually",
    "annual": "0",
    "monthly": "100",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0",
    "end": "1200"
  },
  "expected": {
    "label": "Invest Length",
    "value": "1",
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Starting amount: $0; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $100; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.

计算步骤：

1. Start at zero and contribute $100 at each month-end, with zero return and no annual addition.
2. Eleven deposits total $1,100; twelve total $1,200.

结果解释：

> The first month reaching the $1,200 goal is month 12, or 1 year.

**修改后完整文案：**

输入 / 场景：

> Find the first whole month when savings reach $1,200 (USD), starting at $0 and depositing $100 at each month end. Assume a 0% annual return, no separate annual contribution, and no tax or inflation adjustment. The search checks complete months, up to the model's 200-year limit.

计算步骤：

1. Start at zero and contribute $100 at each month-end, with zero return and no annual addition.
2. Eleven deposits total $1,100; twelve total $1,200.

结果解释：

> The first month reaching the $1,200 goal is month 12, or 1 year.

完整 typed Result 前后同一 SHA-256：`1af6cd43468a077b3f7490331958515b69c2966d1f5f2accb722c3d0cc8a6065`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-calculator#calc=share_version=1&mode=length&principal=0&rate=0&compound=Annually&annual=0&monthly=100&timing=End+of+period&tax=0&inflation=0&end=1200
```

### Savings Calculator

URL：https://www.calculatorfree.io/savings-calculator；当前示例总数 8。

现有页面范围说明（未修改）：

> Assumes a constant rate and entered deposits; it does not fetch bank offers or forecast future high-yield savings rates. APY uses equivalent monthly growth and ignores the compounding selector. Months are equal modeled periods, not exact bank dates. Positive interest tax is deducted at each modeled year end and at the final partial year; inflation adjusts purchasing power, not the account balance.

#### 原案例 1：Build savings with monthly deposits and no interest

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Build savings with monthly deposits and no interest",
  "mode": "accumulation",
  "values": {
    "principal": "1000",
    "years": "1",
    "months": "0",
    "rate": "0",
    "compound": "Monthly",
    "annual": "0",
    "monthly": "100",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0",
    "annual_increase": "0",
    "monthly_increase": "0"
  },
  "expected": {
    "label": "Ending balance",
    "value": 2200,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

计算步骤：

1. Twelve deposits of 100 add 1,200 to the opening 1,000, giving 2,200. Contribution timing does not change a zero-rate result.

结果解释：

> Ending balance: 2,200 USD.

**修改后完整文案：**

输入 / 场景：

> Start with $1,000 (USD) and deposit a fixed $100 at each month end for one year. Assume 0% interest, no separate annual deposit, no annual increase in deposits, and no tax or inflation adjustment.

计算步骤：

1. Twelve deposits of 100 add 1,200 to the opening 1,000, giving 2,200. Contribution timing does not change a zero-rate result.

结果解释：

> Ending balance: 2,200 USD.

完整 typed Result 前后同一 SHA-256：`567a2cae01acc762d86fcf99e58a52c6e241dfd7b3e3dfe62cbadf5d8b26c1ed`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=accumulation&principal=1000&years=1&months=0&rate=0&compound=Monthly&annual=0&monthly=100&timing=End+of+period&tax=0&inflation=0&annual_increase=0&monthly_increase=0
```

#### 原案例 2：Save 12,000 in a year with monthly deposits

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][1]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Save 12,000 in a year with monthly deposits",
  "mode": "goal-contribution",
  "values": {
    "end": 12000,
    "principal": 0,
    "years": 1,
    "months": 0,
    "rate": 0,
    "annual": 0,
    "compound": "Monthly",
    "timing": "End of period",
    "tax": 0,
    "inflation": 0
  },
  "expected": {
    "label": "Required monthly deposit",
    "value": 1000
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Target 12,000 USD, no current savings, one year, zero interest and no annual deposit.

计算步骤：

1. Twelve monthly deposits must total 12,000.
2. Required monthly deposit = 12,000 / 12 = 1,000.

结果解释：

> Required monthly deposit: 1,000 USD.

**修改后完整文案：**

输入 / 场景：

> Target 12,000 USD, no current savings, one year, zero interest and no annual deposit.

计算步骤：

1. Twelve monthly deposits must total 12,000.
2. Required monthly deposit = 12,000 / 12 = 1,000.

结果解释：

> Required monthly deposit: 1,000 USD.

完整 typed Result 前后同一 SHA-256：`b0a5a841435ccea29fc6d9e05f630b6b27697eee44ad01a7b6cee6897fdacdc2`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-contribution&end=12000&principal=0&years=1&months=0&rate=0&annual=0&compound=Monthly&timing=End+of+period&tax=0&inflation=0
```

#### 原案例 3：Reach a savings goal after twelve deposits

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][2]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Reach a savings goal after twelve deposits",
  "mode": "goal-time",
  "values": {
    "end": 12000,
    "principal": 0,
    "monthly": 1000,
    "annual": 0,
    "rate": 0,
    "compound": "Monthly",
    "timing": "End of period",
    "tax": 0,
    "inflation": 0
  },
  "expected": {
    "label": "Months to savings goal",
    "value": 12
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Target 12,000 USD; starting amount zero; 1,000 deposited monthly at zero interest.

计算步骤：

1. Each month adds 1,000.
2. 12,000 / 1,000 = 12 months.

结果解释：

> Months to savings goal: 12.

**修改后完整文案：**

输入 / 场景：

> Target 12,000 USD; starting amount zero; 1,000 deposited monthly at zero interest.

计算步骤：

1. Each month adds 1,000.
2. 12,000 / 1,000 = 12 months.

结果解释：

> Months to savings goal: 12.

完整 typed Result 前后同一 SHA-256：`880027b06cb734e3d07a77261cdbebbbf6707fed9db30b0156eb498ce014da50`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-time&end=12000&principal=0&monthly=1000&annual=0&rate=0&compound=Monthly&timing=End+of+period&tax=0&inflation=0
```

#### 原案例 4：One year of savings at an illustrative 4% APY

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][3]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "One year of savings at an illustrative 4% APY",
  "mode": "accumulation",
  "values": {
    "principal": 10000,
    "rate_type": "APY",
    "rate": 4,
    "compound": "Monthly",
    "annual": 0,
    "timing": "End of period",
    "tax": 0,
    "inflation": 0,
    "years": 1,
    "months": 0,
    "monthly": 200,
    "annual_increase": 0,
    "monthly_increase": 0
  },
  "expected": {
    "label": "Ending balance",
    "value": 12843.688421266808,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

计算步骤：

1. Starting $10,000 grows to $10,400 over one modeled year.
2. Twelve $200 month-end deposits add $2,400; each earns only after it is deposited.

结果解释：

> Ending balance: $12,843.69.

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 (USD) and deposit a fixed $200 at each month end for one year. Assume a constant 4% annual percentage yield (APY), with no separate annual deposits, deposit increases, tax or inflation adjustment. APY already includes compounding; this is an illustration, not a bank rate quote.

计算步骤：

1. Starting $10,000 grows to $10,400 over one modeled year.
2. Twelve $200 month-end deposits add $2,400; each earns only after it is deposited.

结果解释：

> Ending balance: $12,843.69.

完整 typed Result 前后同一 SHA-256：`a3e9b881fe2aaaa4257f7f4b633a996b5bba8d13a62097678f5c573baeefb26b`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=accumulation&principal=10000&rate_type=APY&rate=4&compound=Monthly&annual=0&timing=End+of+period&tax=0&inflation=0&years=1&months=0&monthly=200&annual_increase=0&monthly_increase=0
```

#### 原案例 5：Save $15,000 in one year with interest

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][4]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Save $15,000 in one year with interest",
  "mode": "goal-contribution",
  "values": {
    "principal": 10000,
    "rate_type": "APY",
    "rate": 4,
    "compound": "Monthly",
    "annual": 0,
    "timing": "End of period",
    "tax": 0,
    "inflation": 0,
    "end": 15000,
    "years": 1,
    "months": 0
  },
  "expected": {
    "label": "Required monthly deposit",
    "value": 376.4800749528749,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

计算步骤：

1. The starting $10,000 grows to $10,400 at 4% APY.
2. The remaining $4,600 is funded by month-end deposits and their growth.

结果解释：

> Required monthly deposit: $376.48.

**修改后完整文案：**

输入 / 场景：

> Find the monthly deposit needed to grow $10,000 to a $15,000 nominal savings goal (USD) in one year. Assume a constant 4% annual percentage yield (APY) and deposits at each month end, with no separate annual deposits, tax or inflation adjustment. The APY is illustrative, not a bank rate quote.

计算步骤：

1. The starting $10,000 grows to $10,400 at 4% APY.
2. The remaining $4,600 is funded by month-end deposits and their growth.

结果解释：

> Required monthly deposit: $376.48.

完整 typed Result 前后同一 SHA-256：`4a5d4e099a5c7edf5d758527c4bc23c08c34b624f256a9b6daae851203b9194e`。主明细 12 行；annualRows 1 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-contribution&principal=10000&rate_type=APY&rate=4&compound=Monthly&annual=0&timing=End+of+period&tax=0&inflation=0&end=15000&years=1&months=0
```

#### 原案例 6：Reach $15,000 with $200 monthly deposits

源文件：`src/lib/extended-guides.json`；示例根键：`$["savings"]["examples"][5]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Reach $15,000 with $200 monthly deposits",
  "mode": "goal-time",
  "values": {
    "principal": 10000,
    "rate_type": "APY",
    "rate": 4,
    "compound": "Monthly",
    "annual": 0,
    "timing": "End of period",
    "tax": 0,
    "inflation": 0,
    "end": 15000,
    "monthly": 200
  },
  "expected": {
    "label": "Months to savings goal",
    "value": 21,
    "tolerance": 0.005
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

计算步骤：

1. Starting with $10,000, add $200 at each month end at 4% APY.
2. The model first reaches $15,000 in month 21. It checks whole months, rather than rounding a fractional estimate down.

结果解释：

> Months to savings goal: 21.

**修改后完整文案：**

输入 / 场景：

> Find the first whole month when $10,000 reaches a $15,000 nominal savings goal (USD) with $200 deposited at each month end. Assume a constant 4% annual percentage yield (APY), no separate annual deposits, and no tax or inflation adjustment. The APY is illustrative, not a bank rate quote.

计算步骤：

1. Starting with $10,000, add $200 at each month end at 4% APY.
2. The model first reaches $15,000 in month 21. It checks whole months, rather than rounding a fractional estimate down.

结果解释：

> Months to savings goal: 21.

完整 typed Result 前后同一 SHA-256：`d7a5142ffa14784f5e3ed6330e5c30b1ffd468240d36f4d7512681caccc2bc75`。主明细 21 行；annualRows 2 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-time&principal=10000&rate_type=APY&rate=4&compound=Monthly&annual=0&timing=End+of+period&tax=0&inflation=0&end=15000&monthly=200
```

#### 原案例 7：Earlier deadline: 36 months

源文件：`src/lib/growth-savings-boat-examples.json`；示例根键：`$["savings"][0]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Earlier deadline: 36 months",
  "mode": "goal-contribution",
  "values": {
    "end": "20000",
    "principal": "2000",
    "years": "3",
    "months": "0",
    "rate_type": "APY",
    "rate": "4",
    "compound": "Monthly",
    "annual": "0",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0"
  },
  "expected": {
    "label": "Required monthly deposit",
    "value": 465.38451107805764,
    "tolerance": 1e-06
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Current savings $2,000; nominal target $20,000; deadline three years; constant 4% APY; end-month deposits; no annual deposits, interest-tax haircut or inflation adjustment.

计算步骤：

1. Use the APY monthly equivalent r = 1.04^(1/12) − 1 and 36 monthly periods.
2. Required deposit = [20,000 − 2,000 × (1+r)^36] / [((1+r)^36 − 1)/r].
3. Compare the shorter deadline against the same target funded over 60 months; the deadline changes, not the assumed return.

结果解释：

> Required monthly deposit: $465.38.

**修改后完整文案：**

输入 / 场景：

> Current savings $2,000; nominal target $20,000; deadline three years; constant 4% APY; end-month deposits; no annual deposits, interest-tax haircut or inflation adjustment.

计算步骤：

1. Use the APY monthly equivalent r = 1.04^(1/12) − 1 and 36 monthly periods.
2. Required deposit = [20,000 − 2,000 × (1+r)^36] / [((1+r)^36 − 1)/r].
3. Compare the shorter deadline against the same target funded over 60 months; the deadline changes, not the assumed return.

结果解释：

> Required monthly deposit: $465.38.

完整 typed Result 前后同一 SHA-256：`ef8cd8269f5bd298cc3a480d367711bbff901c7240522d412bb0e70127647a89`。主明细 36 行；annualRows 3 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-contribution&end=20000&principal=2000&years=3&months=0&rate_type=APY&rate=4&compound=Monthly&annual=0&timing=End+of+period&tax=0&inflation=0
```

#### 原案例 8：Time needed with USD 400 monthly

源文件：`src/lib/growth-savings-boat-examples.json`；示例根键：`$["savings"][1]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Time needed with USD 400 monthly",
  "mode": "goal-time",
  "values": {
    "end": "20000",
    "principal": "2000",
    "rate_type": "APY",
    "rate": "4",
    "compound": "Monthly",
    "annual": "0",
    "monthly": "400",
    "timing": "End of period",
    "tax": "0",
    "inflation": "0"
  },
  "expected": {
    "label": "Months to savings goal",
    "value": 42,
    "tolerance": 1e-06
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Current savings $2,000; nominal target $20,000; monthly deposit $400 at month end; constant 4% APY; no annual additions, tax or inflation adjustment.

计算步骤：

1. Use the APY monthly equivalent and grow savings between each monthly deposit.
2. Find the first whole month at which the balance reaches or exceeds $20,000.
3. Compare against $300 monthly deposits under the same starting balance, target, yield and timing. The monthly budget changes; the final balance may exceed the target.

结果解释：

> Months to savings goal: 42 months.

**修改后完整文案：**

输入 / 场景：

> Current savings $2,000; nominal target $20,000; monthly deposit $400 at month end; constant 4% APY; no annual additions, tax or inflation adjustment.

计算步骤：

1. Use the APY monthly equivalent and grow savings between each monthly deposit.
2. Find the first whole month at which the balance reaches or exceeds $20,000.
3. Compare against $300 monthly deposits under the same starting balance, target, yield and timing. The monthly budget changes; the final balance may exceed the target.

结果解释：

> Months to savings goal: 42 months.

完整 typed Result 前后同一 SHA-256：`bcf8de86b796b3b85e6f2554317afd934f38a3a7015c7414e75ad009c76ad0a6`。主明细 42 行；annualRows 4 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/savings-calculator#calc=share_version=1&mode=goal-time&end=20000&principal=2000&rate_type=APY&rate=4&compound=Monthly&annual=0&monthly=400&timing=End+of+period&tax=0&inflation=0
```

### Investment Fee Calculator

URL：https://www.calculatorfree.io/investment-fee-calculator；当前示例总数 5。

现有页面范围说明（未修改）：

> Annual returns and percentage fees stay constant. Fund fees, when applicable, are deducted after growth, then advisor fees, then the year-end contribution. Fund returns already net of expenses must use After fund fees. No tax, fee tiers, loads, transaction costs or daily accrual are modeled.

#### 原案例 1：One year of a 1% advisor fee

源文件：`src/lib/extended-guides.json`；示例根键：`$["investment-fee"]["examples"][0]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "One year of a 1% advisor fee",
  "mode": "impact",
  "values": {
    "balance": 10000,
    "deposit": 0,
    "years": 1,
    "rate": 10,
    "basis": "Before fund fees",
    "fund": 0,
    "advisor": 1
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 10890,
    "tolerance": 1e-05
  }
}
```

**修改前完整文案：**

输入 / 场景：

> balance: 10000; deposit: 0; years: 1; rate: 10; basis: Before fund fees; fund: 0; advisor: 1

计算步骤：

1. Growth produces 10,000 × 1.10 = 11,000.
2. Advisor fee = 11,000 × 1% = 110; ending balance = 10,890.

结果解释：

> Ending balance after modeled fees: 10,890

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return before fund fees. Set the fund expense ratio to 0% and the annual advisor fee to 1%. The advisor fee is charged after growth; no tax or sales load is modeled.

计算步骤：

1. Growth produces 10,000 × 1.10 = 11,000.
2. Advisor fee = 11,000 × 1% = 110; ending balance = 10,890.

结果解释：

> The modeled ending balance is $10,890 (USD), after a $110 advisor fee. The 1% fee applies to the $11,000 post-growth balance, not the $10,000 opening investment.

完整 typed Result 前后同一 SHA-256：`17d88f029b72333a4606a6f8e7839eed03fe97e11de09d83174d8a4b64bcc13d`。主明细 1 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-fee-calculator#calc=share_version=1&mode=impact&balance=10000&deposit=0&years=1&rate=10&basis=Before+fund+fees&fund=0&advisor=1
```

#### 原案例 2：Fund fees already in the quoted return

源文件：`src/lib/extended-guides.json`；示例根键：`$["investment-fee"]["examples"][1]`。

本例：优化既有展示文本。

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Fund fees already in the quoted return",
  "mode": "impact",
  "values": {
    "balance": 10000,
    "deposit": 0,
    "years": 1,
    "rate": 10,
    "basis": "After fund fees",
    "fund": 1,
    "advisor": 0
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 11000,
    "tolerance": 1e-05
  }
}
```

**修改前完整文案：**

输入 / 场景：

> balance: 10000; deposit: 0; years: 1; rate: 10; basis: After fund fees; fund: 1; advisor: 0

计算步骤：

1. The entered 10% return is already net of the fund expense ratio.
2. Do not subtract the fund fee again: 10,000 × 1.10 = 11,000.

结果解释：

> Ending balance after modeled fees: 11,000

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return already after fund fees. Enter a 1% fund expense ratio and a 0% advisor fee. Because the return already includes fund fees, the model does not deduct that expense ratio again; no tax or sales load is modeled.

计算步骤：

1. The entered 10% return is already net of the fund expense ratio.
2. Do not subtract the fund fee again: 10,000 × 1.10 = 11,000.

结果解释：

> The modeled ending balance is $11,000 (USD). Modeled additional fees paid are $0 because the fund expense is already included in the entered return; this does not mean the fund has no fee.

完整 typed Result 前后同一 SHA-256：`a9ec59f61cdf01b0eb6940017839996e5f1f2bacd34b15b63faa3d05af11ffe3`。主明细 1 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-fee-calculator#calc=share_version=1&mode=impact&balance=10000&deposit=0&years=1&rate=10&basis=After+fund+fees&fund=1&advisor=0
```

#### 原案例 3：0.20% fund fee; no advisor fee

源文件：`src/lib/fund-fees-cd-examples.json`；示例根键：`$["investment-fee"][0]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "0.20% fund fee; no advisor fee",
  "mode": "impact",
  "values": {
    "balance": "10000",
    "deposit": "1000",
    "years": "20",
    "rate": "8",
    "basis": "Before fund fees",
    "fund": "0.2",
    "advisor": "0"
  },
  "expected": {
    "label": "Balance reduction including lost growth",
    "value": 2909.7030707465524,
    "tolerance": 1e-06
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 8%, before fund fees. Fund fee A 0.20%, advisor fee 0%; no sales load or tax is modeled.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Balance reduction including lost growth: $2,909.70.

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 8%, before fund fees. Fund fee A 0.20%, advisor fee 0%; no sales load or tax is modeled.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Balance reduction including lost growth: $2,909.70.

完整 typed Result 前后同一 SHA-256：`dc9540d944023ddf1d8bf1db3693f4d4cac302aa44f25f097fa27bd601c4c63d`。主明细 20 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-fee-calculator#calc=share_version=1&mode=impact&balance=10000&deposit=1000&years=20&rate=8&basis=Before+fund+fees&fund=0.2&advisor=0
```

#### 原案例 4：Equivalent return already after fund fees

源文件：`src/lib/fund-fees-cd-examples.json`；示例根键：`$["investment-fee"][1]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Equivalent return already after fund fees",
  "mode": "impact",
  "values": {
    "balance": "10000",
    "deposit": "1000",
    "years": "20",
    "rate": "7.784",
    "basis": "After fund fees",
    "fund": "0.2",
    "advisor": "0"
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 89461.83266586275,
    "tolerance": 1e-06
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 7.784%, after fund fees. Fund fee A 0.20%, advisor fee 0%; no sales load or tax is modeled.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Ending balance after modeled fees: $89,461.83.

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 7.784%, after fund fees. Fund fee A 0.20%, advisor fee 0%; no sales load or tax is modeled.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Ending balance after modeled fees: $89,461.83.

完整 typed Result 前后同一 SHA-256：`a959b9fb9627ea387a1ee65271a446c5652d096df19f203f91b2f6a60ea83678`。主明细 20 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-fee-calculator#calc=share_version=1&mode=impact&balance=10000&deposit=1000&years=20&rate=7.784&basis=After+fund+fees&fund=0.2&advisor=0
```

#### 原案例 5：Compare 0.20% and 0.05% fund fees

源文件：`src/lib/fund-fees-cd-examples.json`；示例根键：`$["investment-fee"][2]`。

本例：**整例原样保留，完整源对象、文案、输入与结果均深度相等。**

原始参数、模式与 expected / tolerance（前后完全相同，数字/字符串类型也保留）：

```json
{
  "title": "Compare 0.20% and 0.05% fund fees",
  "mode": "compare",
  "values": {
    "balance": "10000",
    "deposit": "1000",
    "years": "20",
    "rate": "8",
    "basis": "Before fund fees",
    "fund": "0.2",
    "advisor": "0",
    "fund_b": "0.05",
    "advisor_b": "0"
  },
  "expected": {
    "label": "Option B balance advantage",
    "value": 2173.005999235074,
    "tolerance": 1e-06
  }
}
```

**修改前完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 8%, before fund fees. Fund fee A 0.20%, advisor fee 0%; fund fee B 0.05% for the comparison.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Option B balance advantage: $2,173.01.

**修改后完整文案：**

输入 / 场景：

> Start with $10,000 and add $1,000 at each year end for twenty years. Entered return 8%, before fund fees. Fund fee A 0.20%, advisor fee 0%; fund fee B 0.05% for the comparison.

计算步骤：

1. Apply the stated return, then only fees not already embedded in that return, before adding the year-end contribution.
2. Track actual additional charges separately from the balance reduction that includes their lost growth.
3. Hold deposits and return conventions fixed when comparing fee options.

结果解释：

> Option B balance advantage: $2,173.01.

完整 typed Result 前后同一 SHA-256：`a668ee95847b98351840a31b43ca261e4136d939410400a513bd1a7f0278a12b`。主明细 20 行；annualRows 0 行；additionalTables 0 个。

原始预设链接（未改变，已在浏览器操作回归）：

```text
/investment-fee-calculator#calc=share_version=1&mode=compare&balance=10000&deposit=1000&years=20&rate=8&basis=Before+fund+fees&fund=0.2&advisor=0&fund_b=0.05&advisor_b=0
```

## 4. 字段、金额、单位、收益和税务验证

重新核对实际字段定义及执行函数，并与原计划保存的全量定义相等。以下保留计划的字段核对结果，所有默认值只用于记录，不修改。

字段定义和计算函数已直接从源码读取，并执行每个现有案例。表中“名义”在不同工具下要按具体模型解释，不能把 FIRE 的通胀前年收益误当作 Investment 的复利报价。所有本批金额按 USD 展示；D/E 等前批页面不在本次判断范围。下列字段默认值仅记录，不提出修改。

### 4.1 FIRE Calculator

主要源码：`src/lib/calculators/fire.ts`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| age | Current age | 35 | 当前完整年龄，years。 |
| max_age | Projection age limit | 80 | 搜索到的年龄上限，years；不是承诺退休年龄，目标达到则提前停止。 |
| balance | Current invested assets for FIRE | 150000 | 当前用于 FIRE 的已投资资产，today’s USD。 |
| spending | Annual portfolio-funded retirement budget | 40000 | 每年由投资组合负担的预算，today’s USD/year；税费需用户自行纳入预算，模型不自动算税。 |
| monthly | Monthly investment until FIRE target | 2000 | 每月末投资，today’s USD/month；购买力固定，名义金额随通胀增加；到目标即停止。 |
| return | Nominal annual return, after fees | 7 | 费用后、通胀前的有效年收益假设，%；不是月收益或保证回报，工具不自动另扣基金费。 |
| inflation | Annual inflation assumption | 2.5 | 有效年通胀假设，%；从回报中精确消除，不把预算再通胀一次。 |
| withdrawal | Assumed annual withdrawal rate | 4 | 年提款比例假设，%；只用来定目标，不检验提款可持续性。 |

公式：`T=annual budget/(withdrawal%/100)`；`r_real=(1+R)/(1+i)−1`，`g_m=[(1+R)/(1+i)]^(1/12)`；每月 `B_m=B_(m−1)×g_m+C`。首次 `B>=T` 停止；若当前已达标，未来存款为 0；未达标必须保留显示状态，不能把占位数值 0 写成 0 岁退休。这里只计算储蓄目标跨越，不模拟退休后的提款。

### 4.2 Coast FIRE Calculator

主要源码：`src/lib/calculators/coast-fire.ts`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| household | Plan for | "Individual" | Individual / Couple；本批 4 例均沿用默认 Individual。 |
| age | Current age | 35 | 当前完整年龄，years。 |
| retire | Target retirement age | 65 | 目标退休年龄，years；与可停止追加投资的 Coast 年龄不同。 |
| balance | Current invested retirement assets | 150000 | 用于退休的已投资资产，today’s USD，不能重复计算紧急资金和不可支用房屋权益。 |
| partner_balance | Partner’s invested retirement assets | 0 | Couple 的额外伴侣投资资产，today’s USD；本批默认 0，Individual 情景不额外加算。 |
| spending | Annual retirement budget | 40000 | 退休后每年由组合负担的预算，today’s USD/year；退休前生活费另筹。 |
| return | Nominal annual return, after fees | 7 | 费用后、通胀前的恒定有效年收益，%；不会自动扣税或再扣费。 |
| inflation | Annual inflation assumption | 2.5 | 年通胀，%；real=(1+return)/(1+inflation)−1。 |
| withdrawal | Assumed annual withdrawal rate | 4 | 年提款率假设，%；只计算目标，不证明安全提款。 |
| monthly | Monthly investment before coasting | 1000 | 每月末投入，today’s USD/month；在首次 Coast 月份后停止，之后仍投影到退休年龄。 |
| partner_monthly | Partner’s monthly investment | 0 | Couple 的额外伴侣月投入，today’s USD/month；本批默认 0。 |

公式：完整目标 `T=S/w`；当前门槛 `C_0=T/[(1+R)/(1+i)]^(retire−age)`；每个月的门槛随剩余期限缩短而变化。按实际月回报增长并月末加款，首次达到当月门槛后停止存款，但余额仍增长到目标退休年龄。未达标不推断期限外年龄；仅退休时达标没有更早 Coast 阶段。伴侣合并与年龄共享规则见源码的 household 检查；本批不增加双人案例。

### 4.3 Roth IRA Calculator

主要源码：`src/lib/calculators/retirement-core.ts:798`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| age | Current age | 35 | 投影开始年龄，years。 |
| retire | Retirement age | 67 | 投影结束年龄，years；字段名不代表法定退休或免税提款资格。 |
| balance | Current balance | 50000 | 当前 Roth IRA 余额，USD；与 taxable 比较按相同税后资金基础。 |
| contribution | Annual contribution | 7000 | 每年末供款，USD/year，来自税后资金；不产生当期所得税扣除。 |
| max | Use annual maximum contribution? | "No" | No：使用输入贡献额并受固定 IRA 上限约束；Yes：使用相应年龄的上限；本批全部 No。 |
| return | Annual return | 6 | 恒定年收益假设，%；按年复利，未作通胀调整，不保证实现。 |
| tax | Current marginal tax rate | 22 | 可比应税账户正收益的简化年税率，%；不是 Roth 提款税率，也不决定所得资格。 |

公式：`IRA_y=IRA_(y−1)×(1+R)+c_y`；`taxable_y=taxable_(y−1)×[1+R−max(0,R)×tax]+c_y`。供款在年末，不获得当年的增长；本批供款为税后金额，并没有 Traditional IRA 当期抵税。模型对未来年份固定使用 `official-rules.json` 的 2026 IRA 供款上限 $7,500 和 50 岁以上 catch-up $1,100；本批 35→36/45 岁供款额低于这些上限，不能因此声称满足 MAGI、劳动收入或其他资格。模型不执行分配资格、5 年规则、提前提款税/罚款或完整资本利得税制度。年收益不代表预测保证，未扣通胀。

### 4.4 Investment Calculator

主要源码：`src/lib/calculators/investment.ts:32`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| principal | Starting amount | 10000 | 开始投资金额，USD；Starting Amount 模式作为未知量求解，不能新增为输入。 |
| years | Investment length | 10 | 完整年数；与 months/12 合并。Invest Length 模式为求解目标而非输入。 |
| months | Additional months | 0 | 额外月数，与 years 合并；本批固定期限均 0；求长度模式不存在此输入。 |
| rate | Annual interest / return rate | 5 | 名义年利率/收益率，%，按所选年内复利换算为月利率；Return Rate 模式求解。 |
| compound | Compounding | "Monthly" | 复利频率枚举；本批 6 例全部 Annually。 |
| annual | Annual contribution | 0 | 独立年度供款，USD/year，不是 monthly×12 的另一种输入；本批均 0。 |
| monthly | Monthly contribution | 100 | 每月供款，USD/month；本批均月末；Contribute Amount 模式求解此未知量。 |
| timing | Contribution timing | "End of period" | Beginning of period / End of period，影响供款获得的增长期数；本批均 End of period。 |
| tax | Tax on interest | 0 | 正利息的简化税率，%；每年末及不足一年的模型终点扣除，不模拟完整税表；本批 0。 |
| inflation | Inflation rate | 0 | 年通胀，%；仅折算购买力，不减少名义余额或投入金额；本批 0。 |
| end | Target end amount | 50000 | 目标名义余额，USD；End Amount 模式不输入此键，其他模式固定此目标。 |

公式：非连续复利的月利率 `r_m=(1+annualRate/(100×f))^(f/12)−1`（`finance.ts:105`）；本批 f=1。月末情景为余额先增长再加入月款，年度款在每 12 月末加入；税仅对正收益累计额扣简化比例，通胀后的购买力另算为 `B/(1+i)^t`。求供款/本金用线性响应求解，求回报用二分法，求期限扫描 0..2400 个完整月份。不能把 Return Rate 求出的必要收益当作可买到或保证的收益。

### 4.5 Savings Calculator

主要源码：`src/lib/calculators/investment.ts:289`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| principal | Starting amount | 10000 | 现有储蓄，USD。 |
| years | Investment length | 10 | 期限的完整年数；Time Needed 模式不输入年数。 |
| months | Additional months | 0 | 期限的额外月数；Time Needed 模式不输入此项。 |
| rate_type | Rate type | "Nominal interest rate" | Nominal interest rate / APY；旧预设未包含此键时保留名义利率默认，不补写进 values。 |
| rate | Annual rate / APY | 5 | 年利率或有效 APY，%；依 rate_type 区分，4% APY 不等于 4%/12 月利率。 |
| compound | Compounding | "Monthly" | 名义利率的复利频率；APY 模式忽略此选择，不能因显示 Monthly 就把 APY 当作月复利名义率。 |
| annual | Annual contribution | 0 | 独立年度存款，USD/year；本批全部 0。 |
| monthly | Monthly contribution | 100 | 月末存款，USD/month；求月存款模式不输入此未知量。 |
| timing | Contribution timing | "End of period" | 供款时点；本批 End of period。 |
| tax | Tax on interest | 0 | 正利息的简化税率，%；本批 0，不称为实际税后收入。 |
| inflation | Inflation rate | 0 | 购买力折算的年通胀，%；本批 0，目标均名义 USD。 |
| annual_increase | Yearly increase in annual contribution | 0 | 每年提高年度存款的比例，%；仅 accumulation 暴露；本批显式 0。 |
| monthly_increase | Yearly increase in monthly contribution | 0 | 每过一年提高月存款的比例，%，不是每个月增加该百分比；本批显式 0。 |
| end | Target end amount | 50000 | 名义储蓄目标，USD；accumulation 为计算余额，不输入目标。 |

公式与 Investment 共享 growth，但 Savings 的 APY 包装单独覆盖：`r_m=(1+APY/100)^(1/12)−1`，忽略 compound。固定 N 期月末存款的无税简化公式为 `C=[Target−P(1+r_m)^N]/[((1+r_m)^N−1)/r_m]`；零利率使用线性极限。Time Needed 检查首个达到/超过目标的完整月，可能超过目标金额，不能向下取整。三年和五年目标对比不能修改原期限或利率。

### 4.6 Investment Fee Calculator

主要源码：`src/lib/calculators/evergreen.ts:35`。

| 原字段 | 当前界面标签 | 现有字段默认值（不改） | 真实含义及单位 |
| --- | --- | --- | --- |
| balance | Starting investment | 10000 | 期初投资，USD。 |
| deposit | Annual contribution | 1000 | 每年末新增贡献，USD/year；在当年增长和费用后加入。 |
| years | Investment years | 20 | 整年数；逐年循环，最多 100 年。 |
| rate | Annual rate | 8 | 恒定年回报，%，未作通胀调整；费用前/基金费后由 basis 指定。 |
| basis | Return input basis | "Before fund fees" | Before fund fees / After fund fees；后者不再额外扣 fund，advisor 仍按输入处理。 |
| fund | Fund expense ratio | 0.2 | 基金费用率，%；如 0.20% = 0.002，不是 20%。 |
| advisor | Annual advisor fee | 0 | 年度顾问费用率，%；在增长并扣除适用基金费后的资产上计费。 |
| fund_b | Option B fund expense ratio | 0.05 | 对比 B 的基金费用率，%；只在 compare 使用。 |
| advisor_b | Option B advisor fee | 0 | 对比 B 的顾问费用率，%；只在 compare 使用。 |

公式：`grown=B(1+R)`；若 basis=Before，则 `F=grown×fund`，否则 F=0；`A=(grown−F)×advisor`；`B_next=grown−F−A+annual deposit`。不是简单把费用百分数从收益百分数相减。模型费用 paid 为本模型实际另扣的 F+A；总余额减少还包含这些费用失去的后续增长。After fund fees 下 $0 additional modeled fees 不等于基金无费用。比较差额为 B−A，保留符号、费用与回报口径；不模拟税、sales loads、每日计提、费率阶梯或通胀。

本次重点保护结果：

- FIRE / Coast 的输入回报是通胀前的有效年回报假设，实际回报使用精确 Fisher 换算，不以“收益减通胀”替代；4% 只用于组合目标，未增加提款可持续性或退休资格计算。
- FIRE 达到完整目标即停；Coast 达到当月门槛后停止追加但继续增长至退休年龄。已经达标时不计未来存款，未达标状态和占位数值/displayValue 原样保留。
- Roth 保留税后贡献、2026 固定 IRA 上限及现有 taxable 年度正收益税率。年轻投影余额不被描述为已获批准免税分配；没有加入 MAGI 或提前提款计算。
- Investment 所选名义年利率/复利与 Savings APY 区分；保留月末/年末现金流、目标反推、整月扫描及旧预设未给 rate_type 时的名义默认。
- Fee 保留“增长→适用基金费→顾问费→年末供款”的顺序，已含基金费的回报不再扣基金费，B−A 比较、实际费用与损失增长分别保持。

## 5. 29例原始结果精确对比及7例保留证明

对每例用 Node `assert.deepStrictEqual` 比较完整 Result 和带 undefined / negative-zero 标记的 typed Result。保护覆盖全部 metrics、rows、annualRows、additionalTables、chart、notes、displayValue、schedulePeriod，以及参数、mode、预设 href 和恢复值。没有使用数值容差来判定修改前后相等。

| 页面 / 原案例号 | 原 expected 对应指标 | 修改前原始值 | 修改后原始值 | 主行 / 年行 / 附加表 | 结果 |
| --- | --- | --- | --- | --- | --- |
| fire #1 | Portfolio at projection endpoint | 1003515.1746189258 | 1003515.1746189258 | 19 / 0 / 0 | 精确一致 |
| fire #2 | FIRE portfolio target | 300000 | 300000 | 10 / 0 / 0 | 精确一致 |
| fire #3 | New investments through endpoint | 0 | 0 | 1 / 0 / 0 | 精确一致 |
| coast-fire #1 | Retirement balance on modeled path | 1001701.2273835973 | 1001701.2273835973 | 30 / 0 / 2 | 精确一致 |
| coast-fire #2 | Coast FIRE number today | 385543.2894295318 | 385543.2894295318 | 10 / 0 / 2 | 精确一致 |
| coast-fire #3 | Retirement balance on modeled path | 300000 | 300000 | 10 / 0 / 2 | 精确一致 |
| coast-fire #4 | Current gap to Coast threshold | 290000 | 290000 | 10 / 0 / 2 | 精确一致 |
| roth-ira #1 | Roth IRA balance | 2000 | 2000 | 1 / 0 / 0 | 精确一致 |
| roth-ira #2 | Roth IRA balance | 96993.24661971393 | 96993.24661971393 | 10 / 0 / 0 | 精确一致 |
| roth-ira #3 | Roth IRA balance | 70000 | 70000 | 10 / 0 / 0 | 精确一致 |
| investment #1 | Ending balance | 1210.0000000000002 | 1210.0000000000002 | 24 / 2 / 0 | 精确一致 |
| investment #2 | Ending balance | 1100.0000000000002 | 1100.0000000000002 | 12 / 1 / 0 | 精确一致 |
| investment #3 | Contribute Amount | 100 | 100 | 12 / 1 / 0 | 精确一致 |
| investment #4 | Return Rate | 10.000000000000853 | 10.000000000000853 | 12 / 1 / 0 | 精确一致 |
| investment #5 | Starting Amount | 999.9999999999999 | 999.9999999999999 | 12 / 1 / 0 | 精确一致 |
| investment #6 | Invest Length | 1 | 1 | 12 / 1 / 0 | 精确一致 |
| savings #1 | Ending balance | 2200 | 2200 | 12 / 1 / 0 | 精确一致 |
| savings #2 | Required monthly deposit | 1000 | 1000 | 12 / 1 / 0 | 精确一致 |
| savings #3 | Months to savings goal | 12 | 12 | 12 / 1 / 0 | 精确一致 |
| savings #4 | Ending balance | 12843.688421266843 | 12843.688421266843 | 12 / 1 / 0 | 精确一致 |
| savings #5 | Required monthly deposit | 376.48007495299095 | 376.48007495299095 | 12 / 1 / 0 | 精确一致 |
| savings #6 | Months to savings goal | 21 | 21 | 21 / 2 / 0 | 精确一致 |
| savings #7 | Required monthly deposit | 465.3845110780576 | 465.3845110780576 | 36 / 3 / 0 | 精确一致 |
| savings #8 | Months to savings goal | 42 | 42 | 42 / 4 / 0 | 精确一致 |
| investment-fee #1 | Ending balance after modeled fees | 10890 | 10890 | 1 / 0 / 0 | 精确一致 |
| investment-fee #2 | Ending balance after modeled fees | 11000 | 11000 | 1 / 0 / 0 | 精确一致 |
| investment-fee #3 | Balance reduction including lost growth | 2909.7030707465747 | 2909.7030707465747 | 20 / 0 / 0 | 精确一致 |
| investment-fee #4 | Ending balance after modeled fees | 89461.83266586265 | 89461.83266586265 | 20 / 0 / 0 | 精确一致 |
| investment-fee #5 | Option B balance advantage | 2173.005999235087 | 2173.005999235087 | 20 / 0 / 0 | 精确一致 |

合计 **416 行 rows、21 行 annualRows、8 个 additionalTables** 深度相等。additionalTables 的表头、每行、注释与标题均比较；图表、说明和所有非主指标也包含在完整 Result 对比内，没有只比较上表的单个指标。

原 expected 与运行时浮点值的微小差异原样保留，例如 Investment 的 `1210.0000000000002`、求年回报的 `10.000000000000853`、求初始本金的 `999.9999999999999`。既有 expected 可是字符串或数字；没有重新计算并回填 expected，没有修改任何 tolerance。

### 5.1 七个完整保留案例

| 页面 | 原案例号 | 标题 | 完整源对象 / 运行对象 / 结果 |
| --- | --- | --- | --- |
| savings | 2 | Save 12,000 in a year with monthly deposits | 全部相同 |
| savings | 3 | Reach a savings goal after twelve deposits | 全部相同 |
| savings | 7 | Earlier deadline: 36 months | 全部相同 |
| savings | 8 | Time needed with USD 400 monthly | 全部相同 |
| investment-fee | 3 | 0.20% fund fee; no advisor fee | 全部相同 |
| investment-fee | 4 | Equivalent return already after fund fees | 全部相同 |
| investment-fee | 5 | Compare 0.20% and 0.05% fund fees | 全部相同 |

### 5.2 181模型与历史页面保护

fresh before 快照先与原计划的 candidate-baseline / proposed-cases / global-definition-baseline 精确核对；fresh after 再与 fresh before 比较。181 个模型字段、公式、默认值及相关定义完全相等，所有计算器 JavaScript/TypeScript 源码哈希不变。全量 glossary 和 longTailContent 完全相等；非目标 guides 全对象相等。

| 已完成页面 / 修复 | 本次保护 |
| --- | --- |
| Amortization Calculator | guide 全对象、正文、元信息及源文件保留 |
| COBRA Cost Calculator | guide 全对象、正文、元信息及源文件保留 |
| Factoring Reserve Glossary | term 全对象、正文、元信息及源文件保留 |
| Credit Card Minimum Payment Calculator | guide 全对象及上一批内容保留 |
| Construction Loan Calculator | guide 全对象及上一批内容保留 |
| Assumable Mortgage Calculator | guide 全对象，含 saved→preset 最终修正保留 |
| Mortgage Assumption Glossary | term 全对象及交割费用范围解释保留 |
| Debt-to-Equity Ratio Calculator | guide 全对象及负权益原状态保留 |
| Guides CLS 修复 | GuideDirectoryControls.tsx 和提交 b47cbed 保留；/guides/ 导出正文不变 |

## 6. 共享文件与全站影响

| 共享文件 / 消费者 | 本次允许变化 | 已验证不变内容 |
| --- | --- | --- |
| strategy-tools-content.json | fire.examples[0..2].inputs | noi、mirr 全部对象；fire summary / scope / items / sources / updatedOn；独立 FIRE glossary 副本 |
| coast-fire-content.json | coast-fire.examples[0..3].inputs | 其余示例字段、问答 items、来源、日期和范围 |
| extended-guides.json（71顶层对象） | roth-ira / investment / savings / investment-fee 的13个叶节点 | 其他67对象及目标ID非批准内容 |
| researched-calculator-content.json（36顶层对象） | roth-ira / investment 的9个叶节点 | 其他34对象及 items / summary / scope / sources / updatedOn |
| long-tail-content.ts / glossary.ts / seo.ts | 无修改 | 问答、日期、术语数据及 Schema 不受 example 文案修改影响 |

505 页正式导出逐页比较：正文变化精确限定为以下六条路径，其余 **499 页正文相同**：

- `/investment-calculator`
- `/savings-calculator`
- `/roth-ira-calculator`
- `/investment-fee-calculator`
- `/coast-fire-calculator`
- `/fire-calculator`

全部 505 页的 Title、Meta、H1、Canonical、Schema、站内链接和 URL 一致。以下文件字节一致：`sitemap.xml`、`sitemap-calculators.xml`、`sitemap-guides.xml`、`sitemap-glossary.xml`、`sitemap-pages.xml`、`robots.txt`、`_redirects`、`_headers`、`ads.txt`、`llms.txt`；全部 CSS 路径及 SHA-256 一致。构建 chunk 的内容哈希可能随文案数据变化，这不表示修改了计算引擎源代码。

Savings / Roth IRA 的 displayTitles 已在静态和水合浏览器中逐一比较，既有顺序不变：

**fire**：Reach a $1 million full FIRE target with monthly investing → Reach a target with no real investment growth → Recognize an already-met sizing target。

**coast-fire**：Invest until age 49, then model a contribution-free path to 65 → Meet the modeled threshold now without new investments → Recognize a plan that reaches the threshold only at retirement → Show an unreached milestone rather than inventing a Coast age。

**roth-ira**：Project ten annual Roth IRA deposits of $6,000 → Separate IRA contributions from investment growth → Compare Roth growth with zero investment return。

**investment**：Investment growth with annual compounding → Reconcile one-year compound growth without deposits → Solve a monthly contribution at zero return → Solve the annual return implied by a target → Find the initial investment needed for a target → Find the first whole month reaching a goal。

**savings**：One year of savings at an illustrative 4% APY → Build savings with monthly deposits and no interest → Save 12,000 in a year with monthly deposits → Reach a savings goal after twelve deposits → Save $15,000 in one year with interest → Reach $15,000 with $200 monthly deposits → Earlier deadline: 36 months → Time needed with USD 400 monthly。

**investment-fee**：One year of a 1% advisor fee → Fund fees already in the quoted return → 0.20% fund fee; no advisor fee → Equivalent return already after fund fees → Compare 0.20% and 0.05% fund fees。

## 7. 完整测试与浏览器回归结果

前后构建均在仓库外独立副本，复制相同依赖；生产构建环境严格为 `SITE_URL=https://www.calculatorfree.io SITE_INDEXABLE=true NEXT_TELEMETRY_DISABLED=1`。构建后置脚本和检查输出只写隔离目录，没有回写真实 Git 工作区。

| 检查 | 结果 | 原始日志 / 证据 |
| --- | --- | --- |
| 修改前 npm run build | 通过，退出码0 | before-build.log |
| 修改后 npm test | 3,996通过；0失败，退出码0 | tests.log |
| 修改后 npm run typecheck | 通过，退出码0 | typecheck.log |
| 修改后 npm run build | 通过，退出码0 | after-build.log |
| python scripts/check-seo-build.py https://www.calculatorfree.io | 通过：505页、4子Sitemap、36,898站内链接、3,195状态链接、212跳转规则 | seo-check.log |
| node scripts/check-adsense-build.mjs | 通过：596 HTML，publisher ca-pub-5145325695425659，嵌入页/错误页排除检查通过 | adsense-check.log |
| 完整typed Result对比 | 29/29精确一致；7整例保留；181模型相等 | data-verification.json |
| 全站导出比较 | 6页正文变化，499页正文一致；505页SEO/链接一致 | export-verification.json |
| 无JavaScript读取 | 6页29例初始HTML文案、顺序及预设链接均存在 | browser-qa.json |
| 四视口布局 / 默认状态 | 24/24通过，无水平文字溢出，默认输入及结果不变 | browser-qa.json |
| 折叠区键盘 | 24/24通过，Enter开、Space关、Tab及Shift+Tab焦点正常 | browser-qa.json |
| 实际Try these inputs操作 | 29/29通过；含6条通过键盘Enter激活 | browser-qa.json |

第 11 节逐字收录 npm test、typecheck、前后 build、SEO、AdSense 及浏览器任务的完整 stdout/stderr 日志，没有只摘录尾部。精确对照和浏览器的详细结构化证据保存在本报告记录的仓库外目录。

### 7.1 24个视口场景

| 页面 | 320px | 390px | 768px | 1440px |
| --- | --- | --- | --- | --- |
| FIRE Calculator | 通过 | 通过 | 通过 | 通过 |
| Coast FIRE Calculator | 通过 | 通过 | 通过 | 通过 |
| Roth IRA Calculator | 通过 | 通过 | 通过 | 通过 |
| Investment Calculator | 通过 | 通过 | 通过 | 通过 |
| Savings Calculator | 通过 | 通过 | 通过 | 通过 |
| Investment Fee Calculator | 通过 | 通过 | 通过 | 通过 |

视口高度统一 844px。每个场景逐一核对修改前后的默认输入、默认结果、元信息、Schema、链接和示例显示顺序；修改后检查全部示例文本和页面宽度，记录控制台/未捕获异常，并截图。无 JavaScript 的 6 页也逐例核对完整输入、步骤和答案。折叠内容存在于 HTML；没有用隐藏或删除内容降低测试范围。

人工查看六页 390px 示例截图及 FIRE 320px 截图，确认金额、百分比和长语句换行；FIRE/Coast 的“停止追加”“目标非退休保证”、Roth 的“年轻投影不等于合格提款”、Savings 的 APY 和 Fee 的计费顺序均可读。移动端返回顶部按钮的已有覆盖单独见第10节，未被“无水平溢出”的测试结果掩盖。

### 7.2 折叠、键盘和29个预设结果

24个场景均验证 summary 可聚焦；Enter 展开，Space 收起，Enter 再展开；Tab 到第一个示例链接，Shift+Tab 返回 summary。每页数据序号0的链接通过 Enter 实际激活，其余案例通过实际点击；每次都验证原 href、mode、可见表单字段恢复及对应指标，FIRE/Coast 的 displayValue 也逐项核对。

| 页面 / 原案例号 | mode | 验证指标 | 浏览器显示 | 恢复字段数 | 操作 |
| --- | --- | --- | --- | --- | --- |
| fire #1 | plan | Portfolio at projection endpoint | $1,003,515.17 | 8 | 键盘Enter |
| fire #2 | plan | FIRE portfolio target | $300,000.00 | 8 | 点击 |
| fire #3 | plan | New investments through endpoint | $0.00 | 8 | 点击 |
| coast-fire #1 | coast | Retirement balance on modeled path | $1,001,701.23 | 9 | 键盘Enter |
| coast-fire #2 | coast | Coast FIRE number today | $385,543.29 | 9 | 点击 |
| coast-fire #3 | coast | Retirement balance on modeled path | $300,000.00 | 9 | 点击 |
| coast-fire #4 | coast | Current gap to Coast threshold | $290,000.00 | 9 | 点击 |
| roth-ira #1 | comparison | Roth IRA balance | $2,000.00 | 7 | 键盘Enter |
| roth-ira #2 | comparison | Roth IRA balance | $96,993.25 | 7 | 点击 |
| roth-ira #3 | comparison | Roth IRA balance | $70,000.00 | 7 | 点击 |
| investment #1 | end | Ending balance | $1,210.00 | 10 | 键盘Enter |
| investment #2 | end | Ending balance | $1,100.00 | 10 | 点击 |
| investment #3 | contribution | Contribute Amount | $100.00 | 10 | 点击 |
| investment #4 | return | Return Rate | 10.0000% | 10 | 点击 |
| investment #5 | starting | Starting Amount | $1,000.00 | 10 | 点击 |
| investment #6 | length | Invest Length | 1 | 9 | 点击 |
| savings #1 | accumulation | Ending balance | $2,200.00 | 13 | 键盘Enter |
| savings #2 | goal-contribution | Required monthly deposit | $1,000.00 | 11 | 点击 |
| savings #3 | goal-time | Months to savings goal | 12 | 10 | 点击 |
| savings #4 | accumulation | Ending balance | $12,843.69 | 13 | 点击 |
| savings #5 | goal-contribution | Required monthly deposit | $376.48 | 11 | 点击 |
| savings #6 | goal-time | Months to savings goal | 21 | 10 | 点击 |
| savings #7 | goal-contribution | Required monthly deposit | $465.38 | 11 | 点击 |
| savings #8 | goal-time | Months to savings goal | 42 | 10 | 点击 |
| investment-fee #1 | impact | Ending balance after modeled fees | $10,890.00 | 7 | 键盘Enter |
| investment-fee #2 | impact | Ending balance after modeled fees | $11,000.00 | 7 | 点击 |
| investment-fee #3 | impact | Balance reduction including lost growth | $2,909.70 | 7 | 点击 |
| investment-fee #4 | impact | Ending balance after modeled fees | $89,461.83 | 7 | 点击 |
| investment-fee #5 | compare | Option B balance advantage | $2,173.01 | 9 | 点击 |

这些显示检查用于真实交互回归；精确数值保证仍来自完整 typed Result 严格深度比较，不以浏览器显示值相同替代。Investment 的五种 mode、Savings 三种任务及 APY、Fee Before/After 和 A/B、Roth 年龄与税率、FIRE/Coast 达标/未达标分支均被覆盖。

## 8. SEO / GEO改进与适用边界

- 以自然美式英语替代 FIRE/Coast/Fee 程序字段列表，明确美元、月末投入、购买力、年回报和比较窗口。
- Roth 输入改为可独立阅读的场景，明确税后贡献与应税账户年度收益税；投影年龄不被包装为免税提款资格。
- Investment 把表单标签清单改为五类求解任务；收益目标保持假设性质。Savings 的输入段直接说明目标、期限和月存款，区分 APY 与名义利率。
- Fee 明确基金费是否已体现在收益率、顾问费在增长后扣除，解释“新增扣费为0”不等于基金无费。
- 未更改 H1 / Title / Description / Canonical / Schema，没有添加关键词段落、金融来源、专业审核或投资保证。新文案仍为原服务器渲染的例子，29例均可在无JS HTML读取。
- 静态可读和通过受控测试不等于 Google 已收录、排名提升或 AI必然引用；本次没有获取 GSC、搜索量、KD、CrUX 或真实投放广告数据。

## 9. 实际Git diff与最终状态

实际源码变更：四个JSON，**29行增加、29行删除**；另新增本报告。原三份未跟踪文件保留，不纳入本次修改。暂存区为空，HEAD/分支保持基线。

```diff
diff --git a/src/lib/coast-fire-content.json b/src/lib/coast-fire-content.json
index 3ff225a..5714499 100644
--- a/src/lib/coast-fire-content.json
+++ b/src/lib/coast-fire-content.json
@@ -17,7 +17,7 @@
           "return": "7",
           "inflation": "2.5"
         },
-        "inputs": "age: 35; retire: 65; balance: 150000; spending: 40000; withdrawal: 4; monthly: 1000; return: 7; inflation: 2.5. All monetary inputs are in today’s USD.",
+        "inputs": "Plan from age 35 to a target retirement age of 65 with $150,000 invested, a $40,000 annual portfolio-funded budget and $1,000 invested at each month end until the Coast threshold is reached. All amounts use today's USD; monthly deposits keep the same purchasing power. Assume a constant 7% nominal annual return after fees, 2.5% inflation and a 4% withdrawal rate for target sizing. Living costs before retirement must be funded separately.",
         "steps": [
           "A $40,000 annual portfolio-funded budget at a 4% withdrawal assumption gives a $1,000,000 target in today’s USD.",
           "Real annual growth = 1.07 / 1.025 − 1 = approximately 4.39024%.",
@@ -44,7 +44,7 @@
           "return": "10",
           "inflation": "0"
         },
-        "inputs": "age: 40; retire: 50; balance: 400000; spending: 40000; withdrawal: 4; monthly: 0; return: 10; inflation: 0. All monetary inputs are in today’s USD.",
+        "inputs": "At age 40, plan for retirement at 50 with $400,000 invested, a $40,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Assume a constant 10% nominal annual return after fees, zero inflation and a 4% withdrawal rate for target sizing. The 10% return is an illustration, not a forecast or guarantee; living costs before age 50 are separate.",
         "steps": [
           "Age 40 to 50 leaves 10 years. The $40,000 budget and 4% withdrawal assumption give a $1,000,000 target.",
           "At an illustrative 10% nominal return and zero inflation, the current threshold is 1,000,000 / 1.10^10 = $385,543.29.",
@@ -70,7 +70,7 @@
           "return": "5",
           "inflation": "5"
         },
-        "inputs": "age: 40; retire: 50; balance: 180000; spending: 12000; withdrawal: 4; monthly: 1000; return: 5; inflation: 5. All monetary inputs are in today’s USD.",
+        "inputs": "At age 40, plan for retirement at 50 with $180,000 invested, a $12,000 annual portfolio-funded budget and $1,000 invested at each month end until the threshold is reached. Use today's USD and deposits with constant purchasing power. Assume a constant 5% nominal annual return after fees, 5% inflation and a 4% withdrawal rate for target sizing; equal return and inflation imply zero real growth.",
         "steps": [
           "A $12,000 annual budget divided by 4% requires $300,000.",
           "Equal 5% nominal return and 5% inflation give zero real growth.",
@@ -96,7 +96,7 @@
           "return": "0",
           "inflation": "0"
         },
-        "inputs": "age: 40; retire: 50; balance: 10000; spending: 12000; withdrawal: 4; monthly: 0; return: 0; inflation: 0. All monetary inputs are in today’s USD.",
+        "inputs": "At age 40, plan for retirement at 50 with $10,000 invested, a $12,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Set the nominal annual return and inflation to 0%, and use a 4% withdrawal assumption to size the target. The search ends at age 50; it does not infer a later Coast age.",
         "steps": [
           "At a $12,000 annual budget and 4% withdrawal input, the target is $300,000.",
           "With zero return, zero inflation and zero new deposits, $10,000 stays $10,000 for the whole 10-year horizon.",
diff --git a/src/lib/extended-guides.json b/src/lib/extended-guides.json
index 6eba734..b5ec220 100644
--- a/src/lib/extended-guides.json
+++ b/src/lib/extended-guides.json
@@ -1055,11 +1055,11 @@
           "tax": "0",
           "inflation": "0"
         },
-        "inputs": "Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.",
+        "inputs": "Project $1,000 (USD) for two years at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set the tax and inflation adjustments to 0%.",
         "steps": [
           "Year one: 1,000 × 1.10 = 1,100. Year two: 1,100 × 1.10 = 1,210. There are no deposits, taxes or inflation adjustments."
         ],
-        "answer": "Ending balance: 1,210 USD.",
+        "answer": "The modeled ending balance is $1,210 (USD), including $210 of growth on the $1,000 starting amount. The constant 10% return is an assumption, not an investment guarantee.",
         "expected": {
           "label": "Ending balance",
           "value": 1210,
@@ -1195,7 +1195,7 @@
           "annual_increase": "0",
           "monthly_increase": "0"
         },
-        "inputs": "Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.",
+        "inputs": "Start with $1,000 (USD) and deposit a fixed $100 at each month end for one year. Assume 0% interest, no separate annual deposit, no annual increase in deposits, and no tax or inflation adjustment.",
         "steps": [
           "Twelve deposits of 100 add 1,200 to the opening 1,000, giving 2,200. Contribution timing does not change a zero-rate result."
         ],
@@ -1275,7 +1275,7 @@
           "annual_increase": 0,
           "monthly_increase": 0
         },
-        "inputs": "Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.",
+        "inputs": "Start with $10,000 (USD) and deposit a fixed $200 at each month end for one year. Assume a constant 4% annual percentage yield (APY), with no separate annual deposits, deposit increases, tax or inflation adjustment. APY already includes compounding; this is an illustration, not a bank rate quote.",
         "steps": [
           "Starting $10,000 grows to $10,400 over one modeled year.",
           "Twelve $200 month-end deposits add $2,400; each earns only after it is deposited."
@@ -1303,7 +1303,7 @@
           "years": 1,
           "months": 0
         },
-        "inputs": "Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.",
+        "inputs": "Find the monthly deposit needed to grow $10,000 to a $15,000 nominal savings goal (USD) in one year. Assume a constant 4% annual percentage yield (APY) and deposits at each month end, with no separate annual deposits, tax or inflation adjustment. The APY is illustrative, not a bank rate quote.",
         "steps": [
           "The starting $10,000 grows to $10,400 at 4% APY.",
           "The remaining $4,600 is funded by month-end deposits and their growth."
@@ -1330,7 +1330,7 @@
           "end": 15000,
           "monthly": 200
         },
-        "inputs": "Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.",
+        "inputs": "Find the first whole month when $10,000 reaches a $15,000 nominal savings goal (USD) with $200 deposited at each month end. Assume a constant 4% annual percentage yield (APY), no separate annual deposits, and no tax or inflation adjustment. The APY is illustrative, not a bank rate quote.",
         "steps": [
           "Starting with $10,000, add $200 at each month end at 4% APY.",
           "The model first reaches $15,000 in month 21. It checks whole months, rather than rounding a fractional estimate down."
@@ -2064,11 +2064,11 @@
           "return": "0",
           "tax": "0"
         },
-        "inputs": "Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.",
+        "inputs": "Project a Roth IRA from age 35 to 36. Start with $1,000 (USD), contribute another $1,000 at year end and assume a 0% annual return. Use the entered contribution rather than the maximum-contribution option. The taxable-account comparison also uses a 0% tax rate; no inflation adjustment is applied.",
         "steps": [
-          "With a zero assumed return over one projection year, opening savings of 1,000 plus a year-end contribution of 1,000 gives 2,000. Contribution eligibility must be checked separately."
+          "With no investment growth, the $1,000 opening balance plus one $1,000 year-end contribution produces a $2,000 balance at age 36. Contribution eligibility is assumed, not checked."
         ],
-        "answer": "Roth IRA balance: 2,000 USD.",
+        "answer": "The projected Roth IRA balance is $2,000 (USD): $1,000 of starting savings plus a $1,000 contribution. This projection does not establish that a withdrawal at age 36 would be qualified or tax-free.",
         "expected": {
           "label": "Roth IRA balance",
           "value": 2000,
@@ -4625,12 +4625,12 @@
           "fund": 0,
           "advisor": 1
         },
-        "inputs": "balance: 10000; deposit: 0; years: 1; rate: 10; basis: Before fund fees; fund: 0; advisor: 1",
+        "inputs": "Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return before fund fees. Set the fund expense ratio to 0% and the annual advisor fee to 1%. The advisor fee is charged after growth; no tax or sales load is modeled.",
         "steps": [
           "Growth produces 10,000 × 1.10 = 11,000.",
           "Advisor fee = 11,000 × 1% = 110; ending balance = 10,890."
         ],
-        "answer": "Ending balance after modeled fees: 10,890",
+        "answer": "The modeled ending balance is $10,890 (USD), after a $110 advisor fee. The 1% fee applies to the $11,000 post-growth balance, not the $10,000 opening investment.",
         "expected": {
           "label": "Ending balance after modeled fees",
           "value": 10890,
@@ -4649,12 +4649,12 @@
           "fund": 1,
           "advisor": 0
         },
-        "inputs": "balance: 10000; deposit: 0; years: 1; rate: 10; basis: After fund fees; fund: 1; advisor: 0",
+        "inputs": "Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return already after fund fees. Enter a 1% fund expense ratio and a 0% advisor fee. Because the return already includes fund fees, the model does not deduct that expense ratio again; no tax or sales load is modeled.",
         "steps": [
           "The entered 10% return is already net of the fund expense ratio.",
           "Do not subtract the fund fee again: 10,000 × 1.10 = 11,000."
         ],
-        "answer": "Ending balance after modeled fees: 11,000",
+        "answer": "The modeled ending balance is $11,000 (USD). Modeled additional fees paid are $0 because the fund expense is already included in the entered return; this does not mean the fund has no fee.",
         "expected": {
           "label": "Ending balance after modeled fees",
           "value": 11000,
diff --git a/src/lib/researched-calculator-content.json b/src/lib/researched-calculator-content.json
index b36e6ed..42c97f3 100644
--- a/src/lib/researched-calculator-content.json
+++ b/src/lib/researched-calculator-content.json
@@ -1910,13 +1910,13 @@
           "return": "6",
           "tax": "22"
         },
-        "inputs": "Age 35 to 45; opening balance $10,000; $6,000 deposited at each year end; maximum-contribution switch off; 6% annual return; taxable comparison rate 22%.",
+        "inputs": "Project from age 35 to 45 with a $10,000 Roth IRA balance and $6,000 in after-tax cash contributed at each year end (USD). Use that contribution rather than the maximum option and assume a constant 6% annual return before inflation. The taxable-account comparison taxes positive returns annually at an assumed 22% rate. Contribution eligibility is assumed; there is no inflation adjustment.",
         "steps": [
           "Opening balance grows for ten years.",
           "The ten annual deposits total $60,000 and grow for different numbers of years.",
           "Roth ending balance = 10,000 × 1.06^10 + 6,000 × (1.06^10 − 1) / 0.06."
         ],
-        "answer": "Modeled Roth balance is $96,993.25, assuming permitted contributions and qualified distributions.",
+        "answer": "The projected Roth IRA balance at age 45 is $96,993.25 (USD), including the $10,000 opening balance and $60,000 in new contributions. The model assumes qualified Roth treatment; it does not determine whether an actual withdrawal at age 45 would qualify.",
         "expected": {
           "label": "Roth IRA balance",
           "value": 96993.2466197139,
@@ -1935,13 +1935,13 @@
           "return": "0",
           "tax": "22"
         },
-        "inputs": "Keep the $10,000 opening balance and ten $6,000 year-end deposits; change the assumed return to 0%.",
+        "inputs": "Project from age 35 to 45 with $10,000 already in the Roth IRA and ten $6,000 year-end contributions from after-tax cash (USD). Use the entered contribution, a 0% annual return and a 22% tax rate for the taxable comparison. No inflation adjustment applies; eligibility is assumed rather than verified.",
         "steps": [
           "New deposits = 6,000 × 10 = 60,000.",
           "With zero growth, opening balance plus deposits = 10,000 + 60,000.",
           "Both modeled account balances are the same because there are no gains to tax in the taxable comparison."
         ],
-        "answer": "Both modeled balances are $70,000; contribution and withdrawal eligibility still require separate checks.",
+        "answer": "Both modeled balances are $70,000 (USD): $10,000 of starting savings plus $60,000 in new deposits, with no investment gains to tax. The age-45 projection does not establish eligibility for a qualified Roth withdrawal.",
         "expected": {
           "label": "Roth IRA balance",
           "value": 70000.0,
@@ -6452,7 +6452,7 @@
           "tax": "0",
           "inflation": "0"
         },
-        "inputs": "Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %. Amounts in USD.",
+        "inputs": "Invest $1,000 (USD) for one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This isolates one year of compound growth.",
         "steps": [
           "Start with $1,000, a 10% nominal rate compounded annually and no contributions.",
           "One-year ending balance = $1,000 × 1.10. Set tax and inflation to zero to isolate growth."
@@ -6479,7 +6479,7 @@
           "inflation": "0",
           "end": "1200"
         },
-        "inputs": "Starting amount: $0; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.",
+        "inputs": "Find the monthly deposit needed to reach $1,200 (USD) in one year, starting from $0. Assume a 0% annual return, no separate annual contribution, and deposits at each month end. Tax and inflation adjustments are both 0%.",
         "steps": [
           "Start at zero, target $1,200 after 12 months, and set annual additions, tax and inflation to zero.",
           "With no investment return, monthly contribution = $1,200 / 12."
@@ -6506,7 +6506,7 @@
           "inflation": "0",
           "end": "1100"
         },
-        "inputs": "Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.",
+        "inputs": "Find the nominal annual return needed for $1,000 to reach $1,100 (USD) in one year with annual compounding. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This solves a hypothetical target; it does not identify an available investment return.",
         "steps": [
           "Start with $1,000 and target $1,100 after one year, with no deposits.",
           "Use annual compounding and zero tax/inflation. Required rate = $1,100 / $1,000 − 1."
@@ -6533,7 +6533,7 @@
           "inflation": "0",
           "end": "1100"
         },
-        "inputs": "Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.",
+        "inputs": "Find the starting investment needed to reach $1,100 (USD) in one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set tax and inflation adjustments to 0%.",
         "steps": [
           "Target $1,100 in one year at 10% with annual compounding and no deposits.",
           "Required starting amount = $1,100 / 1.10."
@@ -6559,7 +6559,7 @@
           "inflation": "0",
           "end": "1200"
         },
-        "inputs": "Starting amount: $0; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $100; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.",
+        "inputs": "Find the first whole month when savings reach $1,200 (USD), starting at $0 and depositing $100 at each month end. Assume a 0% annual return, no separate annual contribution, and no tax or inflation adjustment. The search checks complete months, up to the model's 200-year limit.",
         "steps": [
           "Start at zero and contribute $100 at each month-end, with zero return and no annual addition.",
           "Eleven deposits total $1,100; twelve total $1,200."
diff --git a/src/lib/strategy-tools-content.json b/src/lib/strategy-tools-content.json
index e5f6af4..a8f3558 100644
--- a/src/lib/strategy-tools-content.json
+++ b/src/lib/strategy-tools-content.json
@@ -245,7 +245,7 @@
           "inflation": "2.5",
           "withdrawal": "4"
         },
-        "inputs": "age: 35; max_age: 80; balance: 150000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.",
+        "inputs": "At age 35, start with $150,000 invested and add $2,000 at each month end. All amounts are in today's USD; monthly investments keep the same purchasing power. Fund a $40,000 annual budget using a 4% withdrawal assumption. Assume a constant 7% nominal annual return after fees and 2.5% inflation. Search through age 80 or stop earlier at the full target; the age limit is not a promised retirement date.",
         "steps": [
           "Annual portfolio-funded spending $40,000 / 4% = $1,000,000 in today’s USD.",
           "Exact real return = 1.07 / 1.025 − 1 = approximately 4.39024%. Start with $150,000 and add $2,000 at each month end.",
@@ -271,7 +271,7 @@
           "inflation": "5",
           "withdrawal": "4"
         },
-        "inputs": "age: 40; max_age: 50; balance: 180000; spending: 12000; monthly: 1000; return: 5; inflation: 5; withdrawal: 4.",
+        "inputs": "At age 40, start with $180,000 invested and add $1,000 at each month end in today's USD. Size the target from a $12,000 annual budget and a 4% withdrawal assumption. Use a constant 5% nominal annual return after fees and 5% inflation, so real growth is zero. Search through age 50; monthly investments keep the same purchasing power.",
         "steps": [
           "$12,000 annual budget / 4% = $300,000 target.",
           "Equal 5% nominal return and 5% inflation give zero real growth.",
@@ -297,7 +297,7 @@
           "inflation": "2.5",
           "withdrawal": "4"
         },
-        "inputs": "age: 35; max_age: 80; balance: 1000000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.",
+        "inputs": "At age 35, enter $1,000,000 invested, a $40,000 annual budget and a 4% withdrawal assumption, all in today's USD. Use a constant 7% nominal annual return after fees and 2.5% inflation, with an age-80 search limit. The preset monthly investment is $2,000 in today's dollars, but no new deposits are counted when current assets already meet the full target.",
         "steps": [
           "A $40,000 budget and 4% assumption imply $1,000,000.",
           "Entered current assets already equal $1,000,000.",
```

最终状态核验目标（结束时已逐项确认）：

```text
 M src/lib/coast-fire-content.json
 M src/lib/extended-guides.json
 M src/lib/researched-calculator-content.json
 M src/lib/strategy-tools-content.json
?? SECOND_BATCH_CONTENT_PLAN.md
?? SEO_AUDIT_REPORT.md
?? THIRD_BATCH_CONTENT_IMPLEMENTATION_REPORT.md
?? THIRD_BATCH_CONTENT_PLAN.md
```

未修改原先的 SECOND_BATCH_CONTENT_PLAN.md、SEO_AUDIT_REPORT.md、THIRD_BATCH_CONTENT_PLAN.md，也未修改任何已提交的第一/二批报告。此前三个Commit保留：b47cbed1033d6c9fc827293676b435921c898598、354b88ca620dcbd1f25e3aa8914c0a04c6752254、ce03f1dd49216654dfadc59c8461c2ddf6015ffa。

## 10. 未解决问题、限制与停止状态

1. **既有移动UI问题，未改动：**320px、FIRE页面的特定滚动位置，`.back-to-top` 悬浮按钮会与部分结果文字区域相交。先在本次截图观察到，再用相同视口和相对滚动位置分别读取 before / after，均确认 buttonVisible=true 且 resultTextOverlap=true。不是本批新增CSS或隐藏内容，文本本身未裁切、仍可通过滚动阅读；按“不得修改UI/CSS”的范围保留。证据为 existing-overlay-check.json 与 existing-overlay-before/after-320.png，不声称全页面任何滚动位置都无遮挡。
2. 本次没有部署，正式站点不会自动获得这些未提交文案。测试对象是隔离生产导出和本机Chromium；受控视口不等于全真机/全浏览器或CrUX真实用户结论。
3. 广告检查验证静态加载器、publisher和嵌入/错误页排除；没有重新验证真实广告投放、AdSense审核或动态广告体验。
4. 本次未发现源计划不一致、精确结果变化、其他页面正文变化或测试失败。七个保留案例及前批内容没有连带修改。
5. 独立的 `/glossary/fire-number/` 等非目标术语文案保持；没有扩大为下一批或其他SEO项目。

**本次暂停等待审核，不暂存、提交、推送、合并、部署或开始第四批。**

## 11. 完整测试和构建日志

以下为本次实际执行任务的完整日志；依赖升级提示只是日志原样收录，没有进行任何升级。每段标明原文件字节数和SHA-256以便核对。

### 修改前生产构建

原文件：`/workspace/work/third-batch-content-implementation-20261201/before-build.log`；字节数：14323；SHA-256：`d60e8d233427dd30b787854fe59379021060b62bd07d8d8b10f2fdae0ac6c277`。

```text

> financial-calculators@1.0.0 build
> next build && node --import tsx scripts/build-embeds.mts && node scripts/finalize-static.mjs

▲ Next.js 16.4.2 (Turbopack)
✓ Running next.config.ts took 20ms

  Creating an optimized production build ...
✓ Compiled successfully in 9.4s
  Running TypeScript ...
  Finished TypeScript in 4.3s ...
  Collecting page data using 2 workers ...
  Generating static pages using 2 workers (0/514) ...
  Generating static pages using 2 workers (128/514)
  Generating static pages using 2 workers (256/514)
  Generating static pages using 2 workers (385/514)
✓ Generating static pages using 2 workers (514/514) in 7.1s
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├   /[slug]
│ ├ ● /mortgage-calculator.html
│ ├ ● /amortization-calculator.html
│ ├ ● /mortgage-payoff-calculator.html
│ └ ● [+189 more paths]
├ ○ /embed-resources
├ ○ /glossary
├   /glossary/[term]
│ ├ ● /glossary/merchant-cash-advance
│ ├ ● /glossary/backdoor-roth-ira
│ ├ ● /glossary/return-on-assets
│ └ ● [+140 more paths]
├ ○ /guides
├ ○ /guides/15-vs-30-year-mortgage
├ ○ /guides/2-1-vs-3-2-1-mortgage-buydown
├ ○ /guides/4-percent-rule
├ ○ /guides/401k-vs-roth-ira
├ ○ /guides/50-30-20-rule
├ ○ /guides/72t-sepp-methods-and-rules
├ ○ /guides/annualized-return-vs-total-return
├ ○ /guides/apr-vs-apy
├ ○ /guides/apr-vs-interest-rate
├ ○ /guides/are-mortgage-points-worth-it
├ ○ /guides/are-reinvested-dividends-taxable
├ ○ /guides/arm-vs-fixed-mortgage-rate-caps
├ ○ /guides/assumable-mortgage-cash-gap-and-second-loan
├ ○ /guides/average-daily-balance-posting-dates
├ ○ /guides/backdoor-roth-2026-pro-rata-and-basis
├ ○ /guides/balance-transfer-vs-personal-loan
├ ○ /guides/barista-fire-vs-coast-fire
├ ○ /guides/basic-eps-vs-diluted-eps
├ ○ /guides/basis-points-vs-percentage-points
├ ○ /guides/biweekly-vs-monthly-mortgage-payments
├ ○ /guides/bond-ladder-coupons-and-treasury-bills
├ ○ /guides/bond-price-coupon-and-yield
├ ○ /guides/book-depreciation-methods-and-salvage
├ ○ /guides/brrrr-refinance-cash-flow-analysis
├ ○ /guides/business-line-of-credit-vs-term-loan
├ ○ /guides/cagr-and-annualized-growth
├ ○ /guides/capm-cost-of-equity-and-market-risk-premium
├ ○ /guides/cash-advance-fees-vs-interest
├ ○ /guides/cash-back-vs-points-and-annual-fees
├ ○ /guides/cash-conversion-cycle-vs-operating-cycle
├ ○ /guides/cash-out-refinance-vs-heloc
├ ○ /guides/cash-rebate-vs-low-interest-financing
├ ○ /guides/cash-secured-put-vs-covered-call
├ ○ /guides/cd-ladder
├ ○ /guides/cd-vs-savings-account
├ ○ /guides/coast-fire-inflation-sensitivity
├ ○ /guides/cobra-premium-vs-payroll-deduction
├ ○ /guides/college-costs-and-saving-before-enrollment
├ ○ /guides/compound-interest-with-monthly-contributions
├ ○ /guides/construction-loan-draws-and-interest
├ ○ /guides/covered-call-expiry-profit-and-downside
├ ○ /guides/credit-card-minimum-payment-and-payoff-time
├ ○ /guides/currency-conversion-rate-direction-and-spread
├ ○ /guides/current-ratio-vs-quick-ratio
├ ○ /guides/customer-acquisition-cost-vs-roas
├ ○ /guides/debt-snowball-vs-avalanche
├ ○ /guides/debt-to-equity-definitions-and-capital-changes
├ ○ /guides/discounts-and-sales-commission-bases
├ ○ /guides/dividend-discount-model-vs-dividend-reinvestment
├ ○ /guides/down-payment-and-closing-cost-cash
├ ○ /guides/dpo-credit-purchases-vs-cogs
├ ○ /guides/espp-qualifying-disposition-and-cost-basis
├ ○ /guides/federal-estate-tax-exclusion-and-gifts
├ ○ /guides/federal-income-tax-vs-paycheck-estimate
├ ○ /guides/fha-vs-conventional-loan
├ ○ /guides/grm-vs-cap-rate-gross-rent-and-noi
├ ○ /guides/gross-margin-vs-net-margin
├ ○ /guides/gross-vs-net-burn-rate-and-cash-runway
├ ○ /guides/heloc-vs-home-equity-loan
├ ○ /guides/hourly-to-salary-and-paid-time-off
├ ○ /guides/how-401k-matching-works
├ ○ /guides/how-are-heloc-payments-calculated
├ ○ /guides/how-does-a-1031-exchange-work
├ ○ /guides/how-does-an-hsa-work
├ ○ /guides/how-long-will-retirement-savings-last
├ ○ /guides/how-much-emergency-fund-should-i-have
├ ○ /guides/how-much-house-can-i-afford
├ ○ /guides/how-much-money-do-i-need-to-retire
├ ○ /guides/how-much-to-budget-for-home-maintenance
├ ○ /guides/how-soon-can-you-refinance-a-mortgage
├ ○ /guides/how-to-calculate-annuity-future-value
├ ○ /guides/how-to-calculate-annuity-payouts
├ ○ /guides/how-to-calculate-auto-lease-payments
├ ○ /guides/how-to-calculate-auto-loan-payments
├ ○ /guides/how-to-calculate-average-stock-price
├ ○ /guides/how-to-calculate-boat-loan-payments
├ ○ /guides/how-to-calculate-break-even-point
├ ○ /guides/how-to-calculate-business-loan-payments
├ ○ /guides/how-to-calculate-cap-rate
├ ○ /guides/how-to-calculate-capital-gains-tax
├ ○ /guides/how-to-calculate-cash-on-cash-return
├ ○ /guides/how-to-calculate-cd-early-withdrawal-penalty
├ ○ /guides/how-to-calculate-coast-fire
├ ○ /guides/how-to-calculate-credit-utilization
├ ○ /guides/how-to-calculate-debt-avalanche
├ ○ /guides/how-to-calculate-debt-snowball
├ ○ /guides/how-to-calculate-debt-to-income-ratio
├ ○ /guides/how-to-calculate-ebitda-and-margin
├ ○ /guides/how-to-calculate-fha-loan-payments
├ ○ /guides/how-to-calculate-future-value
├ ○ /guides/how-to-calculate-home-equity-loan-payments
├ ○ /guides/how-to-calculate-house-flipping-profit
├ ○ /guides/how-to-calculate-inventory-turnover
├ ○ /guides/how-to-calculate-irr
├ ○ /guides/how-to-calculate-landed-cost
├ ○ /guides/how-to-calculate-mirr
├ ○ /guides/how-to-calculate-monthly-budget
├ ○ /guides/how-to-calculate-monthly-mortgage-payment
├ ○ /guides/how-to-calculate-net-operating-income
├ ○ /guides/how-to-calculate-personal-loan-payments
├ ○ /guides/how-to-calculate-pmi-and-cancellation
├ ○ /guides/how-to-calculate-present-value
├ ○ /guides/how-to-calculate-rent-affordability
├ ○ /guides/how-to-calculate-rental-property-cash-flow
├ ○ /guides/how-to-calculate-rental-vacancy-rate
├ ○ /guides/how-to-calculate-rmd
├ ○ /guides/how-to-calculate-roi
├ ○ /guides/how-to-calculate-savings-goal
├ ○ /guides/how-to-calculate-seller-financing
├ ○ /guides/how-to-calculate-simple-interest
├ ○ /guides/how-to-calculate-stock-profit
├ ○ /guides/how-to-calculate-student-loan-payments
├ ○ /guides/how-to-calculate-va-loan-payments
├ ○ /guides/how-to-calculate-wacc
├ ○ /guides/how-to-compare-debt-consolidation-loans
├ ○ /guides/how-to-compare-social-security-claiming-ages
├ ○ /guides/how-to-prorate-rent-by-days
├ ○ /guides/how-to-read-amortization-and-loan-payments
├ ○ /guides/hsa-vs-fsa
├ ○ /guides/inflation-and-real-investment-return
├ ○ /guides/interest-coverage-vs-dscr
├ ○ /guides/invoice-factoring-fees-and-reserve
├ ○ /guides/irr-vs-npv
├ ○ /guides/is-refinancing-worth-it
├ ○ /guides/lease-payment-and-residual-value
├ ○ /guides/leasing-vs-buying-a-car
├ ○ /guides/lump-sum-vs-dollar-cost-averaging
├ ○ /guides/macaulay-vs-modified-duration
├ ○ /guides/margin-vs-markup
├ ○ /guides/marriage-tax-penalty-or-bonus
├ ○ /guides/medicare-irmaa-magi-and-premium-years
├ ○ /guides/merchant-cash-advance-factor-rate-and-cash-flow-cost
├ ○ /guides/mortgage-recast-vs-refinance
├ ○ /guides/mutual-fund-fees-and-investment-costs
├ ○ /guides/nnn-vs-gross-lease-cost
├ ○ /guides/operating-cash-flow-vs-net-income
├ ○ /guides/option-theoretical-value-vs-expiration-payoff
├ ○ /guides/pay-off-car-loan-early
├ ○ /guides/pay-off-mortgage-or-invest
├ ○ /guides/pension-lump-sum-vs-monthly-payments
├ ○ /guides/profitability-index-vs-npv
├ ○ /guides/rebalance-with-contributions-vs-selling
├ ○ /guides/receivables-turnover-vs-dso
├ ○ /guides/rent-vs-buy-a-house
├ ○ /guides/return-on-assets-average-balance-and-margin
├ ○ /guides/roas-profit-margin-analysis
├ ○ /guides/roe-dupont-analysis
├ ○ /guides/roic-vs-roe-roi-and-wacc
├ ○ /guides/roth-conversion-ladder
├ ○ /guides/roth-conversion-taxes
├ ○ /guides/roth-ira-vs-traditional-ira
├ ○ /guides/roth-vs-traditional-401k
├ ○ /guides/rsu-withholding-and-sale-cost-basis
├ ○ /guides/sba-7a-vs-504-loan-payments
├ ○ /guides/self-employment-tax-net-profit-and-wages
├ ○ /guides/sharpe-ratio-vs-total-return
├ ○ /guides/should-i-pay-off-debt-or-save
├ ○ /guides/should-you-reinvest-dividends
├ ○ /guides/simple-and-discounted-payback
├ ○ /guides/simple-interest-vs-compound-interest
├ ○ /guides/sortino-vs-sharpe-target-and-downside
├ ○ /guides/stock-split-vs-reverse-stock-split
├ ○ /guides/sustainable-growth-rate-vs-actual-growth
├ ○ /guides/tax-equivalent-yield-and-after-tax-income
├ ○ /guides/tax-inclusive-prices-sales-tax-and-vat
├ ○ /guides/treasury-bill-discount-vs-investment-yield
├ ○ /guides/what-is-house-hacking
├ ○ /robots.txt
├ ○ /sitemap-calculators.xml
├ ○ /sitemap-glossary.xml
├ ○ /sitemap-guides.xml
├ ○ /sitemap-pages.xml
└ ○ /sitemap.xml


○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)

Built 88 ad-free, noindex embed documents with shared browser calculation models.
Prepared 192 static .html routes.
Prepared glossary directory documents.
Prepared guides directory documents.
AdSense coverage: {
  passed: true,
  htmlPages: 596,
  publisher: 'ca-pub-5145325695425659',
  adFreeEmbedPages: [
    'embed/401k-calculator/index.html',
    'embed/amortization-calculator/index.html',
    'embed/apr-calculator/index.html',
    'embed/auto-loan-calculator/index.html',
    'embed/average-return-calculator/index.html',
    'embed/barista-fire-calculator/index.html',
    'embed/biweekly-mortgage-calculator/index.html',
    'embed/bond-calculator/index.html',
    'embed/break-even-calculator/index.html',
    'embed/brrrr-calculator/index.html',
    'embed/budget-calculator/index.html',
    'embed/business-loan-calculator/index.html',
    'embed/cagr-calculator/index.html',
    'embed/cap-rate-calculator/index.html',
    'embed/cash-on-cash-return-calculator/index.html',
    'embed/cd-calculator/index.html',
    'embed/coast-fire-calculator/index.html',
    'embed/commission-calculator/index.html',
    'embed/compound-interest-calculator/index.html',
    'embed/covered-call-calculator/index.html',
    'embed/credit-card-minimum-payment-calculator/index.html',
    'embed/current-ratio-calculator/index.html',
    'embed/debt-avalanche-calculator/index.html',
    'embed/debt-consolidation-calculator/index.html',
    'embed/debt-ratio-calculator/index.html',
    'embed/debt-snowball-calculator/index.html',
    'embed/depreciation-calculator/index.html',
    'embed/discount-calculator/index.html',
    'embed/discount-points-calculator/index.html',
    'embed/down-payment-calculator/index.html',
    'embed/drip-calculator/index.html',
    'embed/emergency-fund-calculator/index.html',
    'embed/fat-fire-calculator/index.html',
    'embed/fha-loan-calculator/index.html',
    'embed/finance-calculator/index.html',
    'embed/fire-calculator/index.html',
    'embed/fix-and-flip-calculator/index.html',
    'embed/future-value-calculator/index.html',
    'embed/heloc-calculator/index.html',
    'embed/home-equity-loan-calculator/index.html',
    'embed/house-affordability-calculator/index.html',
    'embed/house-hacking-calculator/index.html',
    'embed/hsa-calculator/index.html',
    'embed/inflation-calculator/index.html',
    'embed/interest-calculator/index.html',
    'embed/interest-rate-calculator/index.html',
    'embed/investment-calculator/index.html',
    'embed/investment-fee-calculator/index.html',
    'embed/irr-calculator/index.html',
    'embed/landed-cost-calculator/index.html',
    'embed/lean-fire-calculator/index.html',
    'embed/margin-calculator/index.html',
    'embed/markup-calculator/index.html',
    'embed/mirr-calculator/index.html',
    'embed/mortgage-calculator/index.html',
    'embed/mortgage-payoff-calculator/index.html',
    'embed/mortgage-recast-calculator/index.html',
    'embed/multiple-credit-card-payoff-calculator/index.html',
    'embed/mutual-fund-calculator/index.html',
    'embed/noi-calculator/index.html',
    'embed/pay-off-mortgage-vs-invest-calculator/index.html',
    'embed/payback-period-calculator/index.html',
    'embed/personal-loan-calculator/index.html',
    'embed/pmi-calculator/index.html',
    'embed/present-value-calculator/index.html',
    'embed/quick-ratio-calculator/index.html',
    'embed/real-return-calculator/index.html',
    'embed/refinance-calculator/index.html',
    'embed/rent-affordability-calculator/index.html',
    'embed/rent-vs-buy-calculator/index.html',
    'embed/rental-property-calculator/index.html',
    'embed/retirement-calculator/index.html',
    'embed/rmd-calculator/index.html',
    'embed/roas-calculator/index.html',
    'embed/roi-calculator/index.html',
    'embed/roth-conversion-ladder-calculator/index.html',
    'embed/salary-calculator/index.html',
    'embed/sales-tax-calculator/index.html',
    'embed/savings-calculator/index.html',
    'embed/self-employment-tax-calculator/index.html',
    'embed/seller-financing-calculator/index.html',
    'embed/simple-interest-calculator/index.html',
    'embed/single-credit-card-payoff-calculator/index.html',
    'embed/stock-average-calculator/index.html',
    'embed/stock-profit-calculator/index.html',
    'embed/tax-equivalent-yield-calculator/index.html',
    'embed/treasury-bill-calculator/index.html',
    'embed/va-mortgage-calculator/index.html'
  ],
  adFreeErrorPages: [ '404.html', '_not-found.html' ]
}
Public export domain check passed (2745 text assets).
npm notice
npm notice New major version of npm available! 11.9.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 修改后npm test（全部3996项）

原文件：`/workspace/work/third-batch-content-implementation-20261201/tests.log`；字节数：359346；SHA-256：`8b7059daa92948b85da0a43b6183accedd1906d90b43207442f5cea64e1bed2b`。

```text

> financial-calculators@1.0.0 test
> node --import tsx --test --test-isolation=none tests/*.test.ts

✔ AdSense check accepts one asynchronous loader in the head (19.70668ms)
✔ Serialized or inline ad references do not satisfy AdSense coverage (2.695049ms)
✔ AdSense check rejects duplicate loaders and another publisher (0.509273ms)
✔ AdSense check preserves the approved source and nonblocking head placement (0.677656ms)
✔ New nested HTML pages are included automatically in the build gate (38.514394ms)
✔ Only approved embed paths may omit ads; ordinary and unexpected embed pages still need them (7.667379ms)
✔ Error exports remove advertising before load and hydration while preserving page content (0.862292ms)
✔ Explicit error documents must be ad-free and noindex; content pages still require ads (2.978934ms)
✔ Audit: retirement annual plan is distinct from annual total of monthly deposits (0.958666ms)
✔ Audit: first-year retirement income is not inflated before first withdrawal (0.922212ms)
✔ Audit: first monthly retirement withdrawal has no premature inflation increase (0.410715ms)
✔ Audit: zero-duration growth and already-met investment target require no waiting (0.581431ms)
✔ Audit: exact-month investment target avoids an extra month and ignores stale month input (0.421922ms)
✔ Audit: IRR finds a repeated root and two close roots with no grid endpoint sign change (8.2615ms)
✔ Audit: RMD refuses pre-2022 tables and cannot project negative distributions (0.769623ms)
✔ Audit: observed original annuity schedule independently reproduces year-one and year-ten balances (0.457356ms)
✔ Audit: 120 independent loan/compound cases conserve balances and reproduce direct iteration (4.487224ms)
✔ Audit: ordinary self-employment earnings below $400 owe no SE tax (1.66177ms)
✔ Audit: MFS qualified vehicle interest is allowed by Schedule 1-A Part IV (0.390756ms)
✔ Audit: published SALT worksheet halves the final MFS limit; tips phaseout rounds down (0.619048ms)
✔ Independent auto / personal / student scenario: 60 months, financed tax and fees (1.132808ms)
✔ Independent auto / personal / student scenario: 72 months, financed tax and fees (0.428953ms)
✔ Independent auto / personal / student scenario: 60 months, tax and fees upfront (0.324236ms)
✔ Independent auto / personal / student scenario: USD 8,000 trade, USD 11,000 owed (0.186019ms)
✔ Independent auto / personal / student scenario: USD 8,000 down payment (0.268622ms)
✔ Independent auto / personal / student scenario: Same trade debt, no tax credit (0.198097ms)
✔ Independent auto / personal / student scenario: Solve price from a USD 600 budget (0.254542ms)
✔ Independent auto / personal / student scenario: 36 months, no origination fee (0.336484ms)
✔ Independent auto / personal / student scenario: 36 months, fee deducted (0.335903ms)
✔ Independent auto / personal / student scenario: 36 months, fee financed (0.788031ms)
✔ Independent auto / personal / student scenario: 60 months, fee deducted (0.160761ms)
✔ Independent auto / personal / student scenario: 36 months, fee paid upfront (0.124016ms)
✔ Independent auto / personal / student scenario: Deducted fee + USD 20 monthly insurance (0.301112ms)
✔ Independent auto / personal / student scenario: 10-year fixed monthly schedule (0.32046ms)
✔ Independent auto / personal / student scenario: 20-year term, same balance and rate (0.229424ms)
✔ Independent auto / personal / student scenario: 10-year contract + USD 100 monthly (0.205477ms)
✔ Independent auto / personal / student scenario: 10-year contract + USD 200 monthly (0.128202ms)
✔ Independent auto / personal / student scenario: 10-year contract + USD 1,200 each year (0.133029ms)
✔ Independent auto / personal / student scenario: 10-year contract + USD 1,200 in month 1 (0.161121ms)
✔ Nine task presets and nineteen scenarios restore complete executable inputs (2.783882ms)
✔ Upfront fee net cash and recurring insurance retain distinct schedule meanings (0.114691ms)
✔ Manual trade tax changes do not erase debt; reverse price respects its payment budget (0.108773ms)
✔ Annual and one-time student extras have different timing from monthly extras (0.110015ms)
✔ PMI card: 360 months / 85% LTV / 760+ (0.188332ms)
✔ PMI card: 360 months / 85% LTV / 740-759 (0.099319ms)
✔ PMI card: 360 months / 85% LTV / 720-739 (0.04656ms)
✔ PMI card: 360 months / 85% LTV / 700-719 (0.038107ms)
✔ PMI card: 360 months / 85% LTV / 680-699 (0.045138ms)
✔ PMI card: 360 months / 85% LTV / 660-679 (0.057296ms)
✔ PMI card: 360 months / 85% LTV / 640-659 (0.037306ms)
✔ PMI card: 360 months / 85% LTV / 620-639 (0.144736ms)
✔ PMI card: 360 months / 90% LTV / 760+ (0.057126ms)
✔ PMI card: 360 months / 90% LTV / 740-759 (0.047101ms)
✔ PMI card: 360 months / 90% LTV / 720-739 (0.038848ms)
✔ PMI card: 360 months / 90% LTV / 700-719 (0.042704ms)
✔ PMI card: 360 months / 90% LTV / 680-699 (0.032549ms)
✔ PMI card: 360 months / 90% LTV / 660-679 (0.034582ms)
✔ PMI card: 360 months / 90% LTV / 640-659 (0.03337ms)
✔ PMI card: 360 months / 90% LTV / 620-639 (0.03329ms)
✔ PMI card: 360 months / 95% LTV / 760+ (0.027582ms)
✔ PMI card: 360 months / 95% LTV / 740-759 (0.038908ms)
✔ PMI card: 360 months / 95% LTV / 720-739 (0.031427ms)
✔ PMI card: 360 months / 95% LTV / 700-719 (0.030305ms)
✔ PMI card: 360 months / 95% LTV / 680-699 (0.028943ms)
✔ PMI card: 360 months / 95% LTV / 660-679 (0.052118ms)
✔ PMI card: 360 months / 95% LTV / 640-659 (0.036445ms)
✔ PMI card: 360 months / 95% LTV / 620-639 (0.029404ms)
✔ PMI card: 360 months / 97% LTV / 760+ (0.030095ms)
✔ PMI card: 360 months / 97% LTV / 740-759 (0.042744ms)
✔ PMI card: 360 months / 97% LTV / 720-739 (0.031197ms)
✔ PMI card: 360 months / 97% LTV / 700-719 (0.183014ms)
✔ PMI card: 360 months / 97% LTV / 680-699 (0.043255ms)
✔ PMI card: 360 months / 97% LTV / 660-679 (0.128392ms)
✔ PMI card: 360 months / 97% LTV / 640-659 (0.042424ms)
✔ PMI card: 360 months / 97% LTV / 620-639 (0.030566ms)
✔ PMI card: 240 months / 85% LTV / 760+ (0.036625ms)
✔ PMI card: 240 months / 85% LTV / 740-759 (0.030876ms)
✔ PMI card: 240 months / 85% LTV / 720-739 (0.030405ms)
✔ PMI card: 240 months / 85% LTV / 700-719 (0.029915ms)
✔ PMI card: 240 months / 85% LTV / 680-699 (0.043044ms)
✔ PMI card: 240 months / 85% LTV / 660-679 (0.034562ms)
✔ PMI card: 240 months / 85% LTV / 640-659 (0.031357ms)
✔ PMI card: 240 months / 85% LTV / 620-639 (0.03312ms)
✔ PMI card: 240 months / 90% LTV / 760+ (0.028703ms)
✔ PMI card: 240 months / 90% LTV / 740-759 (0.057116ms)
✔ PMI card: 240 months / 90% LTV / 720-739 (0.050726ms)
✔ PMI card: 240 months / 90% LTV / 700-719 (0.030636ms)
✔ PMI card: 240 months / 90% LTV / 680-699 (0.030886ms)
✔ PMI card: 240 months / 90% LTV / 660-679 (0.052419ms)
✔ PMI card: 240 months / 90% LTV / 640-659 (0.036635ms)
✔ PMI card: 240 months / 90% LTV / 620-639 (0.030947ms)
✔ PMI card: 240 months / 95% LTV / 760+ (0.049474ms)
✔ PMI card: 240 months / 95% LTV / 740-759 (0.045438ms)
✔ PMI card: 240 months / 95% LTV / 720-739 (0.03328ms)
✔ PMI card: 240 months / 95% LTV / 700-719 (0.030256ms)
✔ PMI card: 240 months / 95% LTV / 680-699 (0.031056ms)
✔ PMI card: 240 months / 95% LTV / 660-679 (0.030085ms)
✔ PMI card: 240 months / 95% LTV / 640-659 (0.030346ms)
✔ PMI card: 240 months / 95% LTV / 620-639 (0.028222ms)
✔ PMI card: 240 months / 97% LTV / 760+ (0.030005ms)
✔ PMI card: 240 months / 97% LTV / 740-759 (0.041752ms)
✔ PMI card: 240 months / 97% LTV / 720-739 (0.05339ms)
✔ PMI card: 240 months / 97% LTV / 700-719 (0.034542ms)
✔ PMI card: 240 months / 97% LTV / 680-699 (0.030806ms)
✔ PMI card: 240 months / 97% LTV / 660-679 (0.061202ms)
✔ PMI card: 240 months / 97% LTV / 640-659 (0.042804ms)
✔ PMI card: 240 months / 97% LTV / 620-639 (0.053741ms)
✔ Automatic PMI has a dated primary-source card and independently verified coverage basis (0.153169ms)
✔ PMI boundaries include exact 80,85,90,95,97 LTV and 20-year term (0.147181ms)
✔ Unsupported automatic PMI inputs fail clearly instead of inventing a rate (0.172548ms)
✔ 4% and 15% down automatically change both PMI rate and original loan basis (8.331455ms)
✔ Credit score and term affect the estimate without changing entered mortgage interest (10.138542ms)
✔ At least 20% original-value equity gives zero automatic PMI; a lower purchase appraisal is respected (7.271246ms)
✔ Constant renewals use original principal and reduce the rate after month 120 (22.278104ms)
✔ Requested cancellation, extra principal and monthly/yearly PMI reconcile without double counting (3.365593ms)
✔ Automatic ignores hidden manual values; Manual ignores the hidden credit range (3.071192ms)
✔ No PMI controls are active in the biweekly principal-and-interest comparison (1.72208ms)
✔ Automatic and manual field visibility follows the active contract (0.266039ms)
✔ Legacy quote links preserve manual amounts, durations and explicit zero insurance (2.20272ms)
✔ New shared links and lazy calculations preserve automatic assumptions and manual quotes (10.703629ms)
✔ Automatic estimates state credit and quote assumptions prominently and keep FHA/VA separate (3.511373ms)
✔ Barista dated zero-growth bridge includes income-free years and terminal assets (1.305056ms)
✔ Barista full income coverage uses no withdrawals; surplus is not invested (0.665958ms)
✔ Barista no income and immediate income stop are equivalent (0.456555ms)
✔ Barista backward valuation agrees with independent annuity PV and exact funding (0.482343ms)
✔ Barista accumulation is month-end and deposits stop at the transition (0.301301ms)
✔ Barista accumulation matches independent FV and preserves annual cash conservation (0.397756ms)
✔ Barista exact inflation conversion and negative real returns remain finite (0.470385ms)
✔ Barista exhausted assets expose unpaid costs without inventing debt (0.264806ms)
✔ Barista validates dates, amounts, rates and unsupported magnitudes (0.709093ms)
✔ Barista higher income decreases bridge requirement; terminal target is retained (0.240961ms)
✔ Barista client lazy engine, worked cases and trend match computed rows (1.18125ms)
✔ Barista one canonical tool connects category, sources, schema and support pages (2.345185ms)
✔ Calculator breadcrumbs preserve a real category parent and the actual current title (0.149243ms)
✔ All seven category directories have one ancestor, including the catalog real-estate directory (1.579798ms)
✔ Calculator structured data uses the same labels and canonical destinations as navigation (7.845396ms)
✔ Information pages include their current names, while the main directory has no false parent (0.182694ms)
✔ No public origin or single-item path produces invented breadcrumb schema (0.091097ms)
✔ Browser support notice: XR iOS14.4.2 (1.312487ms)
✔ Browser support notice: iOS16.3 (0.647731ms)
✔ Browser support notice: iOS16.4 boundary (0.696294ms)
✔ Browser support notice: iOS18 (0.591607ms)
✔ Browser support notice: Chrome iOS uses OS engine (0.571386ms)
✔ Browser support notice: desktop Safari15 (0.667651ms)
✔ Browser support notice: desktop Safari16.4 (0.471797ms)
✔ Browser support notice: Chrome110 (0.528913ms)
✔ Browser support notice: Chrome111 (0.515833ms)
✔ Browser support notice: Edge current (0.476024ms)
✔ Browser support notice: Firefox110 (0.512899ms)
✔ Browser support notice: Firefox111 (0.72064ms)
✔ Browser support notice: Android Chrome (0.471706ms)
✔ Browser support notice: unknown crawler (0.421782ms)
✔ Upgrade notice has an ES5 script and waits for server-rendered markup (6.861702ms)
✔ BRRRR independently reconciles a purchase, refinance and zero-rate payment (0.869653ms)
✔ BRRRR acquisition interest and points are cash costs, not capitalized principal (0.212718ms)
✔ BRRRR closing fees are subtracted once and cancel out of all-in-minus-new-debt identity (0.263224ms)
✔ BRRRR negative proceeds require additional cash rather than counting cash recovered (0.201452ms)
✔ BRRRR zero and negative cash bases have no fabricated infinite percentage (0.348633ms)
✔ BRRRR cash purchase has no acquisition interest or points, and rent is not applied during hold (0.192249ms)
✔ BRRRR zero hold charges neither time-based cost nor interest but retains upfront points (0.172438ms)
✔ BRRRR reserves reduce cash flow but not NOI; other income is not reduced by rent vacancy (0.143004ms)
✔ BRRRR no refinance debt has no P&I or invented coverage ratio (0.131397ms)
✔ BRRRR sensitivity changes just ARV or rate and matches the entered baseline (0.268863ms)
✔ BRRRR validation rejects invalid funding, dates and amounts; whole-month terms are accepted (0.947821ms)
✔ BRRRR no initial cash and no retained cash leave both ratios explicitly undefined (0.218488ms)
✔ BRRRR lazy client calculation and reproducible content examples match the engine (0.623174ms)
✔ BRRRR has one canonical tool, contextual links, grouped workspace and no invented ratings (1.541921ms)
✔ BRRRR sub-cent retained cash is not shown as zero alongside an enormous yield (0.3536ms)
✔ 2026 ordinary tax and payroll independent fixture (0.299649ms)
✔ 2025 joint bracket uses 96,950 boundary (0.211797ms)
✔ capital losses are capped and cross-netted before preferential taxation (0.277325ms)
✔ 2026 senior deduction phaseout independently (0.151417ms)
✔ OBBBA phaseout floor/ceil boundary (0.170986ms)
✔ 2026 dependent-care phaseouts and earned-income ceiling (0.155033ms)
✔ education credits respect phaseout, annual LLC maximum, and selected refundable eligibility (0.175393ms)
✔ zero interest and full early payoff cap final payment (0.309534ms)
✔ vehicle inverse price produces the same forward payment (0.355523ms)
✔ lease payment/rate roundtrip (0.29358ms)
✔ partial year sum-of-years splits service years consistently (0.256254ms)
✔ zero saving, impossible IRR and invalid percentage handling (0.662002ms)
✔ offline saved rates preserve dated reference direction without network access (0.220911ms)
✔ mortgage cost units and independent growth (1.822852ms)
✔ HELOC zero-fee APR preserves nominal loan rate (1.558356ms)
✔ annual and monthly savings increases are independent (0.285688ms)
✔ simple interest supports explicit monthly units (0.166159ms)
✔ dollar and percentage coupons price the same bond (0.376965ms)
✔ regression: annual and weekly salary inputs are already holiday-adjusted (0.430125ms)
✔ regression: 2025 joint student-interest phaseout ends at 200,000 (0.149895ms)
✔ regression: 401k deferral does not reduce Additional Medicare wages (0.359889ms)
✔ regression: senior deduction is added back for AMT (0.095272ms)
✔ regression: IRA maximum contributions use an equivalent after-tax Roth basis (0.22696ms)
✔ regression: IRA pre-tax initial balance is converted for alternatives (0.13333ms)
✔ regression: employer match is based on actual capped employee contribution (0.68753ms)
✔ regression: RMD projection grows starting balance before year-end withdrawal (0.131877ms)
✔ regression: LTV-based PMI does not expire under unrelated duration control (1.451605ms)
✔ regression: first-month total includes effective extra principal (0.86751ms)
✔ 401k annual iteration sums changing salaries and adds contributions at year end (0.402063ms)
✔ 401k annual caps follow starting age and no contributions after retirement (0.354931ms)
✔ 401k contribution summary includes starting balance once without future returns or employer match (0.425357ms)
✔ ROAS reports revenue multiple and percentage without calling the remainder profit (0.440369ms)
✔ Contribution break-even is reciprocal margin, not markup or net profit (0.291988ms)
✔ Target margin algebra conserves scenario contribution and ad spend (0.378367ms)
✔ Landed costs reconcile every entered amount and allocate the invoice total once (0.422543ms)
✔ Quick ratio components and exclusions agree without retaining prepaid assets (0.370746ms)
✔ Current ratio totals and components preserve working capital and negative differences (0.698827ms)
✔ Every new mode rejects blank, nonfinite, negative and unsupported numeric range (0.925927ms)
✔ Business tool coverage: inventory-turnover (2.681448ms)
✔ Independent business worked example: inventory-turnover/Annual turnover from opening and closing stock (0.300891ms)
✔ Independent business worked example: inventory-turnover/Four turns in a quarter are not four turns in a year (0.226599ms)
✔ Independent business worked example: inventory-turnover/Average stock implied by a chosen target (0.146349ms)
✔ Independent business worked example: inventory-turnover/Zero COGS does not produce a finite holding time (0.089845ms)
✔ Business lazy client and sharing: inventory-turnover/ratio (1.452347ms)
✔ Business lazy client and sharing: inventory-turnover/average (0.46718ms)
✔ Business lazy client and sharing: inventory-turnover/target (0.358187ms)
✔ Business tool coverage: sba-loan (2.287718ms)
✔ Independent business worked example: sba-loan/FY2027 standard fee and usable proceeds (0.955382ms)
✔ Independent business worked example: sba-loan/Use a lender-confirmed waived fee without inferring relief (0.151918ms)
✔ Independent business worked example: sba-loan/A 504 bank maturity creates an additional principal payment (0.50083ms)
✔ Independent business worked example: sba-loan/CDC-financed fees and a recurring fee are counted once (0.327631ms)
✔ Business lazy client and sharing: sba-loan/7a (1.19443ms)
✔ Business lazy client and sharing: sba-loan/504 (1.028762ms)
✔ Business articles, CSV tables and terms have real static routes (0.502402ms)
✔ Inventory annual and quarterly periods use the correct denominators (0.201382ms)
✔ Inventory known average can differ from two-point stock (0.147942ms)
✔ Inventory zero denominators remain explicitly undefined (0.150215ms)
✔ Inventory target difference can be positive or negative without a cash-savings claim (0.155293ms)
✔ Inventory invalid ratio input {"cogs":-1} (0.102364ms)
✔ Inventory invalid ratio input {"opening":-1} (0.055373ms)
✔ Inventory invalid ratio input {"days":0} (0.052098ms)
✔ Inventory invalid ratio input {"days":1.5} (0.054161ms)
✔ Inventory invalid ratio input {"days":3661} (0.050977ms)
✔ Inventory invalid target {"cogs":0} (0.075793ms)
✔ Inventory invalid target {"target":0} (0.062484ms)
✔ Inventory invalid target {"target":-1} (0.052609ms)
✔ Inventory invalid target {"average":-1} (0.04643ms)
✔ FY2027 independent fee boundary 150000/120 (0.097727ms)
✔ FY2027 independent fee boundary 150000.01/120 (0.054632ms)
✔ FY2027 independent fee boundary 700000/120 (0.038247ms)
✔ FY2027 independent fee boundary 700000.01/120 (0.127531ms)
✔ FY2027 independent fee boundary 2000000/120 (0.05363ms)
✔ FY2027 independent fee boundary 5000000/300 (0.061752ms)
✔ FY2027 independent fee boundary 150000/12 (0.044647ms)
✔ FY2027 independent fee boundary 250000/12 (0.037656ms)
✔ FY2027 date boundary 2026-10-01 (0.059379ms)
✔ FY2027 date boundary 2027-09-30 (0.139389ms)
✔ Reject unsupported automatic approval 2026-09-30 (0.130416ms)
✔ Reject unsupported automatic approval 2027-10-01 (0.049704ms)
✔ Reject unsupported automatic approval 2027-02-30 (0.04018ms)
✔ Reject unsupported automatic approval 2026-1-01 (0.032578ms)
✔ Reject unsupported automatic approval  (0.030426ms)
✔ Reject invalid direct fee inputs 0/120 (0.068382ms)
✔ Reject invalid direct fee inputs 5000001/120 (0.135714ms)
✔ Reject invalid direct fee inputs 250000/0 (0.122444ms)
✔ Reject invalid direct fee inputs 250000/12.5 (0.048002ms)
✔ Reject invalid direct fee inputs 250000/301 (0.116374ms)
✔ Reject invalid direct fee inputs Infinity/120 (0.121502ms)
✔ 7(a) monthly payment and interest match independent Decimal annuity (0.297996ms)
✔ 7(a) gross approval is not increased when included fees are deducted (0.251688ms)
✔ 7(a) manual fees ignore hidden automatic fields, including unsupported date and scope (0.190646ms)
✔ 7(a) automatic fees ignore hidden manual data and reject unsupported cases (0.255403ms)
✔ 7(a) invalid inputs {"gross":0} (0.089014ms)
✔ 7(a) invalid inputs {"gross":5000001} (0.052538ms)
✔ 7(a) invalid inputs {"months":12.5} (0.063996ms)
✔ 7(a) invalid inputs {"other_fees":250000} (0.074762ms)
✔ 7(a) invalid inputs {"rate":-1} (0.054281ms)
✔ 504 note rates, interest and bank maturity match independent Decimal closed form (0.264026ms)
✔ 504 zero-rate fee financing reconciles project cash without double counting (0.189784ms)
✔ 504 upfront CDC fees change initial cash and principal, not zero-rate fee total (0.179279ms)
✔ 504 CDC fees stop after its term when the bank term is longer (0.2467ms)
✔ 504 invalid structure {"equity":9} (0.127552ms)
✔ 504 invalid structure {"equity":50,"bank_share":50} (0.064687ms)
✔ 504 invalid structure {"bank_share":0} (0.050536ms)
✔ 504 invalid structure {"bank_amort":120,"bank_maturity":121} (0.053931ms)
✔ 504 invalid structure {"cdc_years":15} (0.056415ms)
✔ 504 invalid structure {"project":20000000} (0.114611ms)
✔ Search routes DIO and 504 queries to the appropriate modes (3.292684ms)
✔ Independent Decimal calculation guide: mortgage/30 years, 6% (1.879507ms)
✔ Independent Decimal calculation guide: mortgage/15 years, 6% (0.709854ms)
✔ Independent Decimal calculation guide: mortgage/30 years, 0% (1.411996ms)
✔ Independent Decimal calculation guide: mortgage/30 years, 10% down and manual PMI (1.713728ms)
✔ Independent Decimal calculation guide: mortgage/30 years, tax and insurance rise 3% (1.043935ms)
✔ Independent Decimal calculation guide: compound/0%, month end (0.147351ms)
✔ Independent Decimal calculation guide: compound/5%, month end (0.103445ms)
✔ Independent Decimal calculation guide: compound/5%, month start (0.136284ms)
✔ Independent Decimal calculation guide: compound/8%, month end (0.127582ms)
✔ Independent Decimal calculation guide: compound/5% nominal, daily compounding (0.095633ms)
✔ Independent Decimal calculation guide: compound/Same yield, converted daily rate (0.1198ms)
✔ Independent Decimal calculation guide: compound/5% monthly, 3% inflation (0.147852ms)
✔ Independent Decimal calculation guide: annualized/1 year, $15,000 returned (0.137045ms)
✔ Independent Decimal calculation guide: annualized/3 years, $15,000 returned (0.05326ms)
✔ Independent Decimal calculation guide: annualized/5 years, $15,000 returned (0.041763ms)
✔ Independent Decimal calculation guide: annualized/2 years, $8,000 returned (0.108252ms)
✔ Independent Decimal calculation guide: coast/$40,000 portfolio-funded budget (0.695502ms)
✔ Independent Decimal calculation guide: coast/$60,000 portfolio-funded budget (0.241773ms)
✔ Independent Decimal calculation guide: coast/$36,000 portfolio-funded budget (0.155674ms)
✔ Independent Decimal calculation guide: house/0% tenant rent loss (0.642252ms)
✔ Independent Decimal calculation guide: house/5% tenant rent loss (0.157386ms)
✔ Independent Decimal calculation guide: house/20% tenant rent loss (0.121142ms)
✔ Independent Decimal calculation guide: house/100% tenant rent loss (0.144857ms)
✔ Independent Decimal calculation guide: cash/Base: 6% loan (0.439338ms)
✔ Independent Decimal calculation guide: cash/No purchase loan (0.100981ms)
✔ Independent Decimal calculation guide: cash/8% loan (0.103245ms)
✔ Independent Decimal calculation guide: cash/USD 300 monthly reserve (0.101402ms)
✔ Independent Decimal calculation guide: cash/USD 2,250 monthly rent (0.177045ms)
✔ Independent Decimal calculation guide: landed/Itemized quote (0.080591ms)
✔ Independent Decimal calculation guide: landed/Higher freight (0.0595ms)
✔ Independent Decimal calculation guide: landed/Higher entered duties (0.10022ms)
✔ Independent Decimal calculation guide: landed/Same total, bundled invoice (0.235453ms)
✔ Independent Decimal calculation guide: longevity/-2% return, $3,000.00/month (0.394872ms)
✔ Independent Decimal calculation guide: longevity/0% return, $3,000.00/month (0.151096ms)
✔ Independent Decimal calculation guide: longevity/5% return, $3,000.00/month (0.15318ms)
✔ Independent Decimal calculation guide: longevity/5% return, $4,000.00/month (0.099099ms)
✔ Independent Decimal calculation guide: longevity/5% return, $1,500.00/month (0.046921ms)
✔ Independent Decimal calculation guide: hsa/12 eligible months: contribution (0.339789ms)
✔ Independent Decimal calculation guide: hsa/6 eligible months: contribution (0.156084ms)
✔ Independent Decimal calculation guide: hsa/Base: 20 contribution years (0.355032ms)
✔ Independent Decimal calculation guide: hsa/Contributions stop after 10 years (0.108182ms)
✔ Independent Decimal calculation guide: hsa/USD 100 annual fees (0.122874ms)
✔ Independent Decimal calculation guide: hsa/USD 5,000 annual medical budget (0.075493ms)
✔ Independent Decimal calculation guide: rmd/Age 73, $0.00 credited (0.074642ms)
✔ Independent Decimal calculation guide: rmd/Age 75, $0.00 credited (0.056454ms)
✔ Independent Decimal calculation guide: rmd/Age 80, $0.00 credited (0.05315ms)
✔ Independent Decimal calculation guide: rmd/Age 75, $10,000.00 credited (0.053441ms)
✔ Independent Decimal calculation guide: matching/100% of first 3% + 50% of next 2% (0.206479ms)
✔ Independent Decimal calculation guide: matching/50% of first 6% (0.06046ms)
✔ Independent Decimal calculation guide: matching/100% of first 6% (0.052308ms)
✔ Independent Decimal calculation guide: matching/High salary: 100% of first 10% (0.077707ms)
✔ Independent Decimal calculation guide: matching/50% of first 3% (0.062614ms)
✔ Independent Decimal calculation guide: noi/Base: 5% rent loss (0.255813ms)
✔ Independent Decimal calculation guide: noi/20% rent loss (0.181311ms)
✔ Independent Decimal calculation guide: noi/100% rent loss (0.071317ms)
✔ Independent Decimal calculation guide: noi/Same base amounts entered annually (0.058238ms)
✔ Independent Decimal calculation guide: noi/USD 1,000 monthly routine repairs (0.105908ms)
✔ Independent Decimal calculation guide: cap/Base: USD 300,000 value (0.275233ms)
✔ Independent Decimal calculation guide: cap/USD 360,000 value (0.076014ms)
✔ Independent Decimal calculation guide: cap/USD 240,000 value (0.065158ms)
✔ Independent Decimal calculation guide: cap/Zero annual NOI (0.209104ms)
✔ Independent Decimal calculation guide: cap/USD 6,000 annual operating loss (0.216985ms)
✔ Independent Decimal calculation guide: cap/Rental worksheet: USD 500,000 value (0.192408ms)
✔ Independent Decimal calculation guide: rental/Base: 6% loan, 5% rent loss (0.415843ms)
✔ Independent Decimal calculation guide: rental/15% rent loss (0.199899ms)
✔ Independent Decimal calculation guide: rental/8% loan rate (0.183424ms)
✔ Independent Decimal calculation guide: rental/USD 2,000 monthly rent (0.129064ms)
✔ Independent Decimal calculation guide: rental/Cash purchase: no financing (0.179118ms)
✔ Independent Decimal calculation guide: heloc/Base: 8%, 20-year repayment (1.487369ms)
✔ Independent Decimal calculation guide: heloc/10% throughout (1.152337ms)
✔ Independent Decimal calculation guide: heloc/10-year repayment (0.812959ms)
✔ Independent Decimal calculation guide: heloc/USD 120 annual draw fee (0.965877ms)
✔ Independent Decimal calculation guide: heloc/USD 1,000 deducted closing cost (0.891716ms)
✔ Independent Decimal calculation guide: heloc/0% rate throughout (1.356612ms)
✔ Independent Decimal calculation guide: heloc/2% closing cost paid upfront (1.70204ms)
✔ Independent Decimal calculation guide: heloc/No draw period; USD 120 annual fee entered (0.92062ms)
✔ Independent Decimal calculation guide: stockprofit/Base: sell at USD 60 (0.54073ms)
✔ Independent Decimal calculation guide: stockprofit/Sell at USD 40 (0.112238ms)
✔ Independent Decimal calculation guide: stockprofit/Percentage fees plus cash dividends (0.12012ms)
✔ Independent Decimal calculation guide: stockprofit/2.5 fractional shares (0.103425ms)
✔ Independent Decimal calculation guide: stockprofit/Zero sale price (0.072509ms)
✔ Independent Decimal calculation guide: stockprofit/Unchanged price plus USD 200 dividends (0.060922ms)
✔ Independent Decimal calculation guide: stockaverage/100 shares at USD 50 (0.379699ms)
✔ Independent Decimal calculation guide: stockaverage/Add 100 shares at USD 40 (0.114021ms)
✔ Independent Decimal calculation guide: stockaverage/Unequal purchases; compare at USD 45 (0.094322ms)
✔ Independent Decimal calculation guide: stockaverage/Add 100 shares at USD 60 (0.164376ms)
✔ Independent Decimal calculation guide: stockaverage/Fractional purchases; compare at USD 45 (0.114121ms)
✔ Independent Decimal calculation guide: irr/USD 1,100 received in year 1 (0.159389ms)
✔ Independent Decimal calculation guide: irr/USD 1,210 received in year 1 (0.12662ms)
✔ Independent Decimal calculation guide: irr/USD 1,210 received in year 2 (0.08679ms)
✔ Independent Decimal calculation guide: irr/USD 900 received in year 1 (0.071057ms)
✔ Independent Decimal calculation guide: irr/Two positive annual roots (0.718797ms)
✔ Independent Decimal calculation guide: irr/Unequal annual receipts (0.099078ms)
✔ Independent Decimal calculation guide: mirr/Base: 10% reinvestment (0.512298ms)
✔ Independent Decimal calculation guide: mirr/0% reinvestment (0.090055ms)
✔ Independent Decimal calculation guide: mirr/5% reinvestment (0.272839ms)
✔ Independent Decimal calculation guide: mirr/Later outlay, 8% financing (0.204176ms)
✔ Independent Decimal calculation guide: mirr/Later outlay, 20% financing (0.16705ms)
✔ Independent Decimal calculation guide: mirr/USD 900 received in year 1 (0.1869ms)
✔ Independent Decimal calculation guide: mirr/Two quarterly periods (0.163845ms)
✔ Independent Decimal calculation guide: seller/Base: 30-year amortization, month 60 due (0.729002ms)
✔ Independent Decimal calculation guide: seller/Month 120 due (0.312428ms)
✔ Independent Decimal calculation guide: seller/15-year amortization, month 60 due (0.130225ms)
✔ Independent Decimal calculation guide: seller/Interest-only, month 60 due (0.098969ms)
✔ Independent Decimal calculation guide: seller/0% interest, month 60 due (0.070906ms)
✔ Independent Decimal calculation guide: seller/Full 30-year amortization (0.224827ms)
✔ Independent Decimal calculation guide: flip/Base: six-month financed project (0.481141ms)
✔ Independent Decimal calculation guide: flip/Sale delayed to month nine (0.223365ms)
✔ Independent Decimal calculation guide: flip/USD 50,000 rehab before contingency (0.144176ms)
✔ Independent Decimal calculation guide: flip/USD 210,000 sale price (0.203815ms)
✔ Independent Decimal calculation guide: flip/Cash purchase, no loan (0.16691ms)
✔ Independent Decimal calculation guide: pmi/0.50% quote, no extra principal (1.750593ms)
✔ Independent Decimal calculation guide: pmi/0.30% quote (0.477816ms)
✔ Independent Decimal calculation guide: pmi/0.80% quote (0.326209ms)
✔ Independent Decimal calculation guide: pmi/USD 500 extra principal (0.205058ms)
✔ Independent Decimal calculation guide: pmi/20% down payment (0.372738ms)
✔ Independent Decimal calculation guide: afford/Base: USD 500 monthly other debt (0.202203ms)
✔ Independent Decimal calculation guide: afford/USD 1,000 monthly other debt (0.067451ms)
✔ Independent Decimal calculation guide: afford/2% annual property tax (0.058468ms)
✔ Independent Decimal calculation guide: afford/USD 300 monthly HOA (0.051437ms)
✔ Independent Decimal calculation guide: afford/USD 2,500 fixed housing budget (0.056855ms)
✔ Independent Decimal calculation guide: afford/Base income + 1% annual maintenance (0.049685ms)
✔ Independent Decimal calculation guide: afford/USD 2,500 budget; USD 100,000 cash down (0.048933ms)
✔ Independent Decimal calculation guide: personal/36 months, no origination fee (0.147411ms)
✔ Independent Decimal calculation guide: personal/36 months, fee deducted (0.0866ms)
✔ Independent Decimal calculation guide: personal/36 months, fee financed (0.080561ms)
✔ Independent Decimal calculation guide: personal/60 months, fee deducted (0.137026ms)
✔ Independent Decimal calculation guide: personal/36 months, fee paid upfront (0.145768ms)
✔ Independent Decimal calculation guide: personal/Deducted fee + USD 20 monthly insurance (0.083025ms)
✔ Independent Decimal calculation guide: student/10-year fixed monthly schedule (0.085388ms)
✔ Independent Decimal calculation guide: student/20-year term, same balance and rate (0.181993ms)
✔ Independent Decimal calculation guide: student/10-year contract + USD 100 monthly (0.129044ms)
✔ Independent Decimal calculation guide: student/10-year contract + USD 200 monthly (0.119018ms)
✔ Independent Decimal calculation guide: student/10-year contract + USD 1,200 each year (0.195092ms)
✔ Independent Decimal calculation guide: student/10-year contract + USD 1,200 in month 1 (0.165188ms)
✔ Independent Decimal calculation guide: business/12 months, USD 500 fees deducted (0.185578ms)
✔ Independent Decimal calculation guide: business/24 months, same fees deducted (0.089524ms)
✔ Independent Decimal calculation guide: business/12 months, USD 500 fees financed (0.073961ms)
✔ Independent Decimal calculation guide: business/12 months + USD 10 insurance per payment (0.068923ms)
✔ Independent Decimal calculation guide: roi/Gross endpoint example (0.057527ms)
✔ Independent Decimal calculation guide: roi/Entry and exit fees included once (0.039299ms)
✔ Independent Decimal calculation guide: roi/Loss over two years (0.03978ms)
✔ Independent Decimal calculation guide: roi/Zero terminal recovery (0.050255ms)
✔ Independent Decimal calculation guide: roi/50% total gain over five years (0.088483ms)
✔ Independent Decimal calculation guide: roi/40% total gain over two years (0.057376ms)
✔ Independent Decimal calculation guide: breakeven/Base: USD 20 unit contribution (0.153219ms)
✔ Independent Decimal calculation guide: breakeven/USD 10,001 fixed cost (0.05355ms)
✔ Independent Decimal calculation guide: breakeven/USD 5,000 target profit (0.111357ms)
✔ Independent Decimal calculation guide: breakeven/USD 35 variable cost per unit (0.054832ms)
✔ Independent Decimal calculation guide: annuity/5% effective return, end deposits (0.12014ms)
✔ Independent Decimal calculation guide: annuity/5% effective return, beginning deposits (0.071968ms)
✔ Independent Decimal calculation guide: annuity/0% return, end deposits (0.053871ms)
✔ Independent Decimal calculation guide: annuity/-2% return, end deposits (0.056855ms)
✔ Independent Decimal calculation guide: payout/Monthly payouts over 20 years (0.257325ms)
✔ Independent Decimal calculation guide: payout/Monthly payouts over 30 years (0.20021ms)
✔ Independent Decimal calculation guide: payout/Quarterly payouts over 20 years (0.372588ms)
✔ Independent Decimal calculation guide: payout/USD 1,200, zero return, one year (0.12027ms)
✔ Independent Decimal calculation guide: payout/USD 1,200, 12%, 1.5 annual periods (0.088823ms)
✔ Independent Decimal calculation guide: payout/USD 500 chosen payment, zero return (0.054501ms)
✔ Independent Decimal calculation guide: pension/Horizon age 85, zero discount (0.20026ms)
✔ Independent Decimal calculation guide: pension/Horizon age 75, zero discount (0.14049ms)
✔ Independent Decimal calculation guide: pension/Horizon age 85, 5% discount (0.134772ms)
✔ Independent Decimal calculation guide: pension/Horizon age 85, 5% discount, 2% COLA (0.162754ms)
✔ Independent Decimal calculation guide: social/62 vs 70; horizon 90; zero discount (0.222954ms)
✔ Independent Decimal calculation guide: social/62 vs 70; horizon 75; zero discount (0.093851ms)
✔ Independent Decimal calculation guide: social/62 vs 70; horizon 90; 3% discount (0.268132ms)
✔ Independent Decimal calculation guide: social/62 vs 70; horizon 90; 3% discount, 2% COLA (0.118988ms)
✔ Independent Decimal calculation guide: social/67 vs 70; horizon 90; 3% discount (0.138057ms)
✔ Independent Decimal calculation guide: equity/15 years, no closing costs (0.189264ms)
✔ Independent Decimal calculation guide: equity/15 years, USD 1,500 upfront costs (0.122293ms)
✔ Independent Decimal calculation guide: equity/15 years, USD 1,500 financed costs (0.115272ms)
✔ Independent Decimal calculation guide: equity/10 years, USD 1,500 upfront costs (0.096385ms)
✔ Independent Decimal calculation guide: equity/20 years, USD 1,500 upfront costs (0.132959ms)
✔ Independent Decimal calculation guide: equity/15 years, USD 1,500 deducted costs (0.14676ms)
✔ Independent Decimal calculation guide: equity/0% rate, USD 1,500 upfront costs (0.118057ms)
✔ Independent Decimal calculation guide: consolidation/4 years, 3% fee financed (0.625758ms)
✔ Independent Decimal calculation guide: consolidation/8 years, 3% fee financed (0.261512ms)
✔ Independent Decimal calculation guide: consolidation/4 years, 3% fee upfront (4.541716ms)
✔ Independent Decimal calculation guide: consolidation/4 years, no origination fee (0.265889ms)
✔ Independent Decimal calculation guide: consolidation/Two cards, 5-year new loan (0.358137ms)
✔ Independent Decimal calculation guide: consolidation/Same two cards, 3-year new loan (0.225829ms)
✔ Independent Decimal calculation guide: auto/60 months, financed tax and fees (0.102323ms)
✔ Independent Decimal calculation guide: auto/72 months, financed tax and fees (0.079579ms)
✔ Independent Decimal calculation guide: auto/60 months, tax and fees upfront (0.129865ms)
✔ Independent Decimal calculation guide: auto/USD 8,000 trade, USD 11,000 owed (0.110976ms)
✔ Independent Decimal calculation guide: auto/USD 8,000 down payment (0.073249ms)
✔ Independent Decimal calculation guide: auto/Same trade debt, no tax credit (0.067731ms)
✔ Independent Decimal calculation guide: auto/Solve price from a USD 600 budget (0.098939ms)
✔ Independent Decimal calculation guide: boat/10 years, financed tax and fees (0.169834ms)
✔ Independent Decimal calculation guide: boat/20 years, financed tax and fees (0.178268ms)
✔ Independent Decimal calculation guide: boat/10 years, tax and fees upfront (0.100581ms)
✔ Independent Decimal calculation guide: boat/Solve price from USD 700 monthly (0.094642ms)
✔ Independent Decimal calculation guide: boat/10 years, 0% entered interest (0.091477ms)
✔ Independent Decimal calculation guide: boat/10 years, USD 20,000 down (0.088813ms)
✔ Independent Decimal calculation guide: lease/Base: 5% illustrative rate equivalent (0.14679ms)
✔ Independent Decimal calculation guide: lease/Quoted money factor 0.0025 (0.053851ms)
✔ Independent Decimal calculation guide: lease/USD 22,000 residual (0.045078ms)
✔ Independent Decimal calculation guide: lease/No cash capital reduction (0.043805ms)
✔ Independent Decimal calculation guide: lease/Solve price from USD 500 monthly (0.106119ms)
✔ Independent Decimal calculation guide: rebate/USD 2,500 rebate, 60 months (0.165858ms)
✔ Independent Decimal calculation guide: rebate/USD 4,000 rebate, 60 months (0.065448ms)
✔ Independent Decimal calculation guide: rebate/USD 2,500 rebate, 36 months (0.054661ms)
✔ Independent Decimal calculation guide: rebate/7% manual tax, USD 500 fees; no rebate tax credit (0.084697ms)
✔ Independent Decimal calculation guide: rebate/Same manual tax and fees; rebate tax credit selected (0.06004ms)
✔ Independent Decimal calculation guide: fha/3.5% down, 30 years (1.619106ms)
✔ Independent Decimal calculation guide: fha/10% down, 30 years (1.512707ms)
✔ Independent Decimal calculation guide: fha/3.5% down, 15 years (0.772688ms)
✔ Independent Decimal calculation guide: fha/Base plus entered tax, insurance and HOA (1.405987ms)
✔ Independent Decimal calculation guide: fha/10% price down; USD 280,000 appraisal (1.173068ms)
✔ Independent Decimal calculation guide: fha/3.5% down + USD 100 monthly extra (1.227459ms)
✔ Independent Decimal calculation guide: va/First use, no down payment, fee financed (1.560649ms)
✔ Independent Decimal calculation guide: va/First use, fee paid upfront (1.136002ms)
✔ Independent Decimal calculation guide: va/First use, 5% down (1.673658ms)
✔ Independent Decimal calculation guide: va/First use, 10% down (1.392837ms)
✔ Independent Decimal calculation guide: va/Subsequent use, no down payment (1.075631ms)
✔ Independent Decimal calculation guide: va/Exemption assumed established (0.946228ms)
✔ Independent Decimal calculation guide: va/First use plus tax, insurance and HOA (1.039647ms)
✔ Independent Decimal calculation guide: va/Prior use only for a manufactured home (1.003084ms)
✔ Independent Decimal calculation guide: savinggoal/No interest, end-month deposits (0.851386ms)
✔ Independent Decimal calculation guide: savinggoal/4% APY, end-month deposits (0.28734ms)
✔ Independent Decimal calculation guide: savinggoal/4% APY, beginning-month deposits (0.274602ms)
✔ Independent Decimal calculation guide: savinggoal/4% APY, 20% modeled interest tax (0.15348ms)
✔ Independent Decimal calculation guide: savinggoal/Time needed with USD 300 monthly (0.641962ms)
✔ Independent Decimal calculation guide: savinggoal/Existing savings already exceed target (0.094152ms)
✔ Independent Decimal calculation guide: savinggoal/Earlier deadline: 36 months (0.171507ms)
✔ Independent Decimal calculation guide: savinggoal/Time needed with USD 400 monthly (0.46697ms)
✔ Independent Decimal calculation guide: simple/Annual rate, four years (0.087541ms)
✔ Independent Decimal calculation guide: simple/Monthly rate, twelve months (0.048273ms)
✔ Independent Decimal calculation guide: simple/Annual rate, ninety days (0.041772ms)
✔ Independent Decimal calculation guide: simple/Solve starting principal (0.063766ms)
✔ Independent Decimal calculation guide: simple/Solve term in months (0.058017ms)
✔ Independent Decimal calculation guide: simple/Solve annual rate (0.156014ms)
✔ Independent Decimal calculation guide: budgetplan/Base: annual health premium spread monthly (0.817735ms)
✔ Independent Decimal calculation guide: budgetplan/USD 2,500 biweekly gross pay (0.173911ms)
✔ Independent Decimal calculation guide: budgetplan/USD 1,200 health premium entered monthly (0.330446ms)
✔ Independent Decimal calculation guide: budgetplan/Rent rises to USD 3,500 (0.151086ms)
✔ Independent Decimal calculation guide: budgetplan/USD 4,800 take-home entered with zero tax (0.142293ms)
✔ Independent Decimal calculation guide: budgetplan/Emergency saving allocation rises to USD 900 (0.162604ms)
✔ Independent Decimal calculation guide: rentbudget/Base: USD 500 monthly debt (0.111447ms)
✔ Independent Decimal calculation guide: rentbudget/No monthly debt (0.047021ms)
✔ Independent Decimal calculation guide: rentbudget/USD 1,000 monthly debt (0.036044ms)
✔ Independent Decimal calculation guide: rentbudget/Debt exceeds selected ratio allowance (0.042574ms)
✔ Independent Decimal calculation guide: rentbudget/USD 2,500 biweekly gross pay (0.036534ms)
✔ Independent Decimal calculation guide: rentbudget/25% rent ratio selected (0.037286ms)
✔ Independent Decimal calculation guide: futurevalue/Base: 5% per year, ten years (0.111106ms)
✔ Independent Decimal calculation guide: futurevalue/Beginning-year deposits (0.070736ms)
✔ Independent Decimal calculation guide: futurevalue/Zero periodic rate (0.045067ms)
✔ Independent Decimal calculation guide: futurevalue/No recurring deposits (0.042644ms)
✔ Independent Decimal calculation guide: futurevalue/0.5% per month, sixty months (0.040741ms)
✔ Independent Decimal calculation guide: futurevalue/Negative 2% periodic return (0.037386ms)
✔ Independent Decimal calculation guide: presentvalue/Lump sum: 5% discount, ten years (0.098758ms)
✔ Independent Decimal calculation guide: presentvalue/Lump sum: 8% discount, ten years (0.045058ms)
✔ Independent Decimal calculation guide: presentvalue/Lump sum plus end-year payments (0.05369ms)
✔ Independent Decimal calculation guide: presentvalue/Lump sum plus beginning-year payments (0.042714ms)
✔ Independent Decimal calculation guide: presentvalue/Lump sum and payments at zero rate (0.04057ms)
✔ Independent Decimal calculation guide: presentvalue/Payments only, no terminal lump sum (0.03346ms)
✔ Guide dated return convention matches the engine and warns about interim cash flows (0.201021ms)
✔ Property and business scenarios retain losses and the bundled-quote reconciliation (0.076315ms)
✔ Each article table has the right columns and calculator inputs for every case (0.36691ms)
✔ Property guide reference cases reconcile periods, financing, signed losses and fee treatment (0.608482ms)
✔ Investment guide cases preserve dollar losses, zeros, multiple roots and period conversion (0.225128ms)
✔ Housing guide cases distinguish balloon totals, loss, PMI paths and budget constraints (0.180761ms)
✔ Every existing catalog entry has exactly one primary display category (0.324205ms)
✔ Business and personal-finance tools are no longer mixed with general utilities (0.092038ms)
✔ Scenario sections cover every functional tool in their category exactly once (0.241872ms)
✔ Renamed display labels retain all existing category fragment targets and legacy aliases (0.122624ms)
✔ Contextual sidebars link valid related tools without self links, directory loops or long mixed lists (2.650081ms)
✔ Mode walkthrough amounts and intermediate schedule rows reconcile with independent calculations (3.495548ms)
✔ TVM period solving brackets normal positive-rate solutions before the far endpoint overflows (0.29984ms)
✔ Clear calculator names use their approved canonical routes and schema names (0.369124ms)
✔ Previous calculator names remain discoverable on the new canonical routes (6.199099ms)
✔ Historical routes and calculator synonyms normalize without changing query or fragment bytes (0.810384ms)
✔ Single and multiple cards retain separate ownership, IDs and saved favorites (1.640749ms)
✔ Independent cash/COBRA arithmetic: cash-base (0.469363ms)
✔ Independent cash/COBRA arithmetic: cash-financed (0.1472ms)
✔ Independent cash/COBRA arithmetic: cash-compound (0.096876ms)
✔ Independent cash/COBRA arithmetic: cash-zero-day (0.115503ms)
✔ Independent cash/COBRA arithmetic: cash-minimum (0.114301ms)
✔ Independent cash/COBRA arithmetic: cash-360 (0.084296ms)
✔ Independent cash/COBRA arithmetic: cash-zero-apr (0.064296ms)
✔ Independent cash/COBRA arithmetic: cash-free (0.098888ms)
✔ Independent cash/COBRA arithmetic: cash-financed-compound (0.104787ms)
✔ Independent cash/COBRA arithmetic: cobra-shares (0.222063ms)
✔ Independent cash/COBRA arithmetic: cobra-premium (0.184948ms)
✔ Independent cash/COBRA arithmetic: cobra-subsidy (0.072598ms)
✔ Independent cash/COBRA arithmetic: cobra-no-admin (0.11376ms)
✔ Independent cash/COBRA arithmetic: cobra-full-subsidy (0.096124ms)
✔ Independent cash/COBRA arithmetic: cobra-negative-change (0.111307ms)
✔ Independent cash/COBRA arithmetic: cobra-decimals (0.147201ms)
✔ Cash model counts fees once and separates ending card balance from upfront costs (0.395102ms)
✔ Cash comparison changes time only and reproduces selected repayment (0.254121ms)
✔ Cash rejects invalid days, rates, selections and missing numeric values (0.365738ms)
✔ COBRA modes match and cumulative rows reconcile without implying coverage eligibility (0.42059ms)
✔ COBRA ordinary-rule worksheet stops for inconsistent premium inputs and excluded fee rates (0.301091ms)
✔ Lazy client preserves cash-advance-fee/cost (0.415082ms)
✔ Public examples and article presets restore complete checked inputs: cash-advance-fee (0.416143ms)
✔ Lazy client preserves cobra-cost/contributions (0.309824ms)
✔ Lazy client preserves cobra-cost/premium (0.187541ms)
✔ Public examples and article presets restore complete checked inputs: cobra-cost (0.219108ms)
✔ Cash return simple annual and recurring monthly inputs give the same cash yield (0.33987ms)
✔ Cash return simple loss is negative but nonpositive/sub-cent basis is undefined (0.258157ms)
✔ Cash return property reconciles cash contributions rather than price or equity (0.224536ms)
✔ Cash return loan P&I matches independent annuity formula and principal conservation (0.150926ms)
✔ Cash return early loan payoff deducts actual six payments rather than twelve (0.169073ms)
✔ Cash return no loan and zero-interest one-month payoff are supported (0.177145ms)
✔ Cash return reserve treatment changes numerator/basis explicitly without changing NOI (0.145788ms)
✔ Cash return financing costs reduce cash flow but not NOI and principal is not added back (0.135353ms)
✔ Cash return vacancy applies to rent only; losses stay negative with positive cash basis (0.107161ms)
✔ Cash return rent sensitivity uses the same cash and entered dollar expense assumptions (0.108853ms)
✔ Cash return zero acquisition cash retains undefined yield without inventing infinity (0.138207ms)
✔ Cash return rejects invalid funding and period inputs without coercing missing values (0.532127ms)
✔ Cash return simple and rental engine agree for exactly matched cash definitions (0.214772ms)
✔ Cash return lazy client engines and worked content examples are reproducible (0.671216ms)
✔ Cash return has one canonical tool and connects existing property and glossary context (1.141601ms)
✔ Cash return mode drafts preserve each input definition without copying cash basis into purchase data (0.218918ms)
✔ All seven category directories have unique nonconflicting paths and reuse the existing housing URL (0.312739ms)
✔ Category collection schema covers only real tools in visible scenario order, once each (4.385061ms)
✔ CD effective yield earns exactly 400 per 10000 at 4% for one year without double compounding (0.481311ms)
✔ CD APY supports half year, two years, zero term, zero and negative yield (0.351267ms)
✔ legacy CD values without rate type keep nominal-rate compounding (0.117256ms)
✔ CD rejects invalid rate type and APY outside supported domain (0.149744ms)
✔ Lazy client dispatch reaches every mode, including isolated CPI, FX and RMD tools (184.255645ms)
✔ Lazy client dispatch preserves boundary data lookups and ordinary validation failures (1.837543ms)
✔ Guide age, return, retirement-date and withdrawal figures reconcile with independent 60-digit examples (1.235572ms)
✔ Coast guide and definition connect to one tool while retaining distinct information purposes (0.296845ms)
✔ Coast threshold uses exact real effective growth and today-dollar budget once (0.534881ms)
✔ Zero real growth is not a singularity and contributions can reach the target exactly (0.318938ms)
✔ First whole-month crossing is retained and investments stop immediately after it (0.361011ms)
✔ Already-funded path ignores future investments but does not claim current retirement (0.159249ms)
✔ Unreached milestone has explicit display values rather than a fake zero-year success (0.177466ms)
✔ Negative real growth is supported without assuming that every portfolio must rise (0.162483ms)
✔ Threshold boundary is recognized now, while one unit below it is not (0.16037ms)
✔ Coast chart uses the calculated stop-and-coast path and ends at target age (0.321381ms)
✔ Invalid ages, budgets, withdrawal rates, rates and nonfinite values are rejected (0.480831ms)
✔ Coast sensitivity tables match independent Decimal present values and change only their named assumption (0.257126ms)
✔ Sensitivity comparisons exclude unsupported horizons and keep valid boundary results finite (0.903914ms)
✔ Split household assets and investments reproduce the entire equivalent individual path (0.406739ms)
✔ Shared budget is not doubled and zero-growth household crossing is independently sized (0.230926ms)
✔ Returning to Individual ignores preserved or invalid inactive partner drafts (0.510665ms)
✔ Active partner inputs reject blanks, negatives and nonfinite values (0.290014ms)
✔ Household share link restores both owners and yields the same projection (0.269183ms)
✔ All example scenarios define every field and independent, reproducible complete plan inputs (0.891115ms)
✔ Coast A/B changes use exactly the current engine without mutating the original plan (0.307842ms)
✔ Compact Coast PNG retains status, real-dollar horizon/rate assumptions, scope and risk while omitting unselected amounts (1.526237ms)
✔ Summary PNG preserves diagnostic display values and multiple-IRR warnings beyond the selected highlights (0.338958ms)
✔ Independent guide comparison: mortgage-buydown / 2-1 temporary buydown (1.010093ms)
✔ Independent guide comparison: mortgage-buydown / 3-2-1 temporary buydown (0.574591ms)
✔ Independent guide comparison: cash-secured-put / Cash-secured put at $45 expiry stock (0.314762ms)
✔ Independent guide comparison: cash-secured-put / Covered call at $45 expiry stock (0.342843ms)
✔ Independent guide comparison: cash-secured-put / Cash-secured put at $50 expiry stock (0.578887ms)
✔ Independent guide comparison: cash-secured-put / Covered call at $50 expiry stock (0.382573ms)
✔ Independent guide comparison: cash-secured-put / Cash-secured put at $55 expiry stock (0.252989ms)
✔ Independent guide comparison: cash-secured-put / Covered call at $55 expiry stock (0.435322ms)
✔ Independent guide comparison: profitability-index / Project A: smaller initial outlay (0.291607ms)
✔ Independent guide comparison: profitability-index / Project B: larger initial outlay (0.305668ms)
✔ Independent guide comparison: return-on-equity / Average book equity $1,250,000 (0.245958ms)
✔ Independent guide comparison: return-on-equity / Average book equity $625,000 (0.293429ms)
✔ Independent guide comparison: 72t / First-year RMD method (0.283815ms)
✔ Independent guide comparison: 72t / Fixed amortization at entered 4% (0.387921ms)
✔ Independent guide comparison: 72t / Fixed annuitization at entered 4% (0.251276ms)
✔ Independent guide comparison: credit-card-rewards / 0.5 cents per point assumed (0.248993ms)
✔ Independent guide comparison: credit-card-rewards / 1 cents per point assumed (0.299679ms)
✔ Independent guide comparison: credit-card-rewards / 1.5 cents per point assumed (0.230656ms)
✔ Independent guide comparison: accounts-receivable-turnover / Average receivables $25,000 (0.902502ms)
✔ Independent guide comparison: accounts-receivable-turnover / Average receivables $50,000 (0.206279ms)
✔ Independent guide comparison: days-payable-outstanding / Net credit purchases denominator (0.18042ms)
✔ Independent guide comparison: days-payable-outstanding / Disclosed COGS proxy denominator (0.253931ms)
✔ Independent guide comparison: cash-conversion-cycle / Payables days 60 (0.238678ms)
✔ Independent guide comparison: cash-conversion-cycle / Payables days 80 (0.228582ms)
✔ Independent guide comparison: roic / Annual NOPAT $150,000 (0.191276ms)
✔ Independent guide comparison: roic / Annual NOPAT $100,000 (0.31339ms)
✔ Independent guide comparison: interest-coverage-ratio / EBIT divided by interest only (0.208243ms)
✔ Independent guide comparison: interest-coverage-ratio / Separate NOI / total debt-service illustration (0.179489ms)
✔ Independent guide comparison: stock-split / 3-for-2 split on the same holding (0.190365ms)
✔ Independent guide comparison: stock-split / 1-for-10 split on the same holding (0.208653ms)
✔ Independent guide comparison: customer-acquisition-cost / Full-scope acquisition cost (0.302543ms)
✔ Independent guide comparison: customer-acquisition-cost / Advertising-only cost per customer (0.180901ms)
✔ Independent guide comparison: customer-acquisition-cost / Separately attributed revenue / ad spend (0.221602ms)
✔ Independent guide comparison: dividend-discount-model / Entered required return 10% (0.222384ms)
✔ Independent guide comparison: dividend-discount-model / Entered required return 8% (0.268131ms)
✔ Independent guide comparison: earnings-per-share / Known 300,000 weighted average shares (0.190977ms)
✔ Independent guide comparison: earnings-per-share / Period-weighted issuance history (0.317325ms)
✔ Independent guide comparison: sharpe-ratio / Sequence A: more variable monthly observations (0.238126ms)
✔ Independent guide comparison: sharpe-ratio / Sequence B: less variable monthly observations (0.249154ms)
✔ Independent guide comparison: black-scholes / One year remaining (4.902496ms)
✔ Independent guide comparison: black-scholes / Expiry with the same assumed spot (0.227691ms)
✔ Edited guides keep publication dates, distinguish comparison scenarios, and link to their definitions (0.489183ms)
✔ Independent Decimal companion case: exchange-full (0.23368ms)
✔ Independent Decimal companion case: exchange-cash (0.07975ms)
✔ Independent Decimal companion case: exchange-debt (0.101322ms)
✔ Independent Decimal companion case: exchange-expense (0.060831ms)
✔ Independent Decimal companion case: maintenance-percent (0.074752ms)
✔ Independent Decimal companion case: maintenance-pool (0.131187ms)
✔ Independent Decimal companion case: maintenance-now (0.108242ms)
✔ Independent Decimal companion case: vacancy-snapshot (0.061682ms)
✔ Independent Decimal companion case: vacancy-period (0.051647ms)
✔ Independent Decimal companion case: credit-weighted (0.061712ms)
✔ Independent Decimal companion case: credit-payment (0.043655ms)
✔ Independent Decimal companion case: gain-long (0.152608ms)
✔ Independent Decimal companion case: gain-short (0.064327ms)
✔ Independent Decimal companion case: gain-niit (0.059849ms)
✔ Independent Decimal companion case: gain-high (0.054422ms)
✔ Independent Decimal companion case: dca-falling (0.145538ms)
✔ Independent Decimal companion case: dca-falling-fee (0.078768ms)
✔ Independent Decimal companion case: dca-rising (0.052779ms)
✔ Independent Decimal companion case: rule72-eight (0.04699ms)
✔ Five new articles and five terms have unique real routes, dates and reciprocal context (4.572682ms)
✔ Every new published numeric preset uses an independently checked case and actual inputs (0.421332ms)
✔ Independent Decimal comparison-guide scenario 1: compound-interest/growth (0.285668ms)
✔ Independent Decimal comparison-guide scenario 2: hsa/contribution (0.095974ms)
✔ Independent Decimal comparison-guide scenario 3: simple-interest/balance (0.054601ms)
✔ Independent Decimal comparison-guide scenario 4: compound-interest/growth (0.157346ms)
✔ Independent Decimal comparison-guide scenario 5: 401k/tax-savings (0.131627ms)
✔ Independent Decimal comparison-guide scenario 6: heloc/draw-repay (0.732307ms)
✔ Independent Decimal comparison-guide scenario 7: mortgage/monthly (1.089663ms)
✔ Independent Decimal comparison-guide scenario 8: mortgage/monthly (0.63388ms)
✔ Independent Decimal comparison-guide scenario 9: mortgage/monthly (0.801291ms)
✔ Independent Decimal comparison-guide scenario 10: mortgage/monthly (0.692728ms)
✔ Independent Decimal comparison-guide scenario 11: fire/plan (0.144346ms)
✔ Independent Decimal comparison-guide scenario 12: cd/accumulation (0.068242ms)
✔ Independent Decimal comparison-guide scenario 13: cd/accumulation (0.081522ms)
✔ Independent Decimal comparison-guide scenario 14: cd/accumulation (0.09325ms)
✔ Independent Decimal comparison-guide scenario 15: cap-rate/noi (0.065398ms)
✔ Independent Decimal comparison-guide scenario 16: cap-rate/noi (0.061883ms)
✔ Independent Decimal comparison-guide scenario 17: cap-rate/noi (0.100551ms)
✔ Independent Decimal comparison-guide scenario 18: refinance/balance (0.370345ms)
✔ All calculator and guide publisher references resolve to the real About identity (7.810884ms)
✔ About describes the organization referenced by content rather than an invented person (0.15349ms)
✔ Safe nonproduction publisher markup invents no origin (0.08059ms)
✔ Covered call standard buy-write matches independent expiry intrinsic-value arithmetic (0.362744ms)
✔ Covered call stock decline retains loss even after premium receipt (0.124036ms)
✔ Covered call zero stock value reaches reported worst-case loss (0.192138ms)
✔ Covered call fees reconcile initial debit, exit payoff and consistent stock-only alternative (0.134321ms)
✔ Covered call contract multiplier scales share and option fees but not fixed position fees (0.153089ms)
✔ Covered call premium per share becomes 100 times contracts, never treated as pure profit (0.098768ms)
✔ Covered call zero premium and zero fees is stock-only below strike and capped above (0.314852ms)
✔ Covered call flat and upside scenarios remain capped at exactly the strike result (0.194661ms)
✔ Covered call break-even includes entry and exit fees and has zero P/L at that price (0.431266ms)
✔ Covered call below-entry strike can yield a negative maximum with no reachable break-even (0.162033ms)
✔ Covered call exact break-even at strike permits zero maximum but no positive profit (0.155203ms)
✔ Covered call ROI uses positive net debit, with simple annualization affecting no payoff (0.121051ms)
✔ Covered call scenario rows conserve long-stock plus short-call economic value (0.244466ms)
✔ Covered call reconciliation tables correctly sum signed components (0.142634ms)
✔ Covered call payoff chart uses calculated expiry prices and both P/L series, not time (0.211307ms)
✔ Covered call rejects invalid units, missing data, fractional contracts and net-credit trades (0.417446ms)
✔ Covered call bounded extremes keep every number finite and a positive debit is required (0.188403ms)
✔ Covered call client engine and original fee-aware worked examples match (0.446058ms)
✔ Covered call has one canonical investment page, relevant links and no invented rating (1.358716ms)
✔ Single-card payoff presents fixed payment and deadline tasks; legacy arithmetic remains available (0.290044ms)
✔ Old query-only minimum links retain the old defaults rather than the dedicated defaults (1.996162ms)
✔ Versioned fragments take precedence and preserve every entered minimum-payment input (0.40709ms)
✔ Optional legacy extra is zero and ordinary anchors retain query input restoration (0.137246ms)
✔ All newly generated historical-route minimum presets point straight to the dedicated page (0.325698ms)
✔ The visible handoff carries current balance and APR without leaking fixed-payment or unrelated state (0.181322ms)
✔ Fixed-payment links, dedicated presets and invalid share versions are not silently migrated (0.175453ms)
✔ Saved scenarios beyond the dedicated limits keep the working legacy model (1.718355ms)
✔ Decimal60 debt snowball/default (0.699619ms)
✔ Decimal60 debt snowball/one-time (0.338758ms)
✔ Decimal60 debt snowball/no-rollover (0.362233ms)
✔ Decimal60 debt snowball/zero-apr (0.263334ms)
✔ Decimal60 debt snowball/minimum-clears-first (0.344747ms)
✔ Decimal60 debt snowball/equal-after-minimum (0.145889ms)
✔ Decimal60 debt snowball/already-clear (0.281241ms)
✔ Decimal60 debt avalanche/default (0.356244ms)
✔ Decimal60 debt avalanche/one-time (0.310255ms)
✔ Decimal60 debt avalanche/no-rollover (0.356815ms)
✔ Decimal60 debt avalanche/zero-apr (0.244757ms)
✔ Decimal60 debt avalanche/minimum-clears-first (0.116845ms)
✔ Decimal60 debt avalanche/equal-after-minimum (0.116905ms)
✔ Decimal60 debt avalanche/already-clear (0.066049ms)
✔ Targets and actual first clearance remain separate (0.153069ms)
✔ Standalone debt parser rejects incomplete, duplicate, nonfinite or out-of-scope lists (1.549462ms)
✔ A one-time payment after repayment is unused and final payments never overpay (1.172246ms)
✔ Same starting budget comparison preserves rollover scope and both real methods (0.685417ms)
✔ Lazy model, restored share inputs and counterpart presets preserve the same debt list (1.376773ms)
✔ Both calculators have distinct execution guides, definitions and comparison ownership (0.223234ms)
✔ Independent decision-guide case 1: auto-loan/payment (0.38003ms)
✔ Independent decision-guide case 2: auto-lease/payment (0.163956ms)
✔ Independent decision-guide case 3: 401k/projection (0.140351ms)
✔ Independent decision-guide case 4: 401k/projection (0.098638ms)
✔ Independent decision-guide case 5: compound-interest/growth (0.170916ms)
✔ Independent decision-guide case 6: compound-interest/growth (0.087161ms)
✔ Independent decision-guide case 7: compound-interest/growth (0.052148ms)
✔ Independent decision-guide case 8: budget/budget (0.169073ms)
✔ Independent decision-guide case 9: budget/budget (0.117396ms)
✔ Independent 60-digit guide arithmetic: mortgage/0.0000% effective return (0.973498ms)
✔ Independent 60-digit guide arithmetic: mortgage/3.0000% effective return (0.803003ms)
✔ Independent 60-digit guide arithmetic: mortgage/6.0000% effective return (1.103804ms)
✔ Independent 60-digit guide arithmetic: mortgage/6.1678% effective return (0.65424ms)
✔ Independent 60-digit guide arithmetic: mortgage/9.0000% effective return (0.205338ms)
✔ Independent 60-digit guide arithmetic: drip/-10% price growth / 0% dividend tax (0.221873ms)
✔ Independent 60-digit guide arithmetic: drip/0% price growth / 0% dividend tax (0.112038ms)
✔ Independent 60-digit guide arithmetic: drip/3% price growth / 0% dividend tax (0.118368ms)
✔ Independent 60-digit guide arithmetic: drip/6% price growth / 0% dividend tax (0.102123ms)
✔ Independent 60-digit guide arithmetic: drip/3% price growth / 20% dividend tax (0.151487ms)
✔ Independent 60-digit guide arithmetic: roth/$200,000 cash / $0 regular basis (0.117426ms)
✔ Independent 60-digit guide arithmetic: roth/$240,000 cash / $0 regular basis (0.132438ms)
✔ Independent 60-digit guide arithmetic: roth/$280,000 cash / $0 regular basis (0.131037ms)
✔ Independent 60-digit guide arithmetic: roth/$240,000 cash / $40,000 regular basis (0.115923ms)
✔ Independent 60-digit guide arithmetic: cap/0% LTV, 5% loan (0.087071ms)
✔ Independent 60-digit guide arithmetic: cap/50% LTV, 5% loan (0.083355ms)
✔ Independent 60-digit guide arithmetic: cap/80% LTV, 5% loan (0.080691ms)
✔ Independent 60-digit guide arithmetic: cap/80% LTV, 8% loan (0.074111ms)
✔ Independent 60-digit guide arithmetic: cap/80% LTV, 8% loan + reserve (0.074672ms)
✔ Published scenario set retains losses and tax shortfalls as well as favorable cases (0.141111ms)
✔ Snowball and avalanche have different priorities and conserve monthly cash flows (0.384966ms)
✔ Markup mode uses cost while margin uses revenue, and supports markup above 100 percent (0.192478ms)
✔ All researched query aliases and presets belong to valid executable modes (22.192625ms)
✔ Exact names beat broader result matches without guessing from substrings (549.478305ms)
✔ Common exact aliases navigate to their intended tool (556.781849ms)
✔ A sole match can navigate, empty or no-result searches do not (363.557545ms)
✔ Competing exact aliases or titles stay a choice, never auto-pick first (0.530645ms)
✔ Titles rank above incidental descriptions (1.667289ms)
✔ Short name searches exclude tools that only mention the name in a use case (5.576356ms)
✔ Suggestions use word prefixes, rank exact names first and deduplicate tools (4.032312ms)
✔ Supported use cases preserve their actual mode and registered presets (4.617079ms)
✔ Supported comparison ages and saved exchange direction stay in the target URL (3.41682ms)
✔ Search links retain explicit compounding and tax-year presets (4.363008ms)
✔ Four existing discount operations retain their numbers and emphasize the solved amount (0.869623ms)
✔ Stacked reductions preserve the remaining-price base and full intermediate precision (0.348502ms)
✔ Invalid reductions and non-invertible original prices are rejected (0.301862ms)
✔ Stacked-discount sharing restores the complete mode and calculation inputs (0.292368ms)
✔ DRIP matches 53 independent Decimal fixtures across frequency, tax, dividend growth and price declines (2.694338ms)
✔ DRIP cash wealth, reinvested income and external contributions reconcile for every period (2.636ms)
✔ New monthly contributions do not receive the current payout; annual growth begins in year two (0.158938ms)
✔ Zero yield and complete dividend taxation give equality; falling prices can favor retained cash (0.268653ms)
✔ DRIP invalid horizons, growth rates, enums, empty input and extreme projections fail clearly (0.379509ms)
✔ DRIP lazy client, trend endpoints and full export agree with the canonical calculator (2.565304ms)
✔ DRIP has a unique canonical page, accurate questions, related tools and capability-gated sharing (1.470434ms)
✔ Published scenario matches independent Decimal arithmetic: cash-secured-put / Above the $50 strike: keep $496 net premium (0.578176ms)
✔ Published scenario matches independent Decimal arithmetic: cash-secured-put / At $47.52 per share: the position breaks even after fees (0.353901ms)
✔ Published scenario matches independent Decimal arithmetic: cash-secured-put / At $45 per share: premium offsets part of a $1,000 obligation (0.119889ms)
✔ Published scenario matches independent Decimal arithmetic: cash-secured-put / At a zero stock price: the modeled maximum loss is $9,504 (0.096515ms)
✔ Published scenario matches independent Decimal arithmetic: interest-coverage-ratio / $100,000 EBIT covers $25,000 annual interest four times (0.074151ms)
✔ Published scenario matches independent Decimal arithmetic: interest-coverage-ratio / Rebuild $100,000 EBIT from net income, tax and interest (0.071957ms)
✔ Published scenario matches independent Decimal arithmetic: interest-coverage-ratio / An operating loss produces negative interest coverage (0.114451ms)
✔ Published scenario matches independent Decimal arithmetic: stock-split / A 3-for-2 split turns 120 shares into 180 theoretical shares (0.232118ms)
✔ Published scenario matches independent Decimal arithmetic: stock-split / A 3-for-2 split followed by a 1-for-5 reverse split leaves 36 shares (0.143635ms)
✔ Published scenario matches independent Decimal arithmetic: stock-split / A 1-for-10 reverse split can leave a fractional entitlement (0.070585ms)
✔ Published scenario matches independent Decimal arithmetic: customer-acquisition-cost / Reconcile $25,000 of acquisition costs for 100 new customers (0.113741ms)
✔ Published scenario matches independent Decimal arithmetic: customer-acquisition-cost / An already reconciled $6,000 total for 40 new customers gives $150 CAC (0.086139ms)
✔ Published scenario matches independent Decimal arithmetic: customer-acquisition-cost / Advertising-only cost is a narrower $120 per customer measure (0.083816ms)
✔ Editorial guide entries have real calculator relationships and one canonical sitemap entry (141.529599ms)
✔ Articles and Guides collection describe the same visible entries without invented credentials (44.826672ms)
✔ Substantive question updates preserve original publication and advance reviewed sitemap dates (67.011725ms)
✔ Embedded report selects existing model columns: drip (0.524516ms)
✔ Embedded report selects existing model columns: mortgage-vs-invest (0.689753ms)
✔ Embedded report selects existing model columns: roth-conversion-ladder (0.170536ms)
✔ Long conversion reports are bounded and empty results have no extra report (0.387471ms)
✔ Loan and investment widget schedules preserve model columns and cap excerpts without recomputing values (2.985424ms)
✔ Approved embeds preserve every public calculator destination (0.676284ms)
✔ Copied embed code has a lazy titled frame, no input payload, and qualified attribution (0.225949ms)
✔ Embed configuration cannot inject code, arbitrary URLs, dimensions or themes (0.256444ms)
✔ Embed policy permits opaque local-file parents while retaining resource restrictions and noindex (1.768089ms)
✔ Embed presets and custom heights support a bounded integer range (0.105058ms)
✔ Independent equity / HELOC / consolidation scenario: Base: 8%, 20-year repayment (2.764372ms)
✔ Independent equity / HELOC / consolidation scenario: 10% throughout (1.661429ms)
✔ Independent equity / HELOC / consolidation scenario: 10-year repayment (1.551074ms)
✔ Independent equity / HELOC / consolidation scenario: USD 120 annual draw fee (2.227327ms)
✔ Independent equity / HELOC / consolidation scenario: USD 1,000 deducted closing cost (1.315602ms)
✔ Independent equity / HELOC / consolidation scenario: 0% rate throughout (0.690775ms)
✔ Independent equity / HELOC / consolidation scenario: 2% closing cost paid upfront (0.858025ms)
✔ Independent equity / HELOC / consolidation scenario: No draw period; USD 120 annual fee entered (0.578086ms)
✔ Independent equity / HELOC / consolidation scenario: 15 years, no closing costs (0.154522ms)
✔ Independent equity / HELOC / consolidation scenario: 15 years, USD 1,500 upfront costs (0.153961ms)
✔ Independent equity / HELOC / consolidation scenario: 15 years, USD 1,500 financed costs (0.125689ms)
✔ Independent equity / HELOC / consolidation scenario: 10 years, USD 1,500 upfront costs (0.099609ms)
✔ Independent equity / HELOC / consolidation scenario: 20 years, USD 1,500 upfront costs (0.131297ms)
✔ Independent equity / HELOC / consolidation scenario: 15 years, USD 1,500 deducted costs (0.103806ms)
✔ Independent equity / HELOC / consolidation scenario: 0% rate, USD 1,500 upfront costs (0.108312ms)
✔ Independent equity / HELOC / consolidation scenario: 4 years, 3% fee financed (0.468011ms)
✔ Independent equity / HELOC / consolidation scenario: 8 years, 3% fee financed (0.427781ms)
✔ Independent equity / HELOC / consolidation scenario: 4 years, 3% fee upfront (0.384887ms)
✔ Independent equity / HELOC / consolidation scenario: 4 years, no origination fee (0.362994ms)
✔ Independent equity / HELOC / consolidation scenario: Two cards, 5-year new loan (0.476074ms)
✔ Independent equity / HELOC / consolidation scenario: Same two cards, 3-year new loan (0.47423ms)
✔ Independent equity / HELOC / consolidation scenario: Assumed 80% ceiling, USD 210,000 mortgage (0.077195ms)
✔ Independent equity / HELOC / consolidation scenario: Same ceiling, USD 450,000 mortgage (0.046399ms)
✔ Nine tasks, twenty-one phase/loan cases and two credit cases restore complete executable inputs (3.936479ms)
✔ HELOC boundary stops annual fees and keeps closing cash distinct from principal (0.949823ms)
✔ Deducted home equity costs preserve net cash and zero-interest fees preserve positive APR (0.062263ms)
✔ Multi-debt comparisons retain their current budget, changed installment and signed losses (0.134121ms)
✔ CAGR inverse modes recover endpoints with correct primary metrics (0.525277ms)
✔ CAGR total loss and invalid starting value or period (0.252498ms)
✔ CAGR dates use documented UTC day convention and reject reversed dates (0.205918ms)
✔ Markup/margin conversion and reverse cost independently reconcile (0.141131ms)
✔ Markup zero cost, 100% margin and -100% markup are rejected (0.144957ms)
✔ Emergency reserve gaps and months covered have independent units (0.076034ms)
✔ Emergency final deposit is capped and zero-deposit completed goals work (0.16062ms)
✔ Whole-unit break even covers costs while one fewer unit does not (0.08646ms)
✔ Target profit and break-even selling price reconcile (0.205297ms)
✔ Fees: annual two-year recurrence separates deductions from forgone growth (0.110656ms)
✔ Fees: already-net returns skip fund deduction but retain advisor fees (0.079359ms)
✔ Fees: lower charges improve equal-return balances; year-end deposits not charged immediately (0.164016ms)
✔ Exact Fisher inverse and deflation work (0.141933ms)
✔ Real value taxes only positive nominal gains, without a loss credit (0.089604ms)
✔ Direct margin/markup percentage conversion handles direction and invalid asymptotes (0.136444ms)
✔ Everyday links restore all 19 calculation modes without adding unsupported actions (4.130269ms)
✔ Scientific links preserve encoded expressions, angle modes and independent expected results (0.931075ms)
✔ Calendar outputs and selected non-USD bill rounding survive summaries and image preparation (0.64035ms)
✔ Percentage operations distinguish relative change, proportions and zero denominator (0.350034ms)
✔ Bill shares conserve cents and use actual currency display units (0.980359ms)
✔ Calendar differences are stable across leap years and daylight-saving boundaries (0.187952ms)
✔ Date addition handles leap days, year boundaries and supported limits (0.227951ms)
✔ Defined unit conversion: Miles to Metres (0.1132ms)
✔ Defined unit conversion: Pounds to Kilograms (0.142744ms)
✔ Defined unit conversion: Fahrenheit to Celsius (0.064226ms)
✔ Defined unit conversion: Acres to Square metres (0.047321ms)
✔ Defined unit conversion: US gallons to Litres (0.04019ms)
✔ Defined unit conversion: Imperial gallons to Litres (0.038598ms)
✔ Defined unit conversion: Miles per hour to Kilometres per hour (0.037597ms)
✔ Unit conversion rejects incompatible dimensions and impossible temperatures (0.136455ms)
✔ Expansion worked example: retirement-withdrawal — A one-year portfolio spent exactly (0.544456ms)
✔ Expansion worked example: retirement-withdrawal — A shortfall starts after six complete months (0.121662ms)
✔ Expansion worked example: retirement-withdrawal — Gross up withdrawals for a flat tax assumption (0.493399ms)
✔ Expansion worked example: retirement-withdrawal — A 10% initial rate on 12,000 sets a 100 monthly withdrawal (0.1263ms)
✔ Expansion worked example: retirement-withdrawal — A zero-return one-year nest egg funds twelve payments (0.089815ms)
✔ Expansion worked example: retirement-withdrawal — Flat withdrawal tax changes the gross nest egg need (0.060731ms)
✔ Expansion lazy client, sharing and defaults: retirement-withdrawal/longevity (0.474681ms)
✔ Expansion lazy client, sharing and defaults: retirement-withdrawal/budget (5.751418ms)
✔ Expansion lazy client, sharing and defaults: retirement-withdrawal/rate (0.368222ms)
✔ Expansion lazy client, sharing and defaults: retirement-withdrawal/nest-egg (0.4408ms)
✔ Expansion worked example: balance-transfer — A 0% transfer is not automatically cheaper (0.184426ms)
✔ Expansion worked example: balance-transfer — Include a financed fee in the promotional payment (0.084216ms)
✔ Expansion worked example: balance-transfer — Compare two zero-interest offers with different fees (0.116174ms)
✔ Expansion worked example: balance-transfer — 12-month promotion, financed fee (0.145748ms)
✔ Expansion worked example: balance-transfer — Two offers: 3% / 18 months vs 5% / 24 months (0.085578ms)
✔ Expansion lazy client, sharing and defaults: balance-transfer/transfer (0.348953ms)
✔ Expansion lazy client, sharing and defaults: balance-transfer/offers (0.332939ms)
✔ Expansion worked example: dscr — Annual income exactly meets a 1.25 target (0.067731ms)
✔ Expansion worked example: dscr — Zero-interest amortization still repays principal (0.074091ms)
✔ Expansion worked example: dscr — Interest-only coverage is a separate payment scenario (0.04673ms)
✔ Expansion lazy client, sharing and defaults: dscr/rental-loan (0.204526ms)
✔ Expansion lazy client, sharing and defaults: dscr/noi (0.181382ms)
✔ Expansion worked example: fsa — A tax saving can be reduced by unused funds (0.28009ms)
✔ Expansion worked example: fsa — A lower employer carryover cap applies (0.1397ms)
✔ Expansion worked example: fsa — Additional grace-period expenses are counted once (0.090906ms)
✔ Expansion lazy client, sharing and defaults: fsa/health (0.273189ms)
✔ Expansion worked example: closing-cost — Reconcile buyer cash without double-counting deposits (0.388152ms)
✔ Expansion worked example: closing-cost — Points use loan principal rather than purchase price (0.073691ms)
✔ Expansion worked example: closing-cost — Seller net cash is not taxable gain (0.145018ms)
✔ Expansion lazy client, sharing and defaults: closing-cost/buyer (0.393089ms)
✔ Expansion lazy client, sharing and defaults: closing-cost/seller (0.358046ms)
✔ Expansion pages have complete guides, unique categories, search ownership and canonical sitemap entries (7.275563ms)
✔ Retirement distinguishes exact depletion, unfunded spending and sufficient other income (0.498126ms)
✔ Retirement budget matches an independent discounted-annuity solution and tax gross-up (0.53372ms)
✔ Balance transfer reconciles financed fees, upfront fees and exact promotion boundaries (1.550143ms)
✔ DSCR loan capacity reproduces the selected target without double-counting property costs (0.550876ms)
✔ Health FSA applies plan-year caps, loss accounting and mutually exclusive employer rules (0.806909ms)
✔ Closing settlement cash counts prior payments and credits once, preserves refunds and negative seller proceeds (0.4605ms)
✔ Original four-tool independent reference: ebitda-public-1 (0.227621ms)
✔ Original four-tool independent reference: ebitda-public-2 (0.084827ms)
✔ Original four-tool independent reference: ebitda-public-3 (0.102103ms)
✔ Original four-tool independent reference: invoice-factoring-public-1 (0.229474ms)
✔ Original four-tool independent reference: invoice-factoring-public-2 (0.072449ms)
✔ Original four-tool independent reference: invoice-factoring-public-3 (0.049995ms)
✔ Original four-tool independent reference: average-daily-balance-public-1 (0.144617ms)
✔ Original four-tool independent reference: average-daily-balance-public-2 (0.08681ms)
✔ Original four-tool independent reference: average-daily-balance-public-3 (0.091968ms)
✔ Original four-tool independent reference: construction-loan-public-1 (0.114241ms)
✔ Original four-tool independent reference: construction-loan-public-2 (0.16704ms)
✔ Original four-tool independent reference: construction-loan-public-3 (0.377366ms)
✔ Original four-tool independent reference: tax-interest-benefits (0.141482ms)
✔ Original four-tool independent reference: zero-revenue (0.289884ms)
✔ Original four-tool independent reference: advance-fee-base (0.06696ms)
✔ Original four-tool independent reference: zero-days-fixed-fees (0.047481ms)
✔ Original four-tool independent reference: exact-period (0.045639ms)
✔ Original four-tool independent reference: inclusive-first-last (0.07338ms)
✔ Original four-tool independent reference: leap-day (0.068533ms)
✔ Original four-tool independent reference: negative-credit (0.121412ms)
✔ Original four-tool independent reference: constant-no-events (0.073651ms)
✔ Original four-tool independent reference: zero-rate (0.132839ms)
✔ Original four-tool independent reference: no-draws (0.070175ms)
✔ Original four-tool independent reference: single-day (0.132168ms)
✔ Original four-tool independent reference: unsorted-same-day (0.075623ms)
✔ Original four-tool lazy client: ebitda/net-income (0.239959ms)
✔ Original four-tool lazy client: ebitda/operating-income (0.140561ms)
✔ Original four-tool task ownership and complete preset inputs: ebitda (0.304336ms)
✔ Original four-tool lazy client: invoice-factoring/fees (0.344186ms)
✔ Original four-tool task ownership and complete preset inputs: invoice-factoring (0.137557ms)
✔ Original four-tool lazy client: average-daily-balance/ledger (0.196315ms)
✔ Original four-tool lazy client: average-daily-balance/segments (0.143966ms)
✔ Original four-tool task ownership and complete preset inputs: average-daily-balance (0.241111ms)
✔ Original four-tool lazy client: construction-loan/draws (0.287531ms)
✔ Original four-tool task ownership and complete preset inputs: construction-loan (0.239209ms)
✔ EBITDA preserves losses, benefits and nonpositive revenue boundary (0.310335ms)
✔ Factoring cash conservation across reserve shortfalls and fee bases (0.875032ms)
✔ ADB date and segment coverage, order independence and signed credits (0.72779ms)
✔ Construction draw ceilings, inclusive days and paid interest conservation (0.492187ms)
✔ Original four-tool exports retain limits and metric contracts: ebitda (0.867941ms)
✔ Original four-tool exports retain limits and metric contracts: invoice-factoring (0.314301ms)
✔ Original four-tool exports retain limits and metric contracts: average-daily-balance (0.576043ms)
✔ Original four-tool exports retain limits and metric contracts: construction-loan (0.477315ms)
✔ Favorites persist calculator IDs only and preserve unrelated browser data (0.321322ms)
✔ Corrupt favorites are rejected without overwriting the original data (0.179509ms)
✔ Favorite limits, duplicates and invalid identifiers are handled safely (1.177764ms)
✔ Unavailable storage does not report a successful favorite change (0.160851ms)
✔ FHA starts at 3.5% down for both payment modes and preserves 20% comparisons (2.153376ms)
✔ FHA itemization reconciles the 300k/3.5% example and avoids counting financed MIP twice (1.386277ms)
✔ Extra principal is a separate first-payment cash outlay, rather than scheduled P&I (1.16778ms)
✔ Cash purchases still itemize ownership costs and have no financed premium (0.206529ms)
✔ Tax percentages and dollar entries give equivalent component amounts (2.264683ms)
✔ Displayed cents reconcile even when individual ownership components need rounding (1.090634ms)
✔ Premium preview follows automatic vs manual rules and handles zero-loan and invalid inputs (0.268302ms)
✔ Independent FHA / VA / affordability scenario: 3.5% down, 30 years (1.408761ms)
✔ Independent FHA / VA / affordability scenario: 10% down, 30 years (1.154239ms)
✔ Independent FHA / VA / affordability scenario: 3.5% down, 15 years (0.91447ms)
✔ Independent FHA / VA / affordability scenario: Base plus entered tax, insurance and HOA (1.209523ms)
✔ Independent FHA / VA / affordability scenario: 10% price down; USD 280,000 appraisal (1.318025ms)
✔ Independent FHA / VA / affordability scenario: 3.5% down + USD 100 monthly extra (1.197584ms)
✔ Independent FHA / VA / affordability scenario: First use, no down payment, fee financed (1.224215ms)
✔ Independent FHA / VA / affordability scenario: First use, fee paid upfront (1.100419ms)
✔ Independent FHA / VA / affordability scenario: First use, 5% down (1.285055ms)
✔ Independent FHA / VA / affordability scenario: First use, 10% down (1.120048ms)
✔ Independent FHA / VA / affordability scenario: Subsequent use, no down payment (1.196663ms)
✔ Independent FHA / VA / affordability scenario: Exemption assumed established (1.033008ms)
✔ Independent FHA / VA / affordability scenario: First use plus tax, insurance and HOA (1.167089ms)
✔ Independent FHA / VA / affordability scenario: Prior use only for a manufactured home (1.859266ms)
✔ Independent FHA / VA / affordability scenario: Base: USD 500 monthly other debt (0.083685ms)
✔ Independent FHA / VA / affordability scenario: USD 1,000 monthly other debt (0.044987ms)
✔ Independent FHA / VA / affordability scenario: 2% annual property tax (0.082383ms)
✔ Independent FHA / VA / affordability scenario: USD 300 monthly HOA (0.04007ms)
✔ Independent FHA / VA / affordability scenario: USD 2,500 fixed housing budget (0.042945ms)
✔ Independent FHA / VA / affordability scenario: Base income + 1% annual maintenance (0.082924ms)
✔ Independent FHA / VA / affordability scenario: USD 2,500 budget; USD 100,000 cash down (0.052619ms)
✔ Ten task presets and twenty-one comparisons restore every supported field (8.530073ms)
✔ FHA lower appraisal changes premium terms and extra principal preserves the original MIP baseline (2.058324ms)
✔ VA cash, property costs and the narrow prior-use category stay separate (0.085118ms)
✔ Affordability allocates maintenance and fixed cash without converting them to approvals (0.115753ms)
✔ WACC fixtures use percentage units, debt-only tax shield and exact financing weights (1.016763ms)
✔ CAPM input modes agree without subtracting the risk-free rate twice (0.335793ms)
✔ Fixed-bond results match independent 60-digit Decimal cash-flow fixtures (0.401572ms)
✔ Bond derivatives agree with finite differences and small-shock convexity improves the approximation (0.169354ms)
✔ CD contract days, months, known penalties and principal loss reconcile (0.433009ms)
✔ Cash runway distinguishes reserves, operating generation and adjusted financing history (0.379749ms)
✔ New guide presets restore every mode and validate published numbers through lazy client dispatch (4.302777ms)
✔ All thirteen modes match independent Decimal numerical fixtures (1.312576ms)
✔ Temporary subsidy never changes contract amortization or lender payment (1.200539ms)
✔ Short-put loss, breakeven, fees and collateral stay distinct (0.30057ms)
✔ PI starts future flows at period one and can rank differently from NPV (0.221943ms)
✔ ROE does not disguise undefined or economically misleading denominators (0.181422ms)
✔ SEPP first-year tables, rate ceiling and dates obey the disclosed scope (0.506419ms)
✔ Every published mode has a complete working preset, lazy dispatch and indexable content cluster (10.048728ms)
✔ All sixteen modes match thirty independent Decimal fixtures (1.289873ms)
✔ Reward units, annual caps and recurring bonus treatment remain separate (0.491707ms)
✔ Flat plan comparison preserves signed advantages and honest crossing states (0.382674ms)
✔ Trade-ratio zero denominators never manufacture infinite or healthy multiples (0.325188ms)
✔ Standalone ratios and both CCC financial modes reconcile with the same definitions (0.588482ms)
✔ ROIC loss taxes, capital crossings and WACC point spreads have explicit meanings (0.476064ms)
✔ Coverage uses same-period interest, handles zero expense and preserves signed tax bridges (0.248713ms)
✔ Every published mode has complete presets, lazy dispatch, source context and an indexable content cluster (8.620328ms)
✔ Independent Decimal / calendar reference: basis-point / Convert 25 bps to 0.25% and 0.0025 (0.29991ms)
✔ Independent Decimal / calendar reference: basis-point / A 1.25% rate quantity equals 125 bps (0.162193ms)
✔ Independent Decimal / calendar reference: basis-point / A 0.0025 decimal fraction equals 25 bps (0.170866ms)
✔ Independent Decimal / calendar reference: basis-point / A move from 5% to 5.25% is 25 bps, not a 25% rise (0.209784ms)
✔ Independent Decimal / calendar reference: basis-point / A fall from 5% to 4.5% is negative 50 bps (0.22031ms)
✔ Independent Decimal / calendar reference: basis-point / Apply 25 bps to a fixed $200,000 base (0.184927ms)
✔ Independent Decimal / calendar reference: prorated-rent / Fifteen January days at $2,000 monthly rent (0.129735ms)
✔ Independent Decimal / calendar reference: prorated-rent / The same fifteen days with a 30-day denominator (0.135112ms)
✔ Independent Decimal / calendar reference: prorated-rent / Split four billable days across January and February (0.152629ms)
✔ Independent Decimal / calendar reference: prorated-rent / Count February 29 in a leap-year partial month (0.0596ms)
✔ Independent Decimal / calendar reference: prorated-rent / Use a fixed 365-day annual denominator (0.047421ms)
✔ Independent Decimal / calendar reference: prorated-rent / Use 366 annual days for the leap-year illustration (0.076995ms)
✔ Independent Decimal / calendar reference: prorated-rent / Use a confirmed count of fifteen days in a 31-day month (0.0464ms)
✔ Independent Decimal / calendar reference: prorated-rent / Zero billable days produces a zero partial rent charge (0.035192ms)
✔ Independent Decimal / calendar reference: operating-cash-flow / Reconcile $120,000 net income to $130,000 operating cash flow (0.049745ms)
✔ Independent Decimal / calendar reference: operating-cash-flow / Replace the component changes with one $20,000 operating NWC increase (0.0339ms)
✔ Independent Decimal / calendar reference: operating-cash-flow / Cross-check $600,000 receipts against $470,000 operating payments (0.04019ms)
✔ Independent Decimal / calendar reference: operating-cash-flow / A $30,000 receivables decrease releases cash in the bridge (0.034922ms)
✔ Independent Decimal / calendar reference: operating-cash-flow / A net loss can coexist with a further operating cash outflow (0.031297ms)
✔ Basis-point units round trip and absolute changes stay distinct from relative growth (2.743831ms)
✔ Rent dates are inclusive, leap-aware, timezone-independent and split monthly (0.630795ms)
✔ Operating cash flow reconciles direct, component and aggregate inputs with signed cash effects (0.283014ms)
✔ New financial tasks have complete reproducible presets and identical lazy-client calculations (4.800262ms)
✔ independent monthly-payment and zero-interest fixtures (0.098577ms)
✔ compound and ordinary annuity fixtures (0.057917ms)
✔ amortization conserves principal and caps final payment (0.106951ms)
✔ rate conversion preserves annual effective yield (0.05339ms)
✔ IRR normal, multiple roots, no root (0.693169ms)
✔ negative amortization rejected and zero-rate duration (0.119779ms)
✔ official 2026 bracket boundaries (0.098598ms)
✔ debt avalanche zero-rate independent fixture (0.091227ms)
✔ scope preserves financial entries, evergreen tools and four mortgage decision tools (0.433349ms)
✔ default numeric smoke: mortgage/monthly (1.199657ms)
✔ default numeric smoke: mortgage/biweekly (1.370774ms)
✔ default numeric smoke: amortization/schedule (0.20712ms)
✔ default numeric smoke: mortgage-payoff/remaining-extra (0.231377ms)
✔ default numeric smoke: mortgage-payoff/remaining-normal (0.174601ms)
✔ default numeric smoke: mortgage-payoff/remaining-biweekly (0.269804ms)
✔ default numeric smoke: mortgage-payoff/remaining-all (0.07999ms)
✔ default numeric smoke: mortgage-payoff/known-extra (0.083114ms)
✔ default numeric smoke: mortgage-payoff/known-normal (0.073039ms)
✔ default numeric smoke: mortgage-payoff/known-biweekly (0.125718ms)
✔ default numeric smoke: mortgage-payoff/known-all (0.122834ms)
✔ default numeric smoke: house-affordability/income (0.049885ms)
✔ default numeric smoke: house-affordability/budget (0.032789ms)
✔ default numeric smoke: rent/affordability (0.051988ms)
✔ default numeric smoke: debt-to-income-ratio/ratio (0.059029ms)
✔ default numeric smoke: refinance/balance (0.143615ms)
✔ default numeric smoke: refinance/original (0.119739ms)
✔ default numeric smoke: rental-property/projection (0.15374ms)
✔ default numeric smoke: apr/loan (0.312639ms)
✔ default numeric smoke: apr/mortgage (0.311036ms)
✔ default numeric smoke: fha-loan/monthly (0.930865ms)
✔ default numeric smoke: fha-loan/biweekly (1.026728ms)
✔ default numeric smoke: va-mortgage/monthly (0.944585ms)
✔ default numeric smoke: va-mortgage/biweekly (0.987229ms)
✔ default numeric smoke: home-equity-loan/loan (0.278708ms)
✔ default numeric smoke: heloc/draw-repay (0.848572ms)
✔ default numeric smoke: heloc/maximum-credit (0.044026ms)
✔ default numeric smoke: down-payment/price (0.037025ms)
✔ default numeric smoke: down-payment/cash (0.037506ms)
✔ default numeric smoke: down-payment/percent (0.079148ms)
✔ default numeric smoke: rent-vs-buy/comparison (0.273159ms)
✔ default numeric smoke: auto-loan/payment (0.081312ms)
✔ default numeric smoke: auto-loan/price (0.083716ms)
✔ default numeric smoke: cash-back-or-low-interest/compare (0.040691ms)
✔ default numeric smoke: auto-lease/payment (0.032829ms)
✔ default numeric smoke: auto-lease/price (0.084166ms)
✔ default numeric smoke: interest/accumulation (0.096795ms)
✔ default numeric smoke: investment/end (0.067471ms)
✔ default numeric smoke: investment/contribution (0.12032ms)
✔ default numeric smoke: investment/return (1.338946ms)
✔ default numeric smoke: investment/starting (0.130997ms)
✔ default numeric smoke: investment/length (4.648586ms)
✔ default numeric smoke: finance/fv (0.067832ms)
✔ default numeric smoke: finance/pmt (0.039409ms)
✔ default numeric smoke: finance/i-y (0.051076ms)
✔ default numeric smoke: finance/n (0.089053ms)
✔ default numeric smoke: finance/pv (0.037166ms)
✔ default numeric smoke: compound-interest/growth (0.074882ms)
✔ default numeric smoke: compound-interest/conversion (0.042013ms)
✔ default numeric smoke: interest-rate/rate (0.041242ms)
✔ default numeric smoke: savings/accumulation (0.051367ms)
✔ default numeric smoke: savings/goal-contribution (0.083315ms)
✔ default numeric smoke: savings/goal-time (1.420218ms)
✔ default numeric smoke: simple-interest/balance (0.046269ms)
✔ default numeric smoke: simple-interest/principal (0.031237ms)
✔ default numeric smoke: simple-interest/years (0.024457ms)
✔ default numeric smoke: simple-interest/rate (0.025688ms)
✔ default numeric smoke: cd/accumulation (0.051838ms)
✔ default numeric smoke: bond/price (0.037136ms)
✔ default numeric smoke: bond/face (0.038047ms)
✔ default numeric smoke: bond/yield (0.041432ms)
✔ default numeric smoke: bond/years (0.040871ms)
✔ default numeric smoke: bond/coupon (0.061653ms)
✔ default numeric smoke: bond/dated (0.169164ms)
✔ default numeric smoke: mutual-fund/projection (0.098187ms)
✔ default numeric smoke: average-return/returns (0.051827ms)
✔ default numeric smoke: average-return/cashflows (0.157566ms)
✔ default numeric smoke: average-return/variable-periods (0.054102ms)
✔ default numeric smoke: irr/fixed (0.077226ms)
✔ default numeric smoke: irr/irregular (0.059369ms)
✔ default numeric smoke: roi/length (0.032699ms)
✔ default numeric smoke: roi/dates (0.077155ms)
✔ default numeric smoke: payback-period/fixed (0.060821ms)
✔ default numeric smoke: payback-period/irregular (0.036875ms)
✔ default numeric smoke: present-value/lump (0.028603ms)
✔ default numeric smoke: present-value/annuity (0.024507ms)
✔ default numeric smoke: future-value/growth (0.029985ms)
✔ default numeric smoke: retirement/required (0.050827ms)
✔ default numeric smoke: retirement/saving (0.032139ms)
✔ default numeric smoke: retirement/withdrawal (0.0333ms)
✔ default numeric smoke: retirement/longevity (0.221152ms)
✔ default numeric smoke: 401k/projection (0.152248ms)
✔ default numeric smoke: 401k/roth-vs-traditional (0.14ms)
✔ default numeric smoke: 401k/early (0.059189ms)
✔ default numeric smoke: 401k/match (0.108363ms)
✔ default numeric smoke: 401k/tax-savings (0.104266ms)
✔ default numeric smoke: pension/lump (0.096444ms)
✔ default numeric smoke: pension/survivor (0.092108ms)
✔ default numeric smoke: pension/longer (0.084316ms)
✔ default numeric smoke: social-security/ideal (0.337155ms)
✔ default numeric smoke: social-security/compare (0.094302ms)
✔ default numeric smoke: annuity/growth (0.089595ms)
✔ default numeric smoke: annuity-payout/length (0.061092ms)
✔ default numeric smoke: annuity-payout/payment (0.054662ms)
✔ default numeric smoke: roth-ira/comparison (0.046409ms)
✔ default numeric smoke: ira/comparison (0.051527ms)
✔ default numeric smoke: rmd/annual (0.044817ms)
✔ default numeric smoke: income-tax/federal (0.313891ms)
✔ default numeric smoke: salary/conversion (0.049163ms)
✔ default numeric smoke: marriage-tax/comparison (0.339588ms)
✔ default numeric smoke: estate-tax/federal (0.058518ms)
✔ default numeric smoke: take-home-paycheck/source-paycheck (0.115203ms)
✔ default numeric smoke: take-home-paycheck/paycheck (0.096004ms)
✔ default numeric smoke: loan/amortized (0.136975ms)
✔ default numeric smoke: loan/deferred (0.04037ms)
✔ default numeric smoke: loan/bond (0.030776ms)
✔ default numeric smoke: payment/term (0.09353ms)
✔ default numeric smoke: payment/payment (0.083425ms)
✔ default numeric smoke: currency/manual (0.0402ms)
✔ default numeric smoke: currency/snapshot (0.115583ms)
✔ default numeric smoke: inflation/historical (0.099679ms)
✔ default numeric smoke: inflation/forward (0.033881ms)
✔ default numeric smoke: inflation/backward (0.025258ms)
✔ default numeric smoke: inflation/custom (0.025248ms)
✔ default numeric smoke: sales-tax/after (0.083455ms)
✔ default numeric smoke: sales-tax/before (0.030356ms)
✔ default numeric smoke: sales-tax/rate (0.022144ms)
✔ default numeric smoke: credit-card/payment (0.05354ms)
✔ default numeric smoke: credit-card/term (0.041052ms)
✔ default numeric smoke: credit-card/minimum (0.350034ms)
✔ default numeric smoke: credit-cards-payoff/avalanche (0.139599ms)
✔ default numeric smoke: debt-payoff/avalanche (0.084467ms)
✔ default numeric smoke: debt-payoff/snowball (0.137295ms)
✔ default numeric smoke: debt-consolidation/comparison (0.12687ms)
✔ default numeric smoke: repayment/extra-payments (0.078448ms)
✔ default numeric smoke: repayment/term (0.057847ms)
✔ default numeric smoke: repayment/payment (0.05326ms)
✔ default numeric smoke: student-loan/normal (0.071036ms)
✔ default numeric smoke: student-loan/solve-payment (0.056775ms)
✔ default numeric smoke: student-loan/solve-principal (0.036134ms)
✔ default numeric smoke: student-loan/solve-rate (0.211266ms)
✔ default numeric smoke: student-loan/solve-term (0.064496ms)
✔ default numeric smoke: student-loan/extra (0.080991ms)
✔ default numeric smoke: student-loan/all (0.043064ms)
✔ default numeric smoke: student-loan/projection (0.204186ms)
✔ default numeric smoke: college-cost/planning (0.08017ms)
✔ default numeric smoke: vat/any-two (0.06002ms)
✔ default numeric smoke: depreciation/straight (0.052549ms)
✔ default numeric smoke: depreciation/declining (0.034562ms)
✔ default numeric smoke: depreciation/syd (0.031788ms)
✔ default numeric smoke: margin/revenue (0.037547ms)
✔ default numeric smoke: margin/cost (0.025518ms)
✔ default numeric smoke: margin/margin (0.022514ms)
✔ default numeric smoke: margin/profit (0.023435ms)
✔ default numeric smoke: margin/stock (0.046089ms)
✔ default numeric smoke: margin/currency (0.030055ms)
✔ default numeric smoke: margin/markup (0.03307ms)
✔ default numeric smoke: discount/percent (0.029664ms)
✔ default numeric smoke: discount/amount (0.023826ms)
✔ default numeric smoke: discount/original (0.030917ms)
✔ default numeric smoke: discount/rate (0.027541ms)
✔ default numeric smoke: discount/stacked (0.028994ms)
✔ default numeric smoke: business-loan/repayment (0.092669ms)
✔ default numeric smoke: personal-loan/repayment (0.080841ms)
✔ default numeric smoke: boat-loan/payment (0.074582ms)
✔ default numeric smoke: boat-loan/price (0.070105ms)
✔ default numeric smoke: lease/rate (0.03398ms)
✔ default numeric smoke: lease/payment (0.041082ms)
✔ default numeric smoke: budget/budget (0.141001ms)
✔ default numeric smoke: commission/any-two (0.048853ms)
✔ default numeric smoke: commission/commission (0.027241ms)
✔ default numeric smoke: commission/sales (0.026109ms)
✔ default numeric smoke: commission/rate (0.06697ms)
✔ default numeric smoke: commission/tiered (0.096184ms)
✔ default numeric smoke: percentage/of (0.036705ms)
✔ default numeric smoke: percentage/change (0.051487ms)
✔ default numeric smoke: percentage/ratio (0.027721ms)
✔ default numeric smoke: tip-bill-split/split (0.162043ms)
✔ default numeric smoke: date/difference (0.052549ms)
✔ default numeric smoke: date/add (0.09999ms)
✔ default numeric smoke: unit-converter/length (0.152658ms)
✔ default numeric smoke: unit-converter/mass (0.034872ms)
✔ default numeric smoke: unit-converter/temperature (0.09388ms)
✔ default numeric smoke: unit-converter/area (0.076134ms)
✔ default numeric smoke: unit-converter/volume (0.038527ms)
✔ default numeric smoke: unit-converter/speed (0.027732ms)
✔ default numeric smoke: scientific/evaluate (0.209304ms)
✔ default numeric smoke: markup/price (0.044036ms)
✔ default numeric smoke: markup/reverse (0.026961ms)
✔ default numeric smoke: markup/margin (0.071417ms)
✔ default numeric smoke: markup/convert (0.029124ms)
✔ default numeric smoke: markup/compare (0.034642ms)
✔ default numeric smoke: cagr/rate (0.029754ms)
✔ default numeric smoke: cagr/ending (0.02703ms)
✔ default numeric smoke: cagr/beginning (0.024967ms)
✔ default numeric smoke: cagr/dates (0.036966ms)
✔ default numeric smoke: emergency-fund/goal (0.029684ms)
✔ default numeric smoke: emergency-fund/plan (0.025187ms)
✔ default numeric smoke: break-even/units (0.027982ms)
✔ default numeric smoke: break-even/profit (0.0263ms)
✔ default numeric smoke: break-even/price (0.027101ms)
✔ default numeric smoke: investment-fee/impact (0.043175ms)
✔ default numeric smoke: investment-fee/compare (0.040921ms)
✔ default numeric smoke: real-return/rate (0.028222ms)
✔ default numeric smoke: real-return/value (0.028282ms)
✔ default numeric smoke: real-return/nominal (0.023535ms)
✔ default numeric smoke: pmi/estimate (0.262414ms)
✔ default numeric smoke: pmi/quote (0.314912ms)
✔ default numeric smoke: pmi/cancellation (0.225118ms)
✔ default numeric smoke: biweekly-mortgage/biweekly (0.338567ms)
✔ default numeric smoke: discount-points/compare (0.169664ms)
✔ default numeric smoke: mortgage-recast/compare (0.444416ms)
✔ default numeric smoke: tax-equivalent-yield/compare (0.071928ms)
✔ default numeric smoke: treasury-bill/discount (0.164316ms)
✔ default numeric smoke: treasury-bill/price (0.053431ms)
✔ default numeric smoke: roas/actual (0.038037ms)
✔ default numeric smoke: roas/break-even (0.031657ms)
✔ default numeric smoke: roas/target (0.049174ms)
✔ default numeric smoke: landed-cost/shipment (0.04648ms)
✔ default numeric smoke: quick-ratio/components (0.031667ms)
✔ default numeric smoke: quick-ratio/exclusions (0.028823ms)
✔ default numeric smoke: current-ratio/totals (0.02615ms)
✔ default numeric smoke: current-ratio/components (0.03321ms)
✔ default numeric smoke: coast-fire/coast (0.086159ms)
✔ default numeric smoke: noi/operating-income (0.048953ms)
✔ default numeric smoke: fire/plan (0.053931ms)
✔ default numeric smoke: mirr/cashflows (0.124586ms)
✔ default numeric smoke: fat-fire/plan (0.116865ms)
✔ default numeric smoke: lean-fire/plan (0.100681ms)
✔ default numeric smoke: debt-snowball/snowball (0.126009ms)
✔ default numeric smoke: debt-avalanche/avalanche (0.090957ms)
✔ default numeric smoke: hsa/contribution (0.056315ms)
✔ default numeric smoke: hsa/growth (0.044547ms)
✔ default numeric smoke: self-employment-tax/annual (0.07356ms)
✔ default numeric smoke: barista-fire/plan (0.08698ms)
✔ default numeric smoke: brrrr/deal (0.096424ms)
✔ default numeric smoke: cash-on-cash-return/simple (0.040441ms)
✔ default numeric smoke: cash-on-cash-return/property (0.083235ms)
✔ default numeric smoke: mortgage-vs-invest/compare (0.23405ms)
✔ default numeric smoke: house-hacking/living (0.165138ms)
✔ default numeric smoke: covered-call/expiry (0.10669ms)
✔ default numeric smoke: drip/projection (0.097356ms)
✔ default numeric smoke: roth-conversion-ladder/bridge (0.142424ms)
✔ default numeric smoke: credit-card-minimum-payment/minimum (0.13331ms)
✔ default numeric smoke: cap-rate/noi (0.043254ms)
✔ default numeric smoke: cap-rate/rental (0.048703ms)
✔ default numeric smoke: seller-financing/amortized (0.05994ms)
✔ default numeric smoke: seller-financing/interest-only (0.111557ms)
✔ default numeric smoke: fix-and-flip/project (0.069134ms)
✔ default numeric smoke: stock-profit/trade (0.083545ms)
✔ default numeric smoke: stock-average/purchases (0.061663ms)
✔ default numeric smoke: stock-average/average-down (0.038859ms)
✔ default numeric smoke: retirement-withdrawal/longevity (0.131937ms)
✔ default numeric smoke: retirement-withdrawal/budget (0.831486ms)
✔ default numeric smoke: retirement-withdrawal/rate (0.081162ms)
✔ default numeric smoke: retirement-withdrawal/nest-egg (0.109243ms)
✔ default numeric smoke: balance-transfer/transfer (0.072719ms)
✔ default numeric smoke: balance-transfer/offers (0.052158ms)
✔ default numeric smoke: dscr/rental-loan (0.040811ms)
✔ default numeric smoke: dscr/noi (0.040832ms)
✔ default numeric smoke: fsa/health (0.057977ms)
✔ default numeric smoke: closing-cost/buyer (0.047151ms)
✔ default numeric smoke: closing-cost/seller (0.075773ms)
✔ default numeric smoke: 1031-exchange/exchange (0.042443ms)
✔ default numeric smoke: 1031-exchange/deadlines (0.067651ms)
✔ default numeric smoke: home-maintenance-cost/allowance (0.038738ms)
✔ default numeric smoke: home-maintenance-cost/components (0.092539ms)
✔ default numeric smoke: vacancy-rate/snapshot (0.243815ms)
✔ default numeric smoke: vacancy-rate/period (0.069804ms)
✔ default numeric smoke: credit-utilization/cards (0.059218ms)
✔ default numeric smoke: dca/prices (0.052568ms)
✔ default numeric smoke: rule-of-72/time (0.035293ms)
✔ default numeric smoke: rule-of-72/return (0.029013ms)
✔ default numeric smoke: capital-gains-tax/sale (0.051627ms)
✔ default numeric smoke: cd-ladder/ladder (0.304436ms)
✔ default numeric smoke: npv/periodic (0.098979ms)
✔ default numeric smoke: npv/dated (0.212999ms)
✔ default numeric smoke: lease-vs-buy-car/comparison (0.085488ms)
✔ default numeric smoke: mortgage-comparison/offers (0.111027ms)
✔ default numeric smoke: inventory-turnover/ratio (0.038418ms)
✔ default numeric smoke: inventory-turnover/average (0.029455ms)
✔ default numeric smoke: inventory-turnover/target (0.037286ms)
✔ default numeric smoke: sba-loan/7a (0.126359ms)
✔ default numeric smoke: sba-loan/504 (0.122523ms)
✔ default numeric smoke: wacc/standard (0.047231ms)
✔ default numeric smoke: wacc/preferred (0.034212ms)
✔ default numeric smoke: capm/market (0.034221ms)
✔ default numeric smoke: capm/premium (0.028513ms)
✔ default numeric smoke: cd-early-withdrawal-penalty/days (0.034752ms)
✔ default numeric smoke: cd-early-withdrawal-penalty/months (0.028172ms)
✔ default numeric smoke: cd-early-withdrawal-penalty/dollars (0.02682ms)
✔ default numeric smoke: burn-rate/monthly (0.031758ms)
✔ default numeric smoke: burn-rate/history (0.029945ms)
✔ default numeric smoke: bond-duration/fixed (0.04637ms)
✔ default numeric smoke: mortgage-buydown/2-1 (0.165328ms)
✔ default numeric smoke: mortgage-buydown/3-2-1 (0.169003ms)
✔ default numeric smoke: mortgage-buydown/1-0 (0.128112ms)
✔ default numeric smoke: mortgage-buydown/1-1 (0.222233ms)
✔ default numeric smoke: cash-secured-put/expiration (0.089474ms)
✔ default numeric smoke: profitability-index/known-pv (0.080661ms)
✔ default numeric smoke: profitability-index/periodic (0.094031ms)
✔ default numeric smoke: return-on-equity/average (0.099159ms)
✔ default numeric smoke: return-on-equity/balances (0.051828ms)
✔ default numeric smoke: return-on-equity/dupont (0.054773ms)
✔ default numeric smoke: 72t/rmd (0.09346ms)
✔ default numeric smoke: 72t/amortization (0.094812ms)
✔ default numeric smoke: 72t/annuitization (0.063655ms)
✔ default numeric smoke: credit-card-rewards/cashback (0.093921ms)
✔ default numeric smoke: credit-card-rewards/points (0.067862ms)
✔ default numeric smoke: credit-card-rewards/compare (0.055763ms)
✔ default numeric smoke: accounts-receivable-turnover/average (0.225959ms)
✔ default numeric smoke: accounts-receivable-turnover/balances (0.037086ms)
✔ default numeric smoke: days-payable-outstanding/purchases (0.1129ms)
✔ default numeric smoke: days-payable-outstanding/balances (0.041041ms)
✔ default numeric smoke: days-payable-outstanding/cogs (0.030136ms)
✔ default numeric smoke: cash-conversion-cycle/days (0.034241ms)
✔ default numeric smoke: cash-conversion-cycle/purchases (0.393159ms)
✔ default numeric smoke: cash-conversion-cycle/cogs (0.049344ms)
✔ default numeric smoke: roic/nopat (0.033781ms)
✔ default numeric smoke: roic/ebit (0.029774ms)
✔ default numeric smoke: roic/balances (0.027061ms)
✔ default numeric smoke: interest-coverage-ratio/ebit (0.033601ms)
✔ default numeric smoke: interest-coverage-ratio/bridge (0.028993ms)
✔ default numeric smoke: stock-split/single (0.083335ms)
✔ default numeric smoke: stock-split/chain (0.108443ms)
✔ default numeric smoke: customer-acquisition-cost/total (0.206579ms)
✔ default numeric smoke: customer-acquisition-cost/itemized (0.052058ms)
✔ default numeric smoke: dividend-discount-model/stable (0.056835ms)
✔ default numeric smoke: dividend-discount-model/two-stage (0.040951ms)
✔ default numeric smoke: earnings-per-share/known-average (0.082023ms)
✔ default numeric smoke: earnings-per-share/weighted-schedule (0.101251ms)
✔ default numeric smoke: sharpe-ratio/statistics (0.112008ms)
✔ default numeric smoke: sharpe-ratio/return-series (0.11365ms)
✔ default numeric smoke: black-scholes/european (2.428719ms)
✔ default numeric smoke: basis-point/convert (0.332709ms)
✔ default numeric smoke: basis-point/rate-change (0.154592ms)
✔ default numeric smoke: basis-point/amount (0.178378ms)
✔ default numeric smoke: prorated-rent/dates (0.069464ms)
✔ default numeric smoke: prorated-rent/days (0.036455ms)
✔ default numeric smoke: operating-cash-flow/indirect (0.037496ms)
✔ default numeric smoke: operating-cash-flow/nwc (0.027201ms)
✔ default numeric smoke: operating-cash-flow/direct (0.032218ms)
✔ default numeric smoke: business-line-of-credit/interest (0.041101ms)
✔ default numeric smoke: business-line-of-credit/ledger (0.115754ms)
✔ default numeric smoke: business-line-of-credit/paydown (0.043495ms)
✔ default numeric smoke: triple-net-lease/quoted (0.064477ms)
✔ default numeric smoke: triple-net-lease/building (0.060641ms)
✔ default numeric smoke: arm-mortgage/scenario (0.264767ms)
✔ default numeric smoke: arm-mortgage/upward-caps (0.211697ms)
✔ default numeric smoke: portfolio-rebalancing/trades (0.151507ms)
✔ default numeric smoke: portfolio-rebalancing/contributions (0.082804ms)
✔ default numeric smoke: sortino-ratio/statistics (0.046069ms)
✔ default numeric smoke: sortino-ratio/return-series (0.056335ms)
✔ default numeric smoke: gross-rent-multiplier/grm (0.039519ms)
✔ default numeric smoke: gross-rent-multiplier/price (0.031087ms)
✔ default numeric smoke: gross-rent-multiplier/rent (0.104396ms)
✔ default numeric smoke: debt-to-equity-ratio/snapshot (0.078358ms)
✔ default numeric smoke: debt-to-equity-ratio/changes (0.046429ms)
✔ default numeric smoke: sustainable-growth-rate/ratios (0.043084ms)
✔ default numeric smoke: sustainable-growth-rate/financials (0.086289ms)
✔ default numeric smoke: sustainable-growth-rate/target (0.12688ms)
✔ default numeric smoke: cash-advance-fee/cost (0.065478ms)
✔ default numeric smoke: cobra-cost/contributions (0.041061ms)
✔ default numeric smoke: cobra-cost/premium (0.030796ms)
✔ default numeric smoke: ebitda/net-income (0.034121ms)
✔ default numeric smoke: ebitda/operating-income (0.029704ms)
✔ default numeric smoke: invoice-factoring/fees (0.090466ms)
✔ default numeric smoke: average-daily-balance/ledger (0.073681ms)
✔ default numeric smoke: average-daily-balance/segments (0.040251ms)
✔ default numeric smoke: construction-loan/draws (0.063064ms)
✔ default numeric smoke: bond-ladder/coupon-bonds (0.174472ms)
✔ default numeric smoke: bond-ladder/treasury-bills (0.158468ms)
✔ default numeric smoke: irmaa/known-magi (0.09972ms)
✔ default numeric smoke: irmaa/agi-bridge (0.0665ms)
✔ default numeric smoke: rsu-tax/delivery (0.089143ms)
✔ default numeric smoke: rsu-tax/sale (0.070816ms)
✔ default numeric smoke: espp-tax/known-price (0.076254ms)
✔ default numeric smoke: espp-tax/discount-price (0.059619ms)
✔ default numeric smoke: return-on-assets/balances (0.050085ms)
✔ default numeric smoke: return-on-assets/known-average (0.041172ms)
✔ default numeric smoke: assumable-mortgage/cash-gap (0.065488ms)
✔ default numeric smoke: assumable-mortgage/financed-gap (0.114852ms)
✔ default numeric smoke: merchant-cash-advance/fixed-remittances (0.809603ms)
✔ default numeric smoke: merchant-cash-advance/sales-holdback (0.541461ms)
✔ default numeric smoke: backdoor-roth-ira/conversion-only (0.098828ms)
✔ default numeric smoke: backdoor-roth-ira/full-year (0.078187ms)
✔ empty input and numeric overflow never return a result (0.344266ms)
✔ Extra repayment dates reject fractional periods instead of silently dropping payments (1.102923ms)
✔ Scheduled extra repayments conserve principal, cap oversize extras and honor start dates (0.201752ms)
✔ Student loan extra repayment rejects fractional one-time month through the public calculator (0.146249ms)
✔ Scope labels follow the selected tax year and the actual 401k task (0.163555ms)
✔ Compound growth is the bare-page default while rate conversion stays addressable (0.185788ms)
✔ Calendar validation distinguishes actual leap days from normalized impossible dates (0.209674ms)
✔ Dated cash-flow errors identify the original textarea row and reject malformed amounts (0.278978ms)
✔ Valid dated returns preserve actual/365 timing, whitespace and chronological sorting (0.216664ms)
✔ Sharing covers every financial calculator alongside the everyday extension, excluding directories (1.289622ms)
✔ All 264 remaining financial modes preserve their complete input fragment round trips (65.251718ms)
✔ Tax years, selected currencies, reference dates and signed marriage outcomes survive export preparation (1.722692ms)
✔ Decimal60 budget FIRE lean-fire/default (0.717295ms)
✔ Decimal60 budget FIRE fat-fire/default (0.299169ms)
✔ Decimal60 budget FIRE lean-fire/tax-buffer (0.288522ms)
✔ Decimal60 budget FIRE fat-fire/tax-buffer (0.212849ms)
✔ Decimal60 budget FIRE lean-fire/zero-real (0.181421ms)
✔ Decimal60 budget FIRE fat-fire/funded (0.166119ms)
✔ Decimal60 budget FIRE lean-fire/negative-growth (0.162413ms)
✔ Decimal60 budget FIRE fat-fire/unreached (0.171587ms)
✔ Monthly and annual budget units, taxes and buffer reconcile without double counting (0.185337ms)
✔ Budget comparisons preserve buffer and withdrawal assumptions and omit nonpositive budgets (0.23352ms)
✔ Both budget calculators reject missing, negative, zero-total and nonfinite inputs (0.489544ms)
✔ Lazy calculation and share restoration match the server budget projection (0.817475ms)
✔ One canonical tool per FIRE budget, with distinct guides and mutual cluster links (0.114201ms)
✔ Amortization first row explains interest and principal, including immediate extras only (0.4407ms)
✔ Positive-rate row reconciles first-month interest and remaining principal (0.277706ms)
✔ Changing-minimum result shows principal rather than treating all payment as interest (0.381422ms)
✔ Small balances and oversize extra payments retain final-payment caps (0.197406ms)
✔ An empty schedule or unrelated calculator never receives invented first-payment figures (0.097116ms)
✔ Independent existing-task example: rent-dates (0.378036ms)
✔ Independent existing-task example: rent-days-30 (0.17328ms)
✔ Independent existing-task example: rent-leap (0.236485ms)
✔ Independent existing-task example: bps-convert (0.439959ms)
✔ Independent existing-task example: bps-change (0.488833ms)
✔ Independent existing-task example: bps-amount (0.317236ms)
✔ Independent existing-task example: credit-weighted (0.187341ms)
✔ Independent existing-task example: credit-target (0.16655ms)
✔ Independent existing-task example: ocf-indirect (0.171046ms)
✔ Independent existing-task example: ocf-nwc (0.135022ms)
✔ Independent existing-task example: ocf-direct (0.135303ms)
✔ Independent existing-task example: loc-interest (0.225197ms)
✔ Independent existing-task example: loc-ledger (0.343625ms)
✔ Independent existing-task example: loc-paydown (0.187441ms)
✔ Independent existing-task example: rent-full-30 (0.161863ms)
✔ Independent existing-task example: bps-one-percent (0.675171ms)
✔ Independent existing-task example: bps-decimal (0.314832ms)
✔ Independent existing-task example: bps-negative (0.394211ms)
✔ Independent existing-task example: credit-zero-limit (0.219699ms)
✔ Independent existing-task example: ocf-receivables-down (0.180931ms)
✔ Independent existing-task example: ocf-profit-positive-cash-negative (0.174441ms)
✔ Independent existing-task example: loc-360 (0.250496ms)
✔ Fourteen visible task entries restore all inputs and existing supported modes (0.982262ms)
✔ Comparison-guide answers expose all 21 reviewed links and stable anchors (18.905349ms)
✔ Original guide answers, tables, sources, examples and numerical dates are preserved (0.693479ms)
✔ Task content separates ratios, day-count methods and daily-credit versus payment assumptions (0.227641ms)
✔ Five FAQ refreshes retain anchored calculation links and correct review dates (0.197856ms)
✔ New FAQ illustrations reproduce payment, timing and IRA cap behavior (0.786759ms)
✔ New comparison page coverage: cd-ladder (2.012135ms)
✔ Independent worked example: cd-ladder/Five equal rungs with a constant APY (0.42085ms)
✔ Independent worked example: cd-ladder/One CD maturing at the horizon (0.150245ms)
✔ Independent worked example: cd-ladder/Withdraw interest at each annual maturity (0.131086ms)
✔ New comparison lazy client, share and export: cd-ladder/ladder (0.735442ms)
✔ New comparison page coverage: npv (1.670213ms)
✔ Independent worked example: npv/Three annual receipts after an initial investment (0.178287ms)
✔ Independent worked example: npv/Monthly flows with an effective annual rate (0.161592ms)
✔ Independent worked example: npv/Actual dates across a leap year (0.143555ms)
✔ New comparison lazy client, share and export: npv/periodic (0.399729ms)
✔ New comparison lazy client, share and export: npv/dated (0.374471ms)
✔ New comparison page coverage: lease-vs-buy-car (1.572406ms)
✔ Independent worked example: lease-vs-buy-car/Compare cash purchase with a simple two-year lease (0.111337ms)
✔ Independent worked example: lease-vs-buy-car/Reconcile a remaining purchase loan (0.079219ms)
✔ Independent worked example: lease-vs-buy-car/Include excess mileage once over the full term (0.116164ms)
✔ New comparison lazy client, share and export: lease-vs-buy-car/comparison (0.557245ms)
✔ New comparison page coverage: mortgage-comparison (1.830933ms)
✔ Independent worked example: mortgage-comparison/Different terms with no interest or fees (0.111797ms)
✔ Independent worked example: mortgage-comparison/Upfront fees and financed fees at zero interest (0.087261ms)
✔ Independent worked example: mortgage-comparison/Extra principal reduces balance without becoming an expense (0.063055ms)
✔ New comparison lazy client, share and export: mortgage-comparison/offers (0.464847ms)
✔ CD ladder: equal APYs reconcile regardless of maturity timing (0.191497ms)
✔ CD ladder: independently compounded mixed rates and renewals (0.210015ms)
✔ CD ladder: withdrawn interest is retained, not compounded or spent (0.162253ms)
✔ CD ladder: no maturity before the horizon and zero rates (0.110475ms)
✔ CD ladder invalid row:  (0.10017ms)
✔ CD ladder invalid row: 0,12,4 (0.063415ms)
✔ CD ladder invalid row: 1000,12.5,4 (0.073079ms)
✔ CD ladder invalid row: 1000,0,4 (0.04652ms)
✔ CD ladder invalid row: 1000,12,-1 (0.041682ms)
✔ CD ladder invalid row: 1000,12,Infinity (0.042023ms)
✔ CD ladder invalid row: 1,000,12,4 (0.046049ms)
✔ CD ladder invalid row: 1000,12,4
1000,12,4
1000,12,4
 (0.044536ms)
✔ NPV matches independent high-precision discounted annuity (0.131757ms)
✔ NPV counts initial and later signed flows once at zero rate (0.093941ms)
✔ NPV monthly conversion and negative discount rates (0.106479ms)
✔ XNPV sorts dates, aggregates same-day effects, and uses leap-year ACT/365 (0.269944ms)
✔ XNPV invalid input: {"flows":"2026-02-30, 100"} (0.108082ms)
✔ XNPV invalid input: {"flows":"2026-13-01, 100"} (0.053279ms)
✔ XNPV invalid input: {"flows":"2026-1-01, 100"} (0.0396ms)
✔ XNPV invalid input: {"flows":"2026-01-01, NaN"} (0.103315ms)
✔ XNPV invalid input: {"rate":-100} (0.053581ms)
✔ XNPV invalid input: {"rate":1001} (0.039359ms)
✔ NPV upper and lower rate sensitivity bounds remain finite (0.162032ms)
✔ NPV long low-discount scenarios reject overflow (0.666509ms)
✔ Car purchase balance and net cost match independent closed-form Decimal values (0.121983ms)
✔ Car negative equity is added to cost and a paid-off loan stays zero (0.157656ms)
✔ Lease first payment is included once and mileage is prorated (0.088293ms)
✔ Car invalid input: {"loan":40000} (0.084767ms)
✔ Car invalid input: {"months":0} (0.137216ms)
✔ Car invalid input: {"months":36.5} (0.074722ms)
✔ Car invalid input: {"rate":-1} (0.110356ms)
✔ Car invalid input: {"per_mile":-0.25} (0.062153ms)
✔ Mortgage payment, balance and interest match independent Decimal reference (0.148763ms)
✔ Mortgage fees reconcile upfront and financed once (0.288463ms)
✔ Mortgage estimate uses contractual payments while extra principal lowers horizon interest (0.431576ms)
✔ Mortgage full payoff stops payments and interest for later horizon months (0.165088ms)
✔ Mortgage identical offers tie and small-principal fees have finite annual rates (0.204707ms)
✔ Mortgage invalid input: {"loan":0} (0.089014ms)
✔ Mortgage invalid input: {"a_term":1.5} (0.067701ms)
✔ Mortgage invalid input: {"a_fees":300000} (0.055893ms)
✔ Mortgage invalid input: {"horizon":601} (0.045328ms)
✔ Mortgage invalid input: {"a_fee_payment":"Invalid"} (0.049635ms)
✔ Independent Decimal additional-guide case 1: roth-conversion-ladder/bridge (0.266239ms)
✔ Independent Decimal additional-guide case 2: margin/margin (0.060501ms)
✔ Independent Decimal additional-guide case 3: heloc/draw-repay (0.519949ms)
✔ Independent Decimal additional-guide case 4: home-equity-loan/loan (0.217816ms)
✔ Independent Decimal additional-guide case 5: heloc/draw-repay (0.456995ms)
✔ Independent Decimal additional-guide case 6: personal-loan/repayment (0.076795ms)
✔ Independent Decimal additional-guide case 7: personal-loan/repayment (0.065448ms)
✔ Independent Decimal additional-guide case 8: credit-card/payment (0.055953ms)
✔ Independent fund / fees / CD example: 3% entry load; 1% annual expense (0.437706ms)
✔ Independent fund / fees / CD example: Annual expense rises to 2% (0.329514ms)
✔ Independent fund / fees / CD example: No entry load; 1% annual expense (0.308893ms)
✔ Independent fund / fees / CD example: Add a 2% final-balance exit charge (0.211918ms)
✔ Independent fund / fees / CD example: Same cash flows, no modeled charges (0.196064ms)
✔ Independent fund / fees / CD example: 0.20% fund fee; no advisor fee (0.147011ms)
✔ Independent fund / fees / CD example: Add a 1% advisor fee (0.063455ms)
✔ Independent fund / fees / CD example: Equivalent return already after fund fees (0.046269ms)
✔ Independent fund / fees / CD example: Net return plus a separate 1% advisor fee (0.10006ms)
✔ Independent fund / fees / CD example: Compare 0.20% and 0.05% fund fees (0.074351ms)
✔ Independent fund / fees / CD example: 6 months at 4% APY (0.064797ms)
✔ Independent fund / fees / CD example: 12 months at 4% APY (0.047301ms)
✔ Independent fund / fees / CD example: 14 months at 4% APY (0.045028ms)
✔ Independent fund / fees / CD example: 12 months at 4% nominal, compounded monthly (0.046489ms)
✔ Independent fund / fees / CD example: 12 months at 4% APY with 22% modeled tax (0.041061ms)
✔ Gross and equivalent net returns give matching balances without deducting the fund expense twice (0.087852ms)
✔ Mutual fund redemption applies the exit charge after the pre-exit schedule and preserves the no-charge counterfactual (0.123445ms)
✔ CD term, nominal/APY convention and tax timing remain separate (0.118097ms)
✔ All ten task entries and fifteen table rows restore complete executable input sets (1.29449ms)
✔ Updated guides preserve publication dates and the duplicated six-month CD example is merged (0.137396ms)
✔ Glossary independent example arithmetic: simple-interest (0.161422ms)
✔ Glossary independent example arithmetic: apy (0.059529ms)
✔ Glossary independent example arithmetic: inflation (0.04698ms)
✔ Glossary independent example arithmetic: time-value-of-money (0.042103ms)
✔ Glossary independent example arithmetic: return-on-investment (0.042684ms)
✔ Glossary independent example arithmetic: internal-rate-of-return (0.107701ms)
✔ Glossary independent example arithmetic: net-present-value (0.063525ms)
✔ Glossary independent example arithmetic: payback-period (0.039028ms)
✔ Glossary independent example arithmetic: bond-yield (0.038157ms)
✔ Glossary independent example arithmetic: certificate-of-deposit (0.043566ms)
✔ Glossary independent example arithmetic: mutual-funds-and-etfs (0.174141ms)
✔ Glossary independent example arithmetic: arithmetic-vs-geometric-return (0.057687ms)
✔ Glossary independent example arithmetic: annuity (0.070505ms)
✔ Glossary independent example arithmetic: traditional-vs-roth-ira (0.039619ms)
✔ Glossary independent example arithmetic: employer-match-and-vesting (0.043235ms)
✔ Glossary independent example arithmetic: required-minimum-distribution (0.042634ms)
✔ Glossary independent example arithmetic: social-security-benefits (0.038738ms)
✔ Glossary independent example arithmetic: withdrawal-rate (0.069194ms)
✔ Glossary independent example arithmetic: defined-benefit-pension (0.067451ms)
✔ Glossary independent example arithmetic: apr (0.045918ms)
✔ Glossary independent example arithmetic: principal-and-interest (0.205248ms)
✔ Glossary independent example arithmetic: fixed-vs-variable-interest (0.072128ms)
✔ Glossary independent example arithmetic: debt-to-income-ratio (0.041623ms)
✔ Glossary independent example arithmetic: debt-consolidation (0.042744ms)
✔ Glossary independent example arithmetic: debt-snowball-vs-avalanche (0.042804ms)
✔ Glossary independent example arithmetic: capitalized-interest (0.035454ms)
✔ Glossary independent example arithmetic: interest-only-and-balloon-loans (0.030225ms)
✔ Glossary independent example arithmetic: loan-to-value-ratio (0.057346ms)
✔ Glossary independent example arithmetic: home-equity-and-heloc (0.03951ms)
✔ Glossary independent example arithmetic: mortgage-points (0.032899ms)
✔ Glossary independent example arithmetic: mortgage-escrow (0.03286ms)
✔ Glossary independent example arithmetic: private-mortgage-insurance (0.031677ms)
✔ Glossary independent example arithmetic: refinance-break-even (0.030225ms)
✔ Glossary independent example arithmetic: cap-rate-vs-cash-on-cash-return (0.035853ms)
✔ Glossary independent example arithmetic: down-payment (0.039739ms)
✔ Glossary independent example arithmetic: marginal-vs-effective-tax-rate (0.033831ms)
✔ Glossary independent example arithmetic: deduction-vs-credit (0.03323ms)
✔ Glossary independent example arithmetic: gross-vs-net-pay (0.036014ms)
✔ Glossary independent example arithmetic: sales-tax-vs-vat (0.038518ms)
✔ Glossary independent example arithmetic: estate-vs-inheritance-tax (0.03326ms)
✔ Glossary independent example arithmetic: break-even-point (0.03377ms)
✔ Glossary independent example arithmetic: contribution-margin (0.034041ms)
✔ Glossary independent example arithmetic: depreciation (0.06001ms)
✔ Glossary independent example arithmetic: commission (0.03966ms)
✔ Glossary independent example arithmetic: lease-residual-value (0.034632ms)
✔ Glossary independent example arithmetic: ecpm (0.032338ms)
✔ Glossary independent example arithmetic: emergency-fund (0.036615ms)
✔ Glossary independent example arithmetic: budget-and-savings-rate (0.034792ms)
✔ Glossary independent example arithmetic: exchange-rate (0.034482ms)
✔ Glossary independent example arithmetic: percentage-vs-percentage-points (0.032228ms)
✔ Glossary independent example arithmetic: margin-and-leverage (0.073099ms)
✔ Every financial calculator has at least one relevant term and every topic is discoverable (1.941309ms)
✔ Cash-flow, tax, retirement and rate examples retain their essential scope distinctions (0.254001ms)
✔ Glossary examples and tool scope: merchant-cash-advance (0.951215ms)
✔ Glossary examples and tool scope: backdoor-roth-ira (0.242733ms)
✔ Glossary examples and tool scope: return-on-assets (0.198056ms)
✔ Glossary examples and tool scope: mortgage-assumption (0.40698ms)
✔ Glossary examples and tool scope: restricted-stock-units (0.217546ms)
✔ Glossary examples and tool scope: employee-stock-purchase-plan (0.154031ms)
✔ Glossary examples and tool scope: bond-ladder (0.167681ms)
✔ Glossary examples and tool scope: irmaa (0.146159ms)
✔ Glossary examples and tool scope: ebitda (0.098597ms)
✔ Glossary examples and tool scope: factoring-reserve (0.091347ms)
✔ Glossary examples and tool scope: average-daily-balance (0.172108ms)
✔ Glossary examples and tool scope: construction-loan-draw (0.128813ms)
✔ Glossary examples and tool scope: compound-interest (0.1336ms)
✔ Glossary examples and tool scope: cagr (0.088522ms)
✔ Glossary examples and tool scope: real-rate-of-return (0.090916ms)
✔ Glossary examples and tool scope: expense-ratio (0.161462ms)
✔ Glossary examples and tool scope: dollar-cost-averaging (0.324596ms)
✔ Glossary examples and tool scope: 401k (0.327962ms)
✔ Glossary examples and tool scope: amortization (0.377907ms)
✔ Glossary examples and tool scope: markup-vs-margin (0.11999ms)
✔ Glossary examples and tool scope: simple-interest (0.087111ms)
✔ Glossary examples and tool scope: apy (0.085809ms)
✔ Glossary examples and tool scope: inflation (0.158377ms)
✔ Glossary examples and tool scope: time-value-of-money (0.092138ms)
✔ Glossary examples and tool scope: return-on-investment (0.084186ms)
✔ Glossary examples and tool scope: internal-rate-of-return (0.202794ms)
✔ Glossary examples and tool scope: net-present-value (0.121492ms)
✔ Glossary examples and tool scope: payback-period (0.085198ms)
✔ Glossary examples and tool scope: bond-yield (0.0402ms)
✔ Glossary examples and tool scope: certificate-of-deposit (0.099819ms)
✔ Glossary examples and tool scope: mutual-funds-and-etfs (0.037206ms)
✔ Glossary examples and tool scope: arithmetic-vs-geometric-return (0.028152ms)
✔ Glossary examples and tool scope: annuity (0.07341ms)
✔ Glossary examples and tool scope: traditional-vs-roth-ira (0.04021ms)
✔ Glossary examples and tool scope: employer-match-and-vesting (0.025539ms)
✔ Glossary examples and tool scope: required-minimum-distribution (0.085999ms)
✔ Glossary examples and tool scope: social-security-benefits (0.100741ms)
✔ Glossary examples and tool scope: withdrawal-rate (0.068313ms)
✔ Glossary examples and tool scope: defined-benefit-pension (0.02672ms)
✔ Glossary examples and tool scope: apr (0.049955ms)
✔ Glossary examples and tool scope: principal-and-interest (0.04689ms)
✔ Glossary examples and tool scope: fixed-vs-variable-interest (0.030135ms)
✔ Glossary examples and tool scope: debt-to-income-ratio (0.03354ms)
✔ Glossary examples and tool scope: debt-consolidation (0.024707ms)
✔ Glossary examples and tool scope: debt-snowball-vs-avalanche (0.041583ms)
✔ Glossary examples and tool scope: capitalized-interest (0.023735ms)
✔ Glossary examples and tool scope: interest-only-and-balloon-loans (0.030977ms)
✔ Glossary examples and tool scope: loan-to-value-ratio (0.0333ms)
✔ Glossary examples and tool scope: home-equity-and-heloc (0.029334ms)
✔ Glossary examples and tool scope: mortgage-points (0.077646ms)
✔ Glossary examples and tool scope: mortgage-escrow (0.037826ms)
✔ Glossary examples and tool scope: private-mortgage-insurance (0.034732ms)
✔ Glossary examples and tool scope: refinance-break-even (0.029734ms)
✔ Glossary examples and tool scope: cap-rate-vs-cash-on-cash-return (0.072108ms)
✔ Glossary examples and tool scope: down-payment (0.105388ms)
✔ Glossary examples and tool scope: marginal-vs-effective-tax-rate (0.049013ms)
✔ Glossary examples and tool scope: deduction-vs-credit (0.030776ms)
✔ Glossary examples and tool scope: gross-vs-net-pay (0.03293ms)
✔ Glossary examples and tool scope: sales-tax-vs-vat (0.097266ms)
✔ Glossary examples and tool scope: estate-vs-inheritance-tax (0.029765ms)
✔ Glossary examples and tool scope: break-even-point (0.065808ms)
✔ Glossary examples and tool scope: contribution-margin (0.06705ms)
✔ Glossary examples and tool scope: depreciation (0.094562ms)
✔ Glossary examples and tool scope: commission (0.085928ms)
✔ Glossary examples and tool scope: lease-residual-value (0.041893ms)
✔ Glossary examples and tool scope: ecpm (0.085218ms)
✔ Glossary examples and tool scope: emergency-fund (0.088112ms)
✔ Glossary examples and tool scope: budget-and-savings-rate (0.038909ms)
✔ Glossary examples and tool scope: exchange-rate (0.067201ms)
✔ Glossary examples and tool scope: percentage-vs-percentage-points (0.04014ms)
✔ Glossary examples and tool scope: margin-and-leverage (0.025408ms)
✔ Glossary examples and tool scope: quick-ratio (0.120891ms)
✔ Glossary examples and tool scope: current-ratio (0.09352ms)
✔ Glossary examples and tool scope: coast-fire (0.160791ms)
✔ Glossary examples and tool scope: net-operating-income (0.20027ms)
✔ Glossary examples and tool scope: fire-number (0.114472ms)
✔ Glossary examples and tool scope: modified-internal-rate-of-return (0.09363ms)
✔ Glossary examples and tool scope: debt-snowball (0.164567ms)
✔ Glossary examples and tool scope: debt-avalanche (0.206069ms)
✔ Glossary examples and tool scope: barista-fire (0.204476ms)
✔ Glossary examples and tool scope: lean-fire (0.054441ms)
✔ Glossary examples and tool scope: fat-fire (0.044106ms)
✔ Glossary examples and tool scope: dividend-reinvestment-plan (0.124837ms)
✔ Glossary examples and tool scope: roth-conversion-ladder (0.131738ms)
✔ Glossary examples and tool scope: roth-ira-five-year-rules (0.115653ms)
✔ Glossary examples and tool scope: covered-call (0.194291ms)
✔ Glossary examples and tool scope: health-savings-account (0.106629ms)
✔ Glossary examples and tool scope: brrrr-method (0.102533ms)
✔ Glossary examples and tool scope: sequence-of-returns-risk (0.055783ms)
✔ Glossary examples and tool scope: return-on-ad-spend (0.036214ms)
✔ Glossary examples and tool scope: landed-cost (0.031256ms)
✔ Glossary examples and tool scope: cost-basis (0.045268ms)
✔ Glossary examples and tool scope: house-hacking (0.030376ms)
✔ Glossary examples and tool scope: loan-seasoning (0.030566ms)
✔ Glossary examples and tool scope: cash-out-refinance (0.037015ms)
✔ Glossary examples and tool scope: after-repair-value (0.029805ms)
✔ Glossary examples and tool scope: vacancy-rate (0.106319ms)
✔ Glossary examples and tool scope: capital-expenditure (0.045919ms)
✔ Glossary examples and tool scope: debt-service-coverage-ratio (0.036524ms)
✔ Glossary examples and tool scope: dividend-yield (0.030675ms)
✔ Glossary examples and tool scope: money-factor (0.142514ms)
✔ Glossary examples and tool scope: 1031-exchange (0.101903ms)
✔ Glossary examples and tool scope: 1031-exchange-boot (5.545269ms)
✔ Glossary examples and tool scope: credit-utilization (0.13332ms)
✔ Glossary examples and tool scope: rule-of-72 (0.11332ms)
✔ Glossary examples and tool scope: capital-gains (0.243766ms)
✔ Glossary examples and tool scope: inventory-turnover (0.089884ms)
✔ Glossary examples and tool scope: sba-guaranty-fee (0.120932ms)
✔ Glossary examples and tool scope: weighted-average-cost-of-capital (0.098958ms)
✔ Glossary examples and tool scope: capital-asset-pricing-model (0.085759ms)
✔ Glossary examples and tool scope: bond-duration (0.155513ms)
✔ Glossary examples and tool scope: cd-early-withdrawal-penalty (0.114592ms)
✔ Glossary examples and tool scope: burn-rate (0.085047ms)
✔ Glossary examples and tool scope: temporary-mortgage-buydown (0.243905ms)
✔ Glossary examples and tool scope: cash-secured-put (0.129964ms)
✔ Glossary examples and tool scope: profitability-index (0.170285ms)
✔ Glossary examples and tool scope: return-on-equity (0.103144ms)
✔ Glossary examples and tool scope: substantially-equal-periodic-payments (0.109794ms)
✔ Glossary examples and tool scope: credit-card-rewards (0.154321ms)
✔ Glossary examples and tool scope: accounts-receivable-turnover (0.096264ms)
✔ Glossary examples and tool scope: days-payable-outstanding (0.075733ms)
✔ Glossary examples and tool scope: cash-conversion-cycle (0.077036ms)
✔ Glossary examples and tool scope: return-on-invested-capital (0.112889ms)
✔ Glossary examples and tool scope: interest-coverage-ratio (0.091867ms)
✔ Glossary examples and tool scope: stock-split (0.08688ms)
✔ Glossary examples and tool scope: customer-acquisition-cost (0.078828ms)
✔ Glossary examples and tool scope: dividend-discount-model (0.076164ms)
✔ Glossary examples and tool scope: earnings-per-share (0.107682ms)
✔ Glossary examples and tool scope: sharpe-ratio (0.083135ms)
✔ Glossary examples and tool scope: black-scholes-model (2.265405ms)
✔ Glossary examples and tool scope: basis-point (0.298147ms)
✔ Glossary examples and tool scope: prorated-rent (0.153771ms)
✔ Glossary examples and tool scope: operating-cash-flow (0.104727ms)
✔ Glossary examples and tool scope: business-line-of-credit (0.264917ms)
✔ Glossary examples and tool scope: triple-net-lease (0.150355ms)
✔ Glossary examples and tool scope: adjustable-rate-mortgage (0.355102ms)
✔ Glossary examples and tool scope: portfolio-rebalancing (0.185909ms)
✔ Glossary examples and tool scope: sortino-ratio (0.112589ms)
✔ Glossary examples and tool scope: gross-rent-multiplier (0.137476ms)
✔ Glossary examples and tool scope: debt-to-equity-ratio (0.096644ms)
✔ Glossary examples and tool scope: sustainable-growth-rate (0.087561ms)
✔ Glossary examples and tool scope: cash-advance-fee (0.114501ms)
✔ Glossary examples and tool scope: cobra-cost (0.083405ms)
✔ DCA illustration uses share-weighted cost and shows the ending loss (0.169854ms)
✔ Glossary structured data and sitemap describe real visible pages without invented authority (6.701582ms)
✔ Updated guide metrics and complete inputs match the standalone Decimal reference (0.52092ms)
✔ Daily compounding preserves monthly deposits and separates nominal rates from equal yield (0.088963ms)
✔ A larger down payment increases upfront cash and reduces principal under the same purchase and rate (0.081943ms)
✔ Savings comparisons distinguish a fixed deadline from a fixed monthly budget (0.171667ms)
✔ All nine task links restore every input, the intended mode and the promised frequency (0.942292ms)
✔ Existing guide publication dates are retained and every updated comparison has complete CSV assumptions (0.272548ms)
✔ All27guide scenarios match independent60-digit Decimal payoff and amortization fixtures (4.357059ms)
✔ All27reproduction links preserve exact inputs and calculations rather than introducing new URLs (3.213775ms)
✔ Controlled comparisons retain budget, zero-rate control, signed cost reversals and proportional chart axes (0.308422ms)
✔ Result explanations name real outputs, with specific scenario comparisons and input checks (13.572147ms)
✔ HELOC annual fee is allocated only during draw; repayment and total fees exclude future annual charges (0.377706ms)
✔ HELOC zero draw period and no-annual-fee accounts do not charge annual fees (0.390335ms)
✔ Partial draw years prorate the explicit monthly allocation and fees do not alter repayment interest (0.443525ms)
✔ Fee-inclusive APR discounts the same draw-only cash flows (0.249574ms)
✔ House hacking independently reconciles cash, tenant rent and zero-rate monthly cost (0.316284ms)
✔ House hacking uses an independent annuity benchmark for default mortgage and principal (0.185698ms)
✔ House hacking models only explicitly entered tenant rooms without imputed owner rent (0.166509ms)
✔ House hacking empty rent list retains full owner cost with zero tenants (0.139389ms)
✔ House hacking vacancy applies to tenant rent but not already-net other income (0.170125ms)
✔ House hacking break-even rent uses the same loss rate and avoids impossible rent at 100% (0.123685ms)
✔ House hacking permits a cash surplus without adding equity reduction back to income (0.163956ms)
✔ House hacking separates initial reserves and repairs from ongoing costs (0.487931ms)
✔ House hacking cash purchase has no loan payment or manually entered mortgage insurance (0.130425ms)
✔ House hacking zero housing costs has no fabricated percentage coverage (0.123275ms)
✔ House hacking loss sensitivity reconciles exact baseline and complete rent loss (0.415473ms)
✔ House hacking annualization is a monthly snapshot even for a short loan (0.202463ms)
✔ House hacking validates rental data and permits zero rent and ten spaces (0.284226ms)
✔ House hacking rejects unsupported financial inputs and blank values (0.378367ms)
✔ House hacking lazy client and both original worked examples match the pure engine (0.48103ms)
✔ House hacking has one canonical calculator and coherent property links without invented ratings (1.448941ms)
✔ Independent Decimal60 income scenario: 60000 (0.258447ms)
✔ Independent Decimal60 income scenario: 80000 (0.071887ms)
✔ Independent Decimal60 income scenario: 100000 (0.082263ms)
✔ Independent Decimal60 income scenario: 150000 (0.06026ms)
✔ Independent Decimal60 income scenario: 200000 (0.042033ms)
✔ HSA annual legal ceilings, catch-up and monthly prorating (0.122213ms)
✔ HSA employer room and direct versus Section125 payroll tax savings (0.193009ms)
✔ HSA hand-calculated year-end cash flow and accounting identity (0.143165ms)
✔ HSA zero return matches independent arithmetic-series saving (0.107661ms)
✔ HSA cannot overdraw, separates unfunded costs and accepts losses (0.074121ms)
✔ HSA rejects unsupported selections, bad periods and over-limit growth (0.334582ms)
✔ HSA lazy client loader and visible editorial examples match calculations (0.490876ms)
✔ Loan-rate results recover independently calculated rate and cost fixtures (0.306209ms)
✔ Zero-cost loans report exact zero without removing cost distinctions (0.107532ms)
✔ Whole-month terms can be expressed in years or additional months; fractional installments are rejected (0.161332ms)
✔ Reviewed concepts point to existing definitions already associated with the guide (0.452578ms)
✔ Concept links preserve prose, use word boundaries and link the first mention only per render (1.972055ms)
✔ Concept rendering escapes markup and handles multiple approved concepts without text loss (1.278035ms)
✔ Education and depreciation recommendations match the next task rather than the shared loan template (0.088633ms)
✔ Mortgage task groups preserve the twelve associated guides exactly once (0.222804ms)
✔ Tax-equivalent yield matches independent hand controls for federal and state exemption (0.329644ms)
✔ Tax-equivalent zero yield, zero amount and high marginal rates remain finite without hiding negative comparison (0.423585ms)
✔ Equivalent taxable yield truly equalizes after-tax income and sensitivity uses fixed exempt treatment (0.229544ms)
✔ TreasuryDirect published 182-day discount-price control retains unrounded math (0.116745ms)
✔ Quoted-price bill control distinguishes face discount from cost return and federal tax (0.119909ms)
✔ Bill discount/price modes round-trip before display rounding, and year basis never changes price (0.403886ms)
✔ Bills at par show zero gross return; fees cause actual negative net return (0.148663ms)
✔ Bill inputs reject invalid dates/counts, denomination, premium, nonpositive price and combined tax (0.322263ms)
✔ New tool synonyms resolve uniquely and lazy runtimes match server with all PNG metrics (4.05129ms)
✔ IRR is invariant under extremely small and large currency scales and leading empty periods (0.41315ms)
✔ Shared IRR rejects cancelled identical-date cash flows and invalid input (0.215253ms)
✔ IRR handles negative, zero, multiple and repeated solutions with independent NPV residuals (1.809632ms)
✔ Fixed flow mode preserves fractional holding dates and labels monthly time correctly (0.92723ms)
✔ Beginning-period flows occur at time zero; terminal value stays at the final date (0.231156ms)
✔ Unequal annual flows preserve zero and negative intermediate years (0.536023ms)
✔ Each search-intent entry links to a real mode and a distinct primary page (0.935642ms)
✔ Compound growth matches independent ordinary and due annuity identities (0.350966ms)
✔ Savings target solver handles zero rate, reached targets and impossible horizons (128.689056ms)
✔ Positive-rate savings target and period boundary satisfy independently calculated values (0.406198ms)
✔ Extra loan payments conserve principal, cap final payment and compare independently hand-worked baseline (0.676243ms)
✔ Independent ladder/IRMAA oracle: bond-ladder-public-1 (0.385157ms)
✔ Independent ladder/IRMAA oracle: bond-ladder-public-2 (0.177557ms)
✔ Independent ladder/IRMAA oracle: bond-ladder-public-3 (0.154622ms)
✔ Independent ladder/IRMAA oracle: bond-ladder-public-4 (0.18052ms)
✔ Independent ladder/IRMAA oracle: bond-ladder-public-5 (0.174973ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-1 (0.127862ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-2 (0.079038ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-3 (0.0802ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-4 (0.119138ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-5 (0.096434ms)
✔ Independent ladder/IRMAA oracle: irmaa-public-6 (0.068012ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D--100 (0.066389ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-0 (0.05998ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-108999.99 (0.10042ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-109000 (0.075844ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-109000.01 (0.06673ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-136999.99 (0.109685ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-137000 (0.168723ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-137000.01 (0.088462ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-170999.99 (0.0665ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-171000 (0.056144ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-171000.01 (0.057105ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-204999.99 (0.059108ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-205000 (0.054542ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-205000.01 (0.056315ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-499999.99 (0.056705ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-500000 (0.085248ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B + Part D-500000.01 (0.063806ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only--100 (0.108903ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-0 (0.058407ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-108999.99 (0.107862ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-109000 (0.0599ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-109000.01 (0.097707ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-136999.99 (0.064537ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-137000 (0.05395ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-137000.01 (0.051767ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-170999.99 (0.052108ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-171000 (0.056315ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-171000.01 (0.056284ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-204999.99 (0.084647ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-205000 (0.055543ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-205000.01 (0.053731ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-499999.99 (0.05355ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-500000 (0.05358ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part B only-500000.01 (0.078377ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only--100 (0.058988ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-0 (0.052048ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-108999.99 (0.052278ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-109000 (0.051868ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-109000.01 (0.050485ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-136999.99 (0.065208ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-137000 (0.072088ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-137000.01 (0.063505ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-170999.99 (0.054812ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-171000 (0.063836ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-171000.01 (0.052689ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-204999.99 (0.054091ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-205000 (0.148132ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-205000.01 (0.079059ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-499999.99 (0.060972ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-500000 (0.098006ms)
✔ Independent ladder/IRMAA oracle: 2026-Single / head of household / qualifying surviving spouse-Part D only-500000.01 (0.113491ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D--100 (0.092999ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-0 (0.066369ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-217999.99 (0.055873ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-218000 (0.107892ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-218000.01 (0.060601ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-273999.99 (0.055253ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-274000 (0.057786ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-274000.01 (0.057686ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-341999.99 (0.056405ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-342000 (0.052258ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-342000.01 (0.107091ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-409999.99 (0.107511ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-410000 (0.060451ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-410000.01 (0.07963ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-749999.99 (0.068213ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-750000 (0.090866ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B + Part D-750000.01 (0.054782ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only--100 (0.095554ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-0 (0.057196ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-217999.99 (0.056515ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-218000 (0.091617ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-218000.01 (0.075483ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-273999.99 (0.055263ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-274000 (0.048393ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-274000.01 (0.080992ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-341999.99 (0.061062ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-342000 (0.049194ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-342000.01 (0.05337ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-409999.99 (0.050105ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-410000 (0.048763ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-410000.01 (0.050846ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-749999.99 (0.049805ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-750000 (0.045899ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part B only-750000.01 (0.048452ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only--100 (0.095974ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-0 (0.078748ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-217999.99 (0.052939ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-218000 (0.048723ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-218000.01 (0.048993ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-273999.99 (0.04694ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-274000 (0.065238ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-274000.01 (0.054712ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-341999.99 (0.050035ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-342000 (0.04681ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-342000.01 (0.051517ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-409999.99 (0.04666ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-410000 (0.229584ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-410000.01 (0.063215ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-749999.99 (0.054442ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-750000 (0.049143ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing jointly-Part D only-750000.01 (0.048613ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D--100 (0.048393ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-0 (0.045278ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-108999.99 (0.045298ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-109000 (0.042394ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-109000.01 (0.04721ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-390999.99 (0.048763ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-391000 (0.045659ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B + Part D-391000.01 (0.094321ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only--100 (0.054582ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-0 (0.046189ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-108999.99 (0.051217ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-109000 (0.059128ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-109000.01 (0.045709ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-390999.99 (0.047261ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-391000 (0.04632ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part B only-391000.01 (0.042744ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only--100 (0.043796ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-0 (0.04649ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-108999.99 (0.044006ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-109000 (0.045548ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-109000.01 (0.044187ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-390999.99 (0.116544ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-391000 (0.052629ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived together-Part D only-391000.01 (0.04663ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D--100 (0.089094ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-0 (0.049444ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-108999.99 (0.052338ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-109000 (0.04646ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-109000.01 (0.045488ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-136999.99 (0.04715ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-137000 (0.04658ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-137000.01 (0.045819ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-170999.99 (0.04678ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-171000 (0.048924ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-171000.01 (0.072889ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-204999.99 (0.05978ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-205000 (0.048502ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-205000.01 (0.047281ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-499999.99 (0.04683ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-500000 (0.044737ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B + Part D-500000.01 (0.046049ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only--100 (0.045308ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-0 (0.102174ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-108999.99 (0.053461ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-109000 (0.078898ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-109000.01 (0.053ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-136999.99 (0.084947ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-137000 (0.062734ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-137000.01 (0.148813ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-170999.99 (0.06676ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-171000 (0.052368ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-171000.01 (0.090516ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-204999.99 (0.054232ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-205000 (0.048272ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-205000.01 (0.062514ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-499999.99 (0.050095ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-500000 (0.046951ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part B only-500000.01 (0.105578ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only--100 (0.054241ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-0 (0.051016ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-108999.99 (0.047912ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-109000 (0.046179ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-109000.01 (0.047931ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-136999.99 (0.04614ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-137000 (0.043675ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-137000.01 (0.048152ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-170999.99 (0.045749ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-171000 (0.043475ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-171000.01 (0.092318ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-204999.99 (0.084727ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-205000 (0.079449ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-205000.01 (0.054422ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-499999.99 (0.047291ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-500000 (0.045168ms)
✔ Independent ladder/IRMAA oracle: 2026-Married filing separately: lived apart all year-Part D only-500000.01 (0.044476ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D--100 (0.048002ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-0 (0.047962ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-111999.99 (0.049594ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-112000 (0.044417ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-112000.01 (0.045989ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-140999.99 (0.051126ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-141000 (0.048242ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-141000.01 (0.049504ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-176999.99 (0.04671ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-177000 (0.072569ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-177000.01 (0.056464ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-211999.99 (0.046119ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-212000 (0.043625ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-212000.01 (0.048222ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-499999.99 (0.045968ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-500000 (0.050736ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B + Part D-500000.01 (0.047571ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only--100 (0.062093ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-0 (0.046821ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-111999.99 (0.138868ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-112000 (0.05367ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-112000.01 (0.08684ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-140999.99 (0.062714ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-141000 (0.048072ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-141000.01 (0.047932ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-176999.99 (0.045078ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-177000 (0.044947ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-177000.01 (0.045147ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-211999.99 (0.04663ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-212000 (0.044086ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-212000.01 (0.049374ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-499999.99 (0.045107ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-500000 (0.048172ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part B only-500000.01 (0.048382ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only--100 (0.048072ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-0 (0.045047ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-111999.99 (0.061272ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-112000 (0.048112ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-112000.01 (0.048462ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-140999.99 (0.044427ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-141000 (0.044707ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-141000.01 (0.045058ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-176999.99 (0.046941ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-177000 (0.044066ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-177000.01 (0.044156ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-211999.99 (0.047782ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-212000 (0.044256ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-212000.01 (0.04629ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-499999.99 (0.044417ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-500000 (0.052318ms)
✔ Independent ladder/IRMAA oracle: 2027-Single / head of household / qualifying surviving spouse-Part D only-500000.01 (0.047291ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D--100 (0.058848ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-0 (0.047621ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-223999.99 (0.04704ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-224000 (0.045057ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-224000.01 (0.04707ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-281999.99 (0.048052ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-282000 (0.04677ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-282000.01 (0.096084ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-353999.99 (0.059569ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-354000 (0.051067ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-354000.01 (0.084837ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-423999.99 (0.051377ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-424000 (0.10684ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-424000.01 (0.065878ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-749999.99 (0.052709ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-750000 (0.104577ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B + Part D-750000.01 (0.055573ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only--100 (0.076725ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-0 (0.060411ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-223999.99 (0.047782ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-224000 (0.065087ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-224000.01 (0.064327ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-281999.99 (0.078357ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-282000 (0.052168ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-282000.01 (0.049605ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-353999.99 (0.046059ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-354000 (0.19987ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-354000.01 (0.056645ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-423999.99 (0.048503ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-424000 (0.044958ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-424000.01 (0.045388ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-749999.99 (0.044507ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-750000 (0.045037ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part B only-750000.01 (0.048974ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only--100 (0.077867ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-0 (0.047722ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-223999.99 (0.077466ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-224000 (0.064887ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-224000.01 (0.049044ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-281999.99 (0.046099ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-282000 (0.046169ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-282000.01 (0.051206ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-353999.99 (0.047141ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-354000 (0.045528ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-354000.01 (0.044387ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-423999.99 (0.045909ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-424000 (0.044186ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-424000.01 (0.075503ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-749999.99 (0.058317ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-750000 (0.04703ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing jointly-Part D only-750000.01 (0.044557ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D--100 (0.042494ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-0 (0.040921ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-111999.99 (0.041792ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-112000 (0.042073ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-112000.01 (0.043184ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-387999.99 (0.047411ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-388000 (0.046961ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B + Part D-388000.01 (0.042584ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only--100 (0.043485ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-0 (0.07288ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-111999.99 (0.058448ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-112000 (0.056645ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-112000.01 (0.045869ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-387999.99 (0.045107ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-388000 (0.045268ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part B only-388000.01 (0.043726ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only--100 (0.043425ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-0 (2.242661ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-111999.99 (0.095923ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-112000 (0.057386ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-112000.01 (0.050926ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-387999.99 (0.086569ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-388000 (0.050345ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived together-Part D only-388000.01 (0.043656ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D--100 (0.046941ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-0 (0.045058ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-111999.99 (0.046419ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-112000 (0.045799ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-112000.01 (0.045188ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-140999.99 (0.044096ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-141000 (0.044106ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-141000.01 (0.0464ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-176999.99 (0.04701ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-177000 (0.045768ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-177000.01 (0.044847ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-211999.99 (0.044247ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-212000 (0.075393ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-212000.01 (0.05343ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-499999.99 (0.044927ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-500000 (0.049555ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B + Part D-500000.01 (0.046399ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only--100 (0.044447ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-0 (0.041062ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-111999.99 (0.043736ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-112000 (0.063165ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-112000.01 (0.047761ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-140999.99 (0.045298ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-141000 (0.043325ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-141000.01 (0.044817ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-176999.99 (0.043415ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-177000 (0.040971ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-177000.01 (0.060781ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-211999.99 (0.048893ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-212000 (0.044677ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-212000.01 (0.045578ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-499999.99 (0.044176ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-500000 (0.042584ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part B only-500000.01 (0.042654ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only--100 (0.043115ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-0 (0.040591ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-111999.99 (0.041482ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-112000 (0.043094ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-112000.01 (0.044056ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-140999.99 (0.042534ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-141000 (0.043466ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-141000.01 (0.041332ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-176999.99 (0.047841ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-177000 (0.062894ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-177000.01 (0.047872ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-211999.99 (0.044346ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-212000 (0.043385ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-212000.01 (0.044888ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-499999.99 (0.047351ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-500000 (0.046379ms)
✔ Independent ladder/IRMAA oracle: 2027-Married filing separately: lived apart all year-Part D only-500000.01 (0.043054ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-0 (0.123094ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-1 (0.067882ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-2 (0.068924ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-3 (0.091838ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-4 (0.103445ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-5 (0.067862ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-6 (0.061953ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-7 (0.069364ms)
✔ Independent ladder/IRMAA oracle: ladder-boundary-8 (0.058107ms)
✔ Lazy client and export contracts: bond-ladder/coupon-bonds (1.216473ms)
✔ Lazy client and export contracts: bond-ladder/treasury-bills (0.848261ms)
✔ Complete actual presets, category, CSV, disclaimer and reciprocal links: bond-ladder (0.631356ms)
✔ Lazy client and export contracts: irmaa/known-magi (0.402463ms)
✔ Lazy client and export contracts: irmaa/agi-bridge (0.410875ms)
✔ Complete actual presets, category, CSV, disclaimer and reciprocal links: irmaa (0.235943ms)
✔ Official full Part B totals reconcile and distinct MFS top boundaries remain year-specific (0.199329ms)
✔ IRMAA bridge matches known MAGI and coverage does not charge absent benefits (0.248453ms)
✔ IRMAA rejects unannounced years, unsupported combinations and invalid numbers (0.403424ms)
✔ Both ladder modes preserve cash-flow cost conservation and event sums across roll choices (0.523795ms)
✔ Ladder horizon inclusion, month-end clamping and no-payment case are explicit (0.309714ms)
✔ Ladder rejects irregular coupons, malformed rungs, invalid dates and bill premium quotes (0.485968ms)
✔ Part B-only hides and ignores an inapplicable Part D plan quote (0.128202ms)
✔ Contextual guide links open real calculation modes with valid declared presets (76.852702ms)
✔ Eleven market/acquisition modes match 24 independent 80-digit reference fixtures (14.66896ms)
✔ Split direction, theoretical fractions and sequential allocations preserve position totals (0.674651ms)
✔ CAC keeps unique customers, itemized allocations and zero-denominator states explicit (0.314962ms)
✔ DDM grows only D0 and discounts terminal price from the correct year (0.437926ms)
✔ Basic EPS reconciles period weights, common earnings and losses without hidden dilution (0.34008ms)
✔ Sharpe uses arithmetic excess returns, sample volatility and one explicit scaling factor (0.497065ms)
✔ Gaussian tails and European model boundaries preserve parity under varied parameters (76.125402ms)
✔ All new modes have complete reproducible presets, source-linked content and canonical clusters (10.773864ms)
✔ Marriage layout keeps all 77 inputs in complete partner pairs (0.531677ms)
✔ Essential inputs for both partners remain in the basic group (0.099559ms)
✔ Independent MCA / backdoor arithmetic: fixed-remittances-default (0.617615ms)
✔ Independent MCA / backdoor arithmetic: sales-holdback-default (0.455753ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-default (0.098217ms)
✔ Independent MCA / backdoor arithmetic: full-year-default (0.111507ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end0-convert0 (0.066219ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end0-convert3750 (0.051287ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end0-convert7500 (0.045138ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end92500-convert0 (0.047651ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end92500-convert3750 (0.048673ms)
✔ Independent MCA / backdoor arithmetic: conversion-only-end92500-convert7500 (0.101001ms)
✔ Independent MCA / backdoor arithmetic: full-year-end0-convert0 (0.14688ms)
✔ Independent MCA / backdoor arithmetic: full-year-end0-convert3750 (0.064757ms)
✔ Independent MCA / backdoor arithmetic: full-year-end0-convert7500 (0.050206ms)
✔ Independent MCA / backdoor arithmetic: full-year-end92500-convert0 (0.047261ms)
✔ Independent MCA / backdoor arithmetic: full-year-end92500-convert3750 (0.048463ms)
✔ Independent MCA / backdoor arithmetic: full-year-end92500-convert7500 (0.042975ms)
✔ Independent MCA / backdoor arithmetic: prior0-late0 (0.043165ms)
✔ Independent MCA / backdoor arithmetic: prior0-late3750 (0.043004ms)
✔ Independent MCA / backdoor arithmetic: prior0-late7500 (0.041732ms)
✔ Independent MCA / backdoor arithmetic: prior2500-late0 (0.043465ms)
✔ Independent MCA / backdoor arithmetic: prior2500-late3750 (0.041963ms)
✔ Independent MCA / backdoor arithmetic: prior2500-late7500 (0.044937ms)
✔ Independent MCA / backdoor arithmetic: prior20000-late0 (0.04621ms)
✔ Independent MCA / backdoor arithmetic: prior20000-late3750 (0.043836ms)
✔ Independent MCA / backdoor arithmetic: prior20000-late7500 (0.041652ms)
✔ Independent MCA / backdoor arithmetic: conversion-growth (0.044437ms)
✔ Independent MCA / backdoor arithmetic: basis-exceeds-pool (0.05317ms)
✔ Independent MCA / backdoor arithmetic: zero-pool (0.040981ms)
✔ Independent MCA / backdoor arithmetic: outstanding-rollover (0.042013ms)
✔ Independent MCA / backdoor arithmetic: large-basis (0.045739ms)
✔ Independent MCA / backdoor arithmetic: Every calendar day-count1 (0.07357ms)
✔ Independent MCA / backdoor arithmetic: Every calendar day-count5 (0.06667ms)
✔ Independent MCA / backdoor arithmetic: Every calendar day-count20 (0.074001ms)
✔ Independent MCA / backdoor arithmetic: Weekdays (Mon–Fri only)-count1 (0.054692ms)
✔ Independent MCA / backdoor arithmetic: Weekdays (Mon–Fri only)-count5 (0.057717ms)
✔ Independent MCA / backdoor arithmetic: Weekdays (Mon–Fri only)-count20 (0.098608ms)
✔ Independent MCA / backdoor arithmetic: Weekly (every 7 days)-count1 (0.05299ms)
✔ Independent MCA / backdoor arithmetic: Weekly (every 7 days)-count5 (0.068192ms)
✔ Independent MCA / backdoor arithmetic: Weekly (every 7 days)-count20 (0.132939ms)
✔ Independent MCA / backdoor arithmetic: fixed-remittances-zero-cost (0.198377ms)
✔ Independent MCA / backdoor arithmetic: fixed-remittances-fractional (0.375803ms)
✔ Independent MCA / backdoor arithmetic: fixed-remittances-higher-fees (0.39407ms)
✔ Independent MCA / backdoor arithmetic: sales-holdback-zero-cost (0.225378ms)
✔ Independent MCA / backdoor arithmetic: sales-holdback-fractional (0.149164ms)
✔ Independent MCA / backdoor arithmetic: sales-holdback-higher-fees (0.324917ms)
✔ Independent MCA / backdoor arithmetic: reduced-final (0.097817ms)
✔ Independent MCA / backdoor arithmetic: slower-sales (0.578898ms)
✔ Independent MCA / backdoor arithmetic: large-scale (0.071097ms)
✔ Independent MCA / backdoor arithmetic: tiny-scale (0.053831ms)
✔ Independent MCA / backdoor arithmetic: leap-weekend (0.059469ms)
✔ MCA / backdoor client and export: merchant-cash-advance/fixed-remittances (1.41508ms)
✔ MCA / backdoor client and export: merchant-cash-advance/sales-holdback (1.066519ms)
✔ MCA / backdoor complete presets, scope and related links: merchant-cash-advance (1.708691ms)
✔ MCA / backdoor client and export: backdoor-roth-ira/conversion-only (0.411006ms)
✔ MCA / backdoor client and export: backdoor-roth-ira/full-year (0.512198ms)
✔ MCA / backdoor complete presets, scope and related links: backdoor-roth-ira (0.278287ms)
✔ MCA cash flows reconcile net funding, cost and exact final cap (0.978927ms)
✔ MCA calendar uses actual leap days, weekend skips and exact weekly offsets (0.208572ms)
✔ MCA normal annual root reprices cash flows and is distinguished from a factor APR (0.989824ms)
✔ MCA extreme annual rate has an explicit out-of-range state, not a real zero percent (0.115904ms)
✔ Roth basis, distributions and conversion conserve across ordinary cases (0.288252ms)
✔ Roth zero pool, cap and following-year contribution retain distinct states (0.207722ms)
✔ Roth ordinary case gate stops special adjustments and version is final 2026 form (0.14055ms)
✔ MCA invalid fixed case {"advance":0} (0.089163ms)
✔ MCA invalid fixed case {"factor":0.9} (0.052489ms)
✔ MCA invalid fixed case {"factor":4} (0.100741ms)
✔ MCA invalid fixed case {"withheld_fees":50000} (0.088683ms)
✔ MCA invalid fixed case {"funding_date":"2026-02-30"} (0.045658ms)
✔ MCA invalid fixed case {"first_debit":"2026-12-01"} (0.054782ms)
✔ MCA invalid fixed case {"first_debit":"2026-12-05"} (0.04707ms)
✔ MCA invalid fixed case {"calendar":"Every calendar day","remittances":0} (0.043735ms)
✔ MCA invalid fixed case {"remittances":1.5} (0.101322ms)
✔ MCA invalid fixed case {"calendar":"Weekly (every 7 days)","remittances":1000} (0.538807ms)
✔ MCA invalid sales case {"holdback":0} (0.09963ms)
✔ MCA invalid sales case {"holdback":101} (0.050816ms)
✔ MCA invalid sales case {"sales_per_interval":0} (0.05326ms)
✔ MCA invalid sales case {"sales_per_interval":1} (0.046059ms)
✔ Roth invalid full-year case {"next_year_contribution":7501} (0.070886ms)
✔ Roth invalid full-year case {"prior_basis":-1} (0.045578ms)
✔ Roth invalid full-year case {"converted":-1} (0.041312ms)
✔ Roth invalid full-year case {"year_end_iras":""} (0.036845ms)
✔ Roth invalid full-year case {"assumed_rate":101} (0.0399ms)
✔ Roth invalid full-year case {"other_distributions":"Infinity"} (0.036775ms)
✔ Published methodology check: Zero-interest loan (0.298837ms)
✔ Published methodology check: Annual compounding (0.095133ms)
✔ Published inflation sensitivity uses the same annual period and exact real-return model (0.116094ms)
✔ Mobile task choices cover every existing mode without adding unsupported combinations (0.17356ms)
✔ Savings retains contributions, zeroes and blank inputs across changing unknowns (0.210996ms)
✔ Student regular and extra repayment share original loan inputs but other balance meanings stay separate (0.238447ms)
✔ Student unknown solvers retain known inputs without borrowing an original-loan amount (0.133149ms)
✔ Business margin drafts are retained without mixing trading collateral or markup rates (0.131617ms)
✔ Returning from each commission solver leaves its unknown empty even when an older draft exists (0.307471ms)
✔ Commission isolates tiered quantities and retains blank and zero values for the simple form (0.110646ms)
✔ Commission unknown stays blank through a tiered detour, including direct legacy solver entry (0.341992ms)
✔ Hidden invalid optional drafts do not block another mode and cannot become extra fields in its share inputs (0.214852ms)
✔ Shared-input hydration can start clean drafts and unrelated calculators retain their previous reset behavior (0.145158ms)
✔ All47published model cases agree with independent60-digit Decimal fixtures and current engines (1.123043ms)
✔ Every67calculator reproduction links preserve the complete mode and inputs (1.696552ms)
✔ Charts match every plotted case including negative outcomes and do not imply empirical confidence (0.346529ms)
✔ SVG point titles serialize as single text nodes for HTML parser hydration (16.113236ms)
✔ Direct principal uses the independent 100000/6%/360 annuity control, ignoring purchase drafts (1.210775ms)
✔ Direct zero-rate loan includes entered dollar expenses without requiring a home value (0.169213ms)
✔ Direct tax percentage requires an explicit original home value (1.05439ms)
✔ Direct insurance percentage requires an explicit original home value (0.95411ms)
✔ Direct hoa percentage requires an explicit original home value (0.993749ms)
✔ Direct other percentage requires an explicit original home value (0.961681ms)
✔ Automatic PMI and manual LTV cancellation cannot infer a home value from a hidden price (1.039618ms)
✔ Direct underwater balance is allowed with a manual quote, without inventing a down payment (0.905097ms)
✔ Invalid direct principal "" is rejected (0.107311ms)
✔ Invalid direct principal "0" is rejected (0.076815ms)
✔ Invalid direct principal "-1" is rejected (0.042814ms)
✔ Invalid direct principal "NaN" is rejected (0.035373ms)
✔ Invalid direct principal "Infinity" is rejected (0.037726ms)
✔ Invalid direct principal "1e16" is rejected (0.035533ms)
✔ Extra principal savings match an independent 50-digit Decimal amortization control (0.816553ms)
✔ Default purchase results retain their values and ignore a stale direct-loan draft (1.718405ms)
✔ Basis switching keeps principal and converts percentage costs into disclosed dollar amounts (2.111153ms)
✔ Biweekly ignores out-of-scope ownership/PMI drafts while keeping the direct principal (2.025956ms)
✔ Each input basis restores its own automatic or quoted PMI settings without overriding principal (1.838565ms)
✔ Direct links default to manual PMI and all new inputs survive private sharing and lazy calculation (3.715558ms)
✔ Independent mortgage / match / transfer case: 30 years, 6% (1.403583ms)
✔ Independent mortgage / match / transfer case: 15 years, 6% (0.500811ms)
✔ Independent mortgage / match / transfer case: 30 years, 0% (0.909994ms)
✔ Independent mortgage / match / transfer case: 30 years, 10% down and manual PMI (1.008852ms)
✔ Independent mortgage / match / transfer case: 30 years, tax and insurance rise 3% (1.655841ms)
✔ Independent mortgage / match / transfer case: 100% of first 3% + 50% of next 2% (0.075393ms)
✔ Independent mortgage / match / transfer case: 50% of first 6% (0.042965ms)
✔ Independent mortgage / match / transfer case: 100% of first 6% (0.03345ms)
✔ Independent mortgage / match / transfer case: High salary: 100% of first 10% (0.044216ms)
✔ Independent mortgage / match / transfer case: 50% of first 3% (0.038387ms)
✔ Independent mortgage / match / transfer case: 18-month promotion, USD 350 monthly (0.107861ms)
✔ Independent mortgage / match / transfer case: 12-month promotion, financed fee (0.144737ms)
✔ Independent mortgage / match / transfer case: 12-month promotion, fee paid separately (0.139579ms)
✔ Independent mortgage / match / transfer case: 18-month promotion, USD 250 monthly (0.088213ms)
✔ Independent mortgage / match / transfer case: Two offers: 3% / 18 months vs 5% / 24 months (0.073891ms)
✔ Fixed mortgage P&I stays fixed when ownership costs increase; a smaller down payment uses separate cash and manual PMI assumptions (0.078087ms)
✔ Match rate and eligible salary band are distinct; the new 3%-band match is 1.5% of pay (0.055894ms)
✔ Transfer deadline, post-promo APR and separately paid fees remain distinct at the same monthly budget (0.143896ms)
✔ All ten new task entries and all comparison rows restore complete mode-specific inputs (1.098947ms)
✔ Original guide publication dates survive and all updated tables expose complete downloadable assumptions (0.428142ms)
✔ Recast independent Decimal control: standard (0.402834ms)
✔ Recast independent Decimal control: short (0.140952ms)
✔ Recast independent Decimal control: zero (0.158587ms)
✔ Recast independent Decimal control: one-month (0.082514ms)
✔ Recast independent Decimal control: high-rate-long (0.754201ms)
✔ Recast independent Decimal control: prior-extra (0.349023ms)
✔ Recast independent Decimal control: no-lump (0.16711ms)
✔ Recast comparison conserves principal and includes upfront cash once (1.426698ms)
✔ Recast fees reduce savings without changing balance or payment; zero lump is not free savings (0.910354ms)
✔ Prior extra payments preserve actual P&I and allow negative recast savings (0.371987ms)
✔ Recast rejects non-amortizing statement payment, invalid term and complete payoff (0.517806ms)
✔ Recast accepts rounded statement P&I and adjusts final payment without negative balance (0.488542ms)
✔ Recast curve and PNG use actual reduced-balance schedules, not the old principal (0.970313ms)
✔ Recast synonyms resolve once to the same page and lazy client matches server (3.259705ms)
✔ MORT-01: mortgage/monthly rejects fractional aggregate months (0.398097ms)
✔ MORT-01: mortgage/biweekly rejects fractional aggregate months (0.257496ms)
✔ MORT-01: fha-loan/monthly rejects fractional aggregate months (0.265899ms)
✔ MORT-01: fha-loan/biweekly rejects fractional aggregate months (0.182593ms)
✔ MORT-01: va-mortgage/monthly rejects fractional aggregate months (0.122013ms)
✔ MORT-01: va-mortgage/biweekly rejects fractional aggregate months (0.098588ms)
✔ MORT-01: fractional years yielding whole monthly periods remain supported (0.549413ms)
✔ MORT-02: malformed extra-payment row "1," (0.270886ms)
✔ MORT-02: malformed extra-payment row "1,100,999" (0.153781ms)
✔ MORT-02: malformed extra-payment row "1,1,000" (0.237356ms)
✔ MORT-02: malformed extra-payment row ",100" (0.203705ms)
✔ MORT-02: malformed extra-payment row "0,100" (0.157216ms)
✔ MORT-02: malformed extra-payment row "1.5,100" (0.132979ms)
✔ MORT-02: malformed extra-payment row "12001,100" (0.129665ms)
✔ MORT-02: malformed extra-payment row "1,-1" (0.132699ms)
✔ MORT-02: malformed extra-payment row "1,NaN" (0.128903ms)
✔ MORT-02: malformed extra-payment row "1,Infinity" (0.150916ms)
✔ MORT-02: malformed extra-payment row "1,1e16" (0.139149ms)
✔ MORT-02: errors preserve original line numbers and both mortgage modes reject bad rows (0.251958ms)
✔ MORT-02: valid whitespace, blank lines, duplicates, zero and payoff truncation (0.251086ms)
✔ MORT-03: mortgage/monthly full cash purchase retains ongoing ownership costs (0.499989ms)
✔ MORT-03: mortgage/biweekly full cash purchase retains ongoing ownership costs (0.288062ms)
✔ MORT-03: fha-loan/monthly full cash purchase retains ongoing ownership costs (0.288963ms)
✔ MORT-03: fha-loan/biweekly full cash purchase retains ongoing ownership costs (0.258207ms)
✔ MORT-03: va-mortgage/monthly full cash purchase retains ongoing ownership costs (0.203635ms)
✔ MORT-03: va-mortgage/biweekly full cash purchase retains ongoing ownership costs (0.31354ms)
✔ MORT-03: dollar down payment and percentage ownership costs reconcile without a loan (0.271877ms)
✔ MORT-03: positive loans retain payment-period ownership totals and explain the horizon (0.164988ms)
✔ MORT-04: original PMI value is the lower purchase price or purchase appraisal (3.540305ms)
✔ MORT-04: early principal affects the requested cancellation threshold and annual totals (0.779909ms)
✔ MORT-04: appraisal changes neither loan P&I nor fixed-duration PMI or FHA policy behavior (2.703682ms)
✔ Mortgage repair inputs survive sharing and lazy calculation for both modes (4.740653ms)
✔ PMI at 6% down uses the dated conventional credit/LTV table, not FHA MIP (0.498096ms)
✔ PMI original LTV uses lower purchase appraisal, including a 20% price down payment (0.26679ms)
✔ PMI 80% boundary and fully paid purchase produce zero premium without a fake schedule (0.74765ms)
✔ zero-interest quoted PMI has independently hand-counted 80%/78% payment conventions (0.275072ms)
✔ extra principal moves requested 80% forward but never rewrites scheduled 78% (0.398727ms)
✔ automatic insurer renewal cap starts on payment 121; an entered quote is not capped (0.451707ms)
✔ PMI midpoint is the following payment month, and can be earlier than scheduled 78% (0.397576ms)
✔ past-due payments keep quoted PMI active after automatic benchmarks (0.454601ms)
✔ current appreciation never substitutes for original value in cancellation checks (2.790651ms)
✔ value decline blocks a requested-cancellation claim but not scheduled automatic termination (0.362634ms)
✔ reaching 80% is a written request opportunity, never an assertion of completed cancellation (0.206409ms)
✔ existing loan inputs reject fractional counts, a capitalized balance and inconsistent current schedule (0.346099ms)
✔ PMI annual tables preserve each alternative premium and exact ending balance (0.421732ms)
✔ monthly dates retain an end-of-month anchor without timezone rollover (0.077056ms)
✔ biweekly zero-interest model has 26 budgeted halves and 24 actual payoff payments (0.114212ms)
✔ biweekly P&I and payoff agree with independent closed-form amortization (0.382723ms)
✔ equal-budget comparison uses the same annual outlay and caps the final payment (0.374451ms)
✔ biweekly remaining months accept short terms but reject zero, fractional or excessive durations (0.346749ms)
✔ discount points without a rate benefit never falsely break even (0.210365ms)
✔ CFPB rate/points example costs $675 and agrees with independent 60-month balance formulas (0.243756ms)
✔ points net cost equals cash-flow advantage plus the loan-balance advantage in every month (0.449684ms)
✔ holding period zero compares upfront costs only; credits can start ahead and later lose (0.378317ms)
✔ points compare actual rates independently; swapping offers reverses net costs (0.477505ms)
✔ all new default charts use their actual schedule endpoint and the points chart starts with upfront cost (1.685696ms)
✔ dedicated search names own the new pages and cancellation intent opens the right mode (3.585783ms)
✔ Mortgage versus investing reinvests all freed payments in a zero-rate benchmark (0.236865ms)
✔ Mortgage versus investing catches unused budget in the final payoff month (0.24739ms)
✔ Mortgage versus investing invests initial cash above the balance without throwing it away (0.135533ms)
✔ Mortgage versus investing baseline matches independent loan-balance and annuity formulas (0.268583ms)
✔ Mortgage versus investing conserves the identical contributed cash in both paths (1.186337ms)
✔ Mortgage versus investing equal monthly growth keeps both positions equal before and after payoff (1.391736ms)
✔ Mortgage versus investing no lump and no monthly extra is identical at every return (1.744734ms)
✔ Mortgage versus investing keeps original P&I after upfront principal rather than recasting (0.362363ms)
✔ Mortgage versus investing reports only horizon interest and no guessed later payoff (0.148843ms)
✔ Mortgage versus investing zero mortgage gives the same investment path (0.119719ms)
✔ Mortgage versus investing sensitivity retains exact baseline and equal-growth references (0.241512ms)
✔ Mortgage versus investing can favor paydown at low return or investing at higher return (0.447941ms)
✔ Mortgage versus investing positions and chart exclude common home value consistently (0.29369ms)
✔ Mortgage versus investing rejects invalid periods, rates and unsupported growth (0.486659ms)
✔ Mortgage versus investing lazy client and worked examples match the pure engine (1.325917ms)
✔ Mortgage versus investing is one canonical tool with mortgage and investment links (1.57486ms)
✔ Mortgage versus investing retains valid main results when a higher sensitivity exceeds the numeric range (0.450565ms)
✔ Known document links reach final routes while retaining exact query and fragment bytes (0.337996ms)
✔ Long SEO titles retain their complete query meaning without an extra brand suffix (0.322794ms)
✔ Decimal60 independent noi/default (0.278026ms)
✔ Decimal60 independent noi/annual (0.145428ms)
✔ Decimal60 independent noi/loss (0.067031ms)
✔ Decimal60 independent noi/zero-income (0.055363ms)
✔ Decimal60 independent noi/vacant (0.049524ms)
✔ Decimal60 independent fire/default (0.069754ms)
✔ Decimal60 independent fire/zero-real (0.135253ms)
✔ Decimal60 independent fire/now (0.087952ms)
✔ Decimal60 independent fire/not-reached (0.109244ms)
✔ Decimal60 independent fire/negative-real (0.077646ms)
✔ Decimal60 independent mirr/default (0.072579ms)
✔ Decimal60 independent mirr/monthly (0.047221ms)
✔ Decimal60 independent mirr/quarterly (0.04066ms)
✔ Decimal60 independent mirr/sign-changes (0.039239ms)
✔ Decimal60 independent mirr/loss (0.040491ms)
✔ Decimal60 independent mirr/zero-period (0.171207ms)
✔ Decimal60 independent mirr/microsoft (0.083285ms)
✔ NOI monthly and annual forms reconcile while zero revenue leaves ratios undefined (0.188212ms)
✔ FIRE uses a full target, first-month crossing and exact terminal chart values (0.245598ms)
✔ MIRR preserves zero periods, handles signs and is invariant to monetary scale (0.270075ms)
✔ All three lazy engines match server results without extra model imports into presentation (0.476815ms)
✔ Inputs reject incompatible periods, malformed cash flows, invalid ages and unsupported rate ranges (0.686489ms)
✔ Non-extra payoff strategies ignore legacy extra inputs while keeping the same result (0.911776ms)
✔ Extra payoff payments reduce interest against normal repayment under both input bases (0.492718ms)
✔ Priority covers reproduce their explicit public fixtures without using visitor data (5.416877ms)
✔ Public cover URLs cannot target an unapproved tool or escape the asset directory (0.139699ms)
✔ Pinterest pins always use canonical tool pages and public covers, even when given a calculation link (1.767859ms)
✔ Every selected Pinterest cover is a real public 1000 by 1500 PNG (9.93706ms)
✔ POL-01: NIIT single/200000/100000 (0.232248ms)
✔ POL-01: NIIT married_joint/200000/100000 (0.05944ms)
✔ POL-01: NIIT married_separate/125000/100000 (0.05311ms)
✔ POL-01: NIIT single/100000/100000 (0.043756ms)
✔ POL-01: public passive-income input preserves gross income and supports an established exclusion (0.531737ms)
✔ POL-01: paycheck modes distinguish the NIIT portion from other taxable income (0.572117ms)
✔ POL-01: marriage combines both eligible NIIT amounts without adding income twice (0.366119ms)
✔ POL-02: 2025 MFS spouse itemizes makes standard deduction unavailable (0.238878ms)
✔ POL-02: 2026 MFS spouse itemizes makes standard deduction unavailable (0.146249ms)
✔ POL-02: own itemized deduction remains usable; forced itemization excludes nonitemizer cash gift (0.137706ms)
✔ POL-02: both paycheck forms propagate the MFS spouse-itemization condition (0.643474ms)
✔ POL-03: 2025 MFS special AMTI increase at900350 (0.164958ms)
✔ POL-03: 2025 MFS special AMTI increase at900351 (0.189904ms)
✔ POL-03: 2025 MFS special AMTI increase at920350 (0.097116ms)
✔ POL-03: 2025 MFS special AMTI increase at1174350 (0.094532ms)
✔ POL-03: 2025 MFS special AMTI increase at1300000 (0.067771ms)
✔ POL-03: 2026 MFS special AMTI increase at640200 (0.046099ms)
✔ POL-03: 2026 MFS special AMTI increase at640201 (0.042614ms)
✔ POL-03: 2026 MFS special AMTI increase at750000 (0.036224ms)
✔ POL-03: 2026 MFS special AMTI increase at780400 (0.036654ms)
✔ POL-03: 2026 MFS special AMTI increase at1000000 (0.03996ms)
✔ POL-03: IRS worked example and2026 tax use the adjusted AMTI once (0.24031ms)
✔ POL-04: 2025 active=true QBI minimum (0.315002ms)
✔ POL-04: 2026 active=false QBI minimum (0.164657ms)
✔ POL-04: 2026 active=true QBI minimum (0.121893ms)
✔ POL-04: active QBI threshold uses net income and material participation, not gross profit (0.158086ms)
✔ POL-04: marriage aggregates active businesses and applies a single return minimum (0.270996ms)
✔ POL-05: ideal-age COLA grows a common age62-dollar PIA while waiting (0.655172ms)
✔ POL-05: claim-date quotes are not inflated again before their own claiming date (0.126339ms)
✔ POL-06: VA ordinary purchase prior-use No (0.883084ms)
✔ POL-06: VA ordinary purchase prior-use Yes (0.791617ms)
✔ POL-06: VA ordinary purchase prior-use Only a manufactured home (0.830905ms)
✔ POL-06: VA exemption, down-payment tiers and upfront fee remain independent (3.903549ms)
✔ Policy inputs survive shared links and the lazy client calculation entry (2.904362ms)
✔ Policy guide scope keeps Roth RMDs, Roth catch-up, and PMI cancellation distinct (0.119408ms)
✔ Practical guide answers retain their text and expose every configured calculator link and anchor (16.518924ms)
✔ Answer links restore supported modes and declared inputs; link-review dates remain separate from numerical review (2.098234ms)
✔ Financial guide completion covers all 175 financial/business tools without adding utility guide pages (0.280931ms)
✔ New grouped guides have distinct topics, complete preset inputs, matching data units and honest verification wording (0.643535ms)
✔ Published example, search and glossary presets preserve exactly the legacy input interpretation (45.734451ms)
✔ Legacy HTML and query links still reconstruct every mode and all default values (11.29814ms)
✔ Preset fragments preserve blanks, zeroes, multiline text and symbols, with fixed metadata and a size bound (2.138814ms)
✔ Focused sharing retains every minimum-payment rule and does not present a declining minimum as a fixed budget (47.771524ms)
✔ Known-NOI and rental exports distinguish cap rate, target values and financing exclusions (11.540774ms)
✔ Both focused tools expose all four tabs while social covers and embed snippets omit calculation payloads (4.095667ms)
✔ 36 minimum-payment cases agree with independent 60-digit Decimal schedules, including zero and impossible payments (11.427465ms)
✔ 42 cap-rate and capitalization-value cases match independent Decimal results, with signed NOI and undefined positive value (1.363162ms)
✔ Minimum payments preserve debt, interest and final-payment conservation, with declining total payments and explicit extra (1.327128ms)
✔ Percentage plus interest and percentage alone are different payment rules; invalid inputs and non-amortization fail (0.713339ms)
✔ Rental NOI is annualized exactly once and excludes financing; monthly and equivalent annual inputs agree (0.597756ms)
✔ New tools keep lazy-client math, full fragment restoration, annual CSV data and the real repayment chart consistent (4.509086ms)
✔ Each focused tool has a distinct canonical, visible researched FAQ, no fake ratings, and no ambiguous search ownership (3.97735ms)
✔ Independent Decimal property case 0: seller-financing/amortized (0.559238ms)
✔ Independent Decimal property case 1: seller-financing/amortized (0.753098ms)
✔ Independent Decimal property case 2: seller-financing/amortized (0.278618ms)
✔ Independent Decimal property case 3: seller-financing/amortized (6.219149ms)
✔ Independent Decimal property case 4: seller-financing/amortized (0.377996ms)
✔ Independent Decimal property case 5: seller-financing/amortized (0.057536ms)
✔ Independent Decimal property case 6: seller-financing/amortized (1.838234ms)
✔ Independent Decimal property case 7: seller-financing/amortized (0.177716ms)
✔ Independent Decimal property case 8: seller-financing/amortized (0.041081ms)
✔ Independent Decimal property case 9: seller-financing/amortized (0.641811ms)
✔ Independent Decimal property case 10: seller-financing/interest-only (0.10691ms)
✔ Independent Decimal property case 11: seller-financing/interest-only (0.218187ms)
✔ Independent Decimal property case 12: seller-financing/interest-only (0.044187ms)
✔ Independent Decimal property case 13: seller-financing/interest-only (2.894107ms)
✔ Independent Decimal property case 14: seller-financing/interest-only (0.690504ms)
✔ Independent Decimal property case 15: seller-financing/interest-only (0.062033ms)
✔ Independent Decimal property case 16: seller-financing/interest-only (1.150073ms)
✔ Independent Decimal property case 17: seller-financing/interest-only (0.083084ms)
✔ Independent Decimal property case 18: seller-financing/interest-only (0.057376ms)
✔ Independent Decimal property case 19: seller-financing/interest-only (0.512859ms)
✔ Independent Decimal property case 20: fix-and-flip/project (0.195142ms)
✔ Independent Decimal property case 21: fix-and-flip/project (0.175383ms)
✔ Independent Decimal property case 22: fix-and-flip/project (0.050565ms)
✔ Independent Decimal property case 23: fix-and-flip/project (0.04027ms)
✔ Independent Decimal property case 24: fix-and-flip/project (0.034682ms)
✔ Independent Decimal property case 25: fix-and-flip/project (0.034773ms)
✔ Independent Decimal property case 26: fix-and-flip/project (0.0329ms)
✔ Independent Decimal property case 27: fix-and-flip/project (0.055353ms)
✔ Independent Decimal property case 28: fix-and-flip/project (0.037476ms)
✔ Independent Decimal property case 29: fix-and-flip/project (0.03971ms)
✔ Independent Decimal property case 30: fix-and-flip/project (0.072288ms)
✔ Independent Decimal property case 31: fix-and-flip/project (0.085999ms)
✔ Independent Decimal property case 32: fix-and-flip/project (0.158127ms)
✔ Independent Decimal property case 33: fix-and-flip/project (0.171047ms)
✔ Independent Decimal property case 34: fix-and-flip/project (0.037406ms)
✔ Independent Decimal property case 35: fix-and-flip/project (0.044837ms)
✔ Independent Decimal property case 36: fix-and-flip/project (0.034502ms)
✔ Independent Decimal property case 37: fix-and-flip/project (0.030115ms)
✔ Independent Decimal property case 38: fix-and-flip/project (0.032559ms)
✔ Independent Decimal property case 39: fix-and-flip/project (0.027792ms)
✔ Independent Decimal property case 40: fix-and-flip/project (0.057215ms)
✔ Independent Decimal property case 41: fix-and-flip/project (0.031407ms)
✔ Independent Decimal property case 42: fix-and-flip/project (0.031928ms)
✔ Independent Decimal property case 43: fix-and-flip/project (0.030335ms)
✔ Independent Decimal property case 44: fix-and-flip/project (0.027591ms)
✔ Independent Decimal property case 45: fix-and-flip/project (0.028012ms)
✔ Independent Decimal property case 46: fix-and-flip/project (0.034782ms)
✔ Independent Decimal property case 47: fix-and-flip/project (0.032999ms)
✔ Independent Decimal property case 48: fix-and-flip/project (0.028944ms)
✔ Independent Decimal property case 49: fix-and-flip/project (0.030486ms)
✔ Independent Decimal property case 50: fix-and-flip/project (0.030225ms)
✔ Independent Decimal property case 51: fix-and-flip/project (0.028923ms)
✔ Property contract bounds reject infeasible terms and hidden cash financing is ignored (0.908632ms)
✔ Both property tools retain complete share restoration and supported embed capabilities (0.375643ms)
✔ Independent Decimal reference: sortino-basic (0.44041ms)
✔ Independent Decimal reference: sortino-statistics (0.087441ms)
✔ Independent Decimal reference: sortino-target-zero (0.198337ms)
✔ Independent Decimal reference: sortino-negative (0.205748ms)
✔ Independent Decimal reference: sortino-zero (0.21327ms)
✔ Independent Decimal reference: sortino-annual (0.069234ms)
✔ Independent Decimal reference: sortino-loss-boundary (0.061452ms)
✔ Independent Decimal reference: sortino-zero-stat (0.043715ms)
✔ Independent Decimal reference: grm-monthly (0.052639ms)
✔ Independent Decimal reference: grm-annual (0.104666ms)
✔ Independent Decimal reference: grm-price (0.054141ms)
✔ Independent Decimal reference: grm-rent (0.041151ms)
✔ Independent Decimal reference: grm-rent-annual (0.038117ms)
✔ Independent Decimal reference: grm-other (0.14661ms)
✔ Independent Decimal reference: de-total (0.224536ms)
✔ Independent Decimal reference: de-interest (0.161082ms)
✔ Independent Decimal reference: de-changes (0.075293ms)
✔ Independent Decimal reference: de-restore (0.065318ms)
✔ Independent Decimal reference: de-zero (0.047321ms)
✔ Independent Decimal reference: de-negative (0.243616ms)
✔ Independent Decimal reference: de-debt-zero (0.135804ms)
✔ Independent Decimal reference: de-full-repay (0.049934ms)
✔ Sortino uses all observations, retains a negative numerator and does not annualize labels (0.408432ms)
✔ Sortino rejects malformed, impossible and unsupported return series (0.4603ms)
✔ GRM monthly/annual normalization and both inverse calculations reconcile (0.683164ms)
✔ D/E separates cash repayment from new book equity and does not label debt/capital as debt/assets (0.434191ms)
✔ Every new mode works through the lazy client and its primary result matches the task: sortino-ratio (0.582303ms)
✔ Every new mode works through the lazy client and its primary result matches the task: gross-rent-multiplier (0.539058ms)
✔ Every new mode works through the lazy client and its primary result matches the task: debt-to-equity-ratio (0.256324ms)
✔ Published examples, guide CSV and term restore complete independently checked inputs: sortino-ratio (1.262873ms)
✔ Published examples, guide CSV and term restore complete independently checked inputs: gross-rent-multiplier (0.497295ms)
✔ Published examples, guide CSV and term restore complete independently checked inputs: debt-to-equity-ratio (0.417706ms)
✔ GRM companion cap-rate comparison uses stated NOI, not gross yield (0.174592ms)
✔ source prose: irr-machine (0.256024ms)
✔ source prose: irr-project-a (0.087892ms)
✔ source prose: irr-project-b (0.064907ms)
✔ source prose: compound-semiannual-to-annual (0.090105ms)
✔ source prose: compound-monthly-to-annual (0.048183ms)
✔ source prose: future-value-ten-dollars (0.045168ms)
✔ source prose: simple-interest-five-years (0.038247ms)
✔ source prose: simple-interest-monthly-rate (0.028903ms)
✔ source prose: interest-annual-two-years (0.230826ms)
✔ source prose: interest-daily-two-years (0.057386ms)
✔ source prose: interest-continuous-two-years (0.177406ms)
✔ source prose: discount percent and fixed (0.099499ms)
✔ source prose: VAT 5 (0.089034ms)
✔ source prose: VAT 10 (0.081802ms)
✔ source prose: VAT 20 (0.062864ms)
✔ source prose: simple commission 100 (0.247231ms)
✔ source prose: simple commission 500000 (0.042183ms)
✔ source prose: base commission 25000 (0.112909ms)
✔ source prose: base commission 50000 (0.047121ms)
✔ source prose: base commission 91000 (0.036615ms)
✔ source prose: progressive commissions (0.102533ms)
✔ source prose: profit margin (0.089334ms)
✔ source prose: hourly salary (0.080871ms)
✔ source prose: maximum HELOC (0.081472ms)
✔ source prose: DTI 48% and zero (0.109214ms)
✔ IRS joint life table known example and complete symmetric table (1.019598ms)
✔ BLS historical data handles official missing periods (0.545448ms)
✔ Refinance questions preserve the published cash-out anchor and source boundaries (0.183205ms)
✔ FAQ fee arithmetic, cash-out debt and omitted nonpositive payment break-even reconcile (0.469393ms)
✔ Independent refinance / payoff / rent-buy scenario: 20 years; USD 3,000 paid upfront (0.849524ms)
✔ Independent refinance / payoff / rent-buy scenario: 20 years; USD 3,000 fees financed (0.463174ms)
✔ Independent refinance / payoff / rent-buy scenario: 30 years; same rate and upfront cost (0.633219ms)
✔ Independent refinance / payoff / rent-buy scenario: 15 years; payment increases (0.347181ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 25,000 cash out + 1 point financed (0.458437ms)
✔ Independent refinance / payoff / rent-buy scenario: No extra principal (0.21367ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 250 extra every month (0.14706ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 3,000 extra each year (0.082443ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 10,000 extra in month 1 (0.086639ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 10,000 extra in month 24 (0.071738ms)
✔ Independent refinance / payoff / rent-buy scenario: Base: 3% appreciation; 5% return (0.270896ms)
✔ Independent refinance / payoff / rent-buy scenario: No home appreciation (0.191567ms)
✔ Independent refinance / payoff / rent-buy scenario: Zero investment return (0.217526ms)
✔ Independent refinance / payoff / rent-buy scenario: USD 1,500 starting monthly rent (0.267951ms)
✔ Independent refinance / payoff / rent-buy scenario: 8% selling cost instead of 6% (0.209875ms)
✔ Independent refinance / payoff / rent-buy scenario: Original-loan refinance input check (0.18669ms)
✔ Independent refinance / payoff / rent-buy scenario: Original-loan payoff input check (0.069845ms)
✔ Eleven tasks and fifteen displayed cases restore complete executable presets (2.011093ms)
✔ A smaller refinance payment and simple recovery do not imply a better same-date borrowing cost (0.099069ms)
✔ Earlier extra principal lowers interest without treating different cash budgets as equal (0.054812ms)
✔ Rent/buy preserves a signed year-ten loss, a missing crossing and a funding shortfall (0.179129ms)
✔ Remaining 14 guide grids match independent Decimal fixtures and current engines for all 70 cases (8.439496ms)
✔ Every guide case has a complete parameter link to the intended existing calculator mode (62.91048ms)
✔ Updated guide controls retain zero-case identities, sensitivity reversals and original publication dates (2.165275ms)
✔ Remaining worked example: credit-utilization/Two equal-limit cards produce 20% overall utilization (0.526459ms)
✔ Remaining worked example: credit-utilization/A low overall ratio can hide one highly used card (0.076785ms)
✔ Remaining worked example: credit-utilization/An over-limit balance needs more than the over-limit amount paid (0.054742ms)
✔ Remaining worked example: dca/Equal dollars buy more shares at lower prices (0.15345ms)
✔ Remaining worked example: dca/A fixed fee reduces shares bought from each budget (0.067321ms)
✔ Remaining worked example: dca/A rising price path can favor the lump-sum comparison (0.052599ms)
✔ Remaining worked example: rule-of-72/An 8% return gives a nine-year rule estimate (0.050606ms)
✔ Remaining worked example: rule-of-72/A 100% annual return doubles exactly in one year (0.038598ms)
✔ Remaining worked example: rule-of-72/Doubling in ten years requires about 7.1773% (0.096054ms)
✔ Remaining worked example: vacancy-rate/Two vacant units out of ten mean 20% snapshot vacancy (0.239879ms)
✔ Remaining worked example: vacancy-rate/Unit-day vacancy and bad debt produce separate losses (0.05999ms)
✔ Remaining worked example: vacancy-rate/A completely vacant single unit has zero occupied rent (0.04053ms)
✔ Remaining worked example: home-maintenance-cost/A 1% allowance on a 400,000 home is 4,000 per year (0.049534ms)
✔ Remaining worked example: home-maintenance-cost/A two-year roof reserve plus routine maintenance (0.078227ms)
✔ Remaining worked example: home-maintenance-cost/Work due now is an immediate cash need (0.050445ms)
✔ Remaining worked example: 1031-exchange/Cash received remains boot despite taking on more debt (0.050706ms)
✔ Remaining worked example: 1031-exchange/New cash offsets liability relief in the simplified worksheet (0.039279ms)
✔ Remaining worked example: 1031-exchange/Qualifying exchange expenses reduce boot once (0.037826ms)
✔ Remaining worked example: capital-gains-tax/A long-term gain can straddle the 0% and 15% bands (0.072259ms)
✔ Remaining worked example: capital-gains-tax/Short-term gains use the ordinary-income tax difference (0.047081ms)
✔ Remaining worked example: capital-gains-tax/NIIT applies only to the modeled excess subject to the lesser-of test (0.041822ms)
✔ Remaining worked example: retirement-withdrawal/A 10% initial rate on 12,000 sets a 100 monthly withdrawal (0.136154ms)
✔ Remaining worked example: retirement-withdrawal/A zero-return one-year nest egg funds twelve payments (0.120741ms)
✔ Remaining worked example: retirement-withdrawal/Flat withdrawal tax changes the gross nest egg need (0.149064ms)
✔ Remaining worked example: stock-average/Include one new order fee in an average-down target (0.093831ms)
✔ Remaining worked example: stock-average/Whole-share mode rounds the target quantity upward (0.079269ms)
✔ Remaining worked example: stock-average/An already met target does not create a new order (0.100451ms)
✔ Remaining client and complete sharing: credit-utilization/cards (0.729993ms)
✔ Remaining client and complete sharing: dca/prices (0.395312ms)
✔ Remaining client and complete sharing: rule-of-72/time (0.300961ms)
✔ Remaining client and complete sharing: rule-of-72/return (0.251667ms)
✔ Remaining client and complete sharing: vacancy-rate/snapshot (0.620981ms)
✔ Remaining client and complete sharing: vacancy-rate/period (0.269344ms)
✔ Remaining client and complete sharing: home-maintenance-cost/allowance (0.247211ms)
✔ Remaining client and complete sharing: home-maintenance-cost/components (0.270426ms)
✔ Remaining client and complete sharing: 1031-exchange/exchange (0.311798ms)
✔ Remaining client and complete sharing: 1031-exchange/deadlines (0.308963ms)
✔ Remaining client and complete sharing: capital-gains-tax/sale (0.284556ms)
✔ Remaining client and complete sharing: retirement-withdrawal/longevity (0.370525ms)
✔ Remaining client and complete sharing: retirement-withdrawal/budget (1.980849ms)
✔ Remaining client and complete sharing: retirement-withdrawal/rate (0.309734ms)
✔ Remaining client and complete sharing: retirement-withdrawal/nest-egg (0.370004ms)
✔ Remaining client and complete sharing: stock-average/purchases (0.679889ms)
✔ Remaining client and complete sharing: stock-average/average-down (0.379008ms)
✔ All seven new tasks have one canonical page, category, guide and search entry (12.543376ms)
✔ 1031 cash boot, liabilities, expense allocation and replacement basis reconcile (0.350595ms)
✔ 1031 calendar deadlines handle leap years, earlier tax deadlines and invalid dates (0.439228ms)
✔ Maintenance uses a pooled reserve and separates immediate gaps from future payments (0.634451ms)
✔ Unit-day vacancy differs from snapshot vacancy and prevents duplicated collection loss (0.371347ms)
✔ Credit utilization uses weighted limits and distinguishes aggregate from per-card targets (0.370576ms)
✔ DCA uses equal cash budgets after fees and does not guarantee a better outcome (0.461021ms)
✔ Rule of 72 exact inverse doubles the amount and nonpositive growth never doubles it (0.394561ms)
✔ Capital gains uses year-specific stacked bands and includes displaced preferential tax (0.418568ms)
✔ Capital gains NIIT is incremental; losses do not invent deductions or refunds (0.419629ms)
✔ Nest egg target matches an independent annuity and handles deferred income (0.271627ms)
✔ Withdrawal rate sets initial gross withdrawal while later spending stays inflation indexed (0.170846ms)
✔ Average-down target includes fees, rounds whole shares and rejects impossible finite targets (0.301082ms)
✔ Independent repayment example loan-base (0.589374ms)
✔ Independent repayment example loan-monthly (0.607641ms)
✔ Independent repayment example loan-yearly (0.337556ms)
✔ Independent repayment example loan-lump (0.356895ms)
✔ Independent repayment example card-minimum (0.222033ms)
✔ Independent repayment example card-extra50 (0.150546ms)
✔ Independent repayment example card-extra100 (0.337927ms)
✔ Independent repayment example card-fixed250 (0.135133ms)
✔ Monthly extras and annual extras keep the same original loan and different stated timing (0.137656ms)
✔ A fixed extra above the minimum is not mislabeled as a fixed total payment (0.084747ms)
✔ All comparison rows restore complete validated inputs and expose reproducible CSV assumptions (1.481219ms)
✔ losses and retirement deficits receive neutral copy rather than humor (0.363034ms)
✔ card address strips all inputs and labels local previews (0.256415ms)
✔ multiple IRR explanation stays explicit and unknown models get no invented explanation (0.08029ms)
✔ annual loan frequency is explicit and agrees with independent annuity fixture (0.430255ms)
✔ compound interpretation separates principal and tax-adjusted losses (0.370795ms)
✔ retirement saving fixture independently sums 384 monthly deposits (0.256144ms)
✔ retirement explanation distinguishes deficits, surpluses and rounded zero (0.324486ms)
✔ tax liability and refund are separate: 2025 single wages-only fixture (0.506799ms)
✔ unknown metric contract adds no invented interpretation; hints are mode-specific (0.142384ms)
✔ Capital-cost explanations follow edited assumptions and retain the distinction from forecasts (1.126187ms)
✔ CD interpretation distinguishes principal loss from a penalty covered by unpaid interest (0.441181ms)
✔ Runway explanation handles cash generation, an already reached reserve and history scope (0.54781ms)
✔ Bond interpretation preserves price, timing and fixed-cash-flow model boundaries (0.719798ms)
✔ Five new explanations stay absent when the required metric contract is missing (0.342263ms)
✔ Shared PNG and print data retain the independently checked 401(k) growth reconciliation and withdrawal context (1.315611ms)
✔ Export preparation preserves signed 401(k) losses and explicit IRR ambiguity (0.881481ms)
✔ PNG retains every default result across calculators without changing values or the source result (176.470016ms)
✔ marriage savings keep their existing positive savings label instead of duplicating a signed penalty (0.163975ms)
✔ input details preserve decimal precision, dates, zeroes and selected units (0.176605ms)
✔ PNG uses only the current displayed field set, excluding hidden draft amounts (0.124897ms)
✔ long entry lists are explicitly summarized instead of silently clipping rows or exposing an unbounded report (0.074802ms)
✔ input opt-in is independent of result/chart content and uses the current mode formula (1.293698ms)
✔ tax year scope is retained and tools without schedules receive no invented chart (0.221712ms)
✔ growth graph uses computed rows and separates contributions from negative returns (0.304846ms)
✔ investment solving modes graph solved starting amount and actual stopping month (3.891672ms)
✔ loan graph uses payment count for all payment frequencies and reconciles balance (3.653665ms)
✔ conversions and modes without schedules do not receive invented curves (0.30071ms)
✔ zero and negative chart domains remain finite and include zero (0.445889ms)
✔ sampling bounds SVG work while retaining endpoints and balance/deposit extrema (9.562909ms)
✔ invalid or mismatched schedules fail closed without hiding original result data (0.352217ms)
✔ Retirement annual deposits follow year-end timing, separately from monthly deposits (0.29351ms)
✔ 401k life expectancy changes withdrawals, not the accumulation balance (0.171477ms)
✔ Retirement withdrawals match independent discounted growing cash flows (0.665597ms)
✔ Retirement empty balances and horizon limits remain finite and bounded (0.32062ms)
✔ Two-tier match returns the independently calculated safe contribution window (0.204547ms)
✔ Unattainable matching does not claim an achievable full-match window (0.143104ms)
✔ Zero-match tiers do not demand employee contributions for no matching benefit (0.229494ms)
✔ Match window respects age-based catch-up changes (0.224436ms)
✔ Early withdrawal qualification branches preserve ordinary tax and waive only penalty (0.258377ms)
✔ Savings longevity counts actual monthly withdrawals and caps the final payment (0.285458ms)
✔ Retirement starting now reports immediate funding shortfall instead of zero monthly saving (0.219249ms)
✔ Retirement age-based models consistently reject fractional life expectancy (0.162524ms)
✔ Story reconciles opening savings, employee, employer and investment growth without double counting (0.502654ms)
✔ The optional 4 percent illustration is $5,566.67 for $1.67m and does not replace lifespan-based withdrawals (0.319469ms)
✔ Today-dollar explanation and optional withdrawal use the entered inflation horizon (0.330976ms)
✔ Investment losses keep their sign and zero balances avoid NaN or invented growth (0.583785ms)
✔ The extra-saving option adds $1,200 in its first year through the actual contribution-rate input (0.531016ms)
✔ Savings scenarios respect age-based catch-up, salary and partial contribution room (2.092365ms)
✔ Contribution choices explain unavailable salary, limit and saving-horizon cases (0.784516ms)
✔ Return and later-retirement choices change one assumption from the same immutable original plan (0.717715ms)
✔ Scenario boundaries keep return and retirement horizon within supported inputs (0.665577ms)
✔ RMD annual minimum, percentage, remaining gross amount and monthly equivalent reconcile (0.19309ms)
✔ Excess selected-year distributions reduce next balance but are never credited against next RMD (0.159159ms)
✔ Historical share without new credited-distribution field preserves prior projection math (0.103285ms)
✔ RMD start age for younger cohorts and strict whole-year inputs (0.414221ms)
✔ Uniform reference factors and joint spouse computation stay distinct (0.145288ms)
✔ RMD examples remain executable and lazy browser mode matches server calculation (0.745867ms)
✔ Independent ROA / assumption arithmetic: balances-default (0.235072ms)
✔ Independent ROA / assumption arithmetic: known-average-default (0.142293ms)
✔ Independent ROA / assumption arithmetic: cash-gap-default (0.151226ms)
✔ Independent ROA / assumption arithmetic: financed-gap-default (0.253199ms)
✔ Independent ROA / assumption arithmetic: balances--120000-0 (0.08027ms)
✔ Independent ROA / assumption arithmetic: balances--120000-1500000 (0.054522ms)
✔ Independent ROA / assumption arithmetic: balances-0-0 (0.04664ms)
✔ Independent ROA / assumption arithmetic: balances-0-1500000 (0.043756ms)
✔ Independent ROA / assumption arithmetic: balances-120000-0 (0.068853ms)
✔ Independent ROA / assumption arithmetic: balances-120000-1500000 (0.060231ms)
✔ Independent ROA / assumption arithmetic: known-average--120000-0 (0.041071ms)
✔ Independent ROA / assumption arithmetic: known-average--120000-1500000 (0.037847ms)
✔ Independent ROA / assumption arithmetic: known-average-0-0 (0.033941ms)
✔ Independent ROA / assumption arithmetic: known-average-0-1500000 (0.034892ms)
✔ Independent ROA / assumption arithmetic: known-average-120000-0 (0.037426ms)
✔ Independent ROA / assumption arithmetic: known-average-120000-1500000 (0.035013ms)
✔ Independent ROA / assumption arithmetic: zero-assets (0.036565ms)
✔ Independent ROA / assumption arithmetic: zero-known-assets (0.078347ms)
✔ Independent ROA / assumption arithmetic: one-zero-endpoint (0.056084ms)
✔ Independent ROA / assumption arithmetic: negative-target (0.042664ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate0-h1 (0.16675ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate0-h60 (0.18698ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate0-h240 (0.091447ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate0-h600 (0.125909ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate3-h1 (0.08663ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate3-h60 (0.112879ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate3-h240 (0.07302ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate3-h600 (0.064156ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate9-h1 (0.069143ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate9-h60 (0.062825ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate9-h240 (0.065949ms)
✔ Independent ROA / assumption arithmetic: cash-gap-rate9-h600 (0.162564ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate0-h1 (0.082223ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate0-h60 (0.07345ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate0-h240 (0.127611ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate0-h600 (0.070666ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate3-h1 (0.072759ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate3-h60 (0.071768ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate3-h240 (0.069364ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate3-h600 (0.065408ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate9-h1 (0.069845ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate9-h60 (0.064046ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate9-h240 (0.063885ms)
✔ Independent ROA / assumption arithmetic: financed-gap-rate9-h600 (0.068492ms)
✔ Independent ROA / assumption arithmetic: cash-gap-all-zero-rates (0.190015ms)
✔ Independent ROA / assumption arithmetic: cash-gap-all-one-month (0.15314ms)
✔ Independent ROA / assumption arithmetic: cash-gap-new-cheaper (0.188513ms)
✔ Independent ROA / assumption arithmetic: financed-gap-all-zero-rates (0.129784ms)
✔ Independent ROA / assumption arithmetic: financed-gap-all-one-month (0.108372ms)
✔ Independent ROA / assumption arithmetic: financed-gap-new-cheaper (0.178608ms)
✔ Independent ROA / assumption arithmetic: zero-gap-loan (0.085038ms)
✔ Independent ROA / assumption arithmetic: no-cash-contribution (0.074782ms)
✔ Independent ROA / assumption arithmetic: price-equals-balance (0.068753ms)
✔ Independent ROA / assumption arithmetic: long-zero-gap-term (0.315042ms)
✔ Independent ROA / assumption arithmetic: large-principal-low-rate (0.261242ms)
✔ Independent ROA / assumption arithmetic: large-principal-high-rate (0.278377ms)
✔ Independent ROA / assumption arithmetic: tiny-principal-low-rate (0.724956ms)
✔ Independent ROA / assumption arithmetic: large-signed-income (0.066129ms)
✔ ROA / assumption client and export: return-on-assets/balances (0.613169ms)
✔ ROA / assumption client and export: return-on-assets/known-average (0.406278ms)
✔ ROA / assumption complete presets, scope and related links: return-on-assets (0.305588ms)
✔ ROA / assumption client and export: assumable-mortgage/cash-gap (0.657676ms)
✔ ROA / assumption client and export: assumable-mortgage/financed-gap (0.481932ms)
✔ ROA / assumption complete presets, scope and related links: assumable-mortgage (0.312388ms)
✔ ROA denominator semantics preserve undefined states and signed losses (0.199509ms)
✔ ROA margin and turnover identity uses fractions and no automatic annualization (0.069865ms)
✔ Assumption cash and interest conserve the same price plus cost at every horizon (1.625476ms)
✔ Assumption schedule retires old debt, stops future payments and preserves negative advantage (0.248012ms)
✔ Zero gap ignores inapplicable financing fields while real gap validates them (0.401461ms)
✔ Assumption rejects invalid scenario {"price":200000} (0.160841ms)
✔ Assumption rejects invalid scenario {"buyer_cash":150001} (0.07989ms)
✔ Assumption rejects invalid scenario {"remaining_months":0} (0.088332ms)
✔ Assumption rejects invalid scenario {"horizon_months":1.5} (0.083455ms)
✔ Assumption rejects invalid scenario {"new_rate":31} (0.124266ms)
✔ Assumption rejects invalid scenario {"assumption_fees":-1} (0.085208ms)
✔ Assumption rejects invalid scenario {"assumed_balance":0} (0.149835ms)
✔ Assumption rejects invalid scenario {"gap_months":0} (0.055252ms)
✔ ROA rejects invalid accounting input {"net_income":""} (0.089184ms)
✔ ROA rejects invalid accounting input {"net_income":"Infinity"} (0.044487ms)
✔ ROA rejects invalid accounting input {"beginning_assets":-1} (0.042704ms)
✔ ROA rejects invalid accounting input {"ending_assets":-1} (0.041082ms)
✔ ROA rejects invalid accounting input {"revenue":-1} (0.036815ms)
✔ ROA rejects invalid accounting input {"target_roa":101} (0.040371ms)
✔ Roth ladder matches all59 independent Decimal fixtures, annual cash ledgers and FIFO cohort records (2.442399ms)
✔ Conversions mature on January1 Y+5, never Y+4; earnings never enlarge the principal record (0.224676ms)
✔ Tax is paid outside Roth; unpaid taxes are explicit after cash runs out (0.138517ms)
✔ Regular contribution basis is spent first and all withdrawals are capped by market value (1.518225ms)
✔ Insufficient traditional value caps conversions without inventing basis or funds (0.099329ms)
✔ Roth ladder rejects unsupported ages, horizons, tax assumptions and non-finite amounts (0.28678ms)
✔ Ladder client dispatch, account chart and export preserve market-value versus available-principal distinctions (0.68058ms)
✔ Ladder has one canonical page, relevant retirement links, real questions and gated sharing without fake ratings (1.151986ms)
✔ Independent equal-budget / lease / financing / valuation case 1: 401k/roth-vs-traditional (0.391266ms)
✔ Independent equal-budget / lease / financing / valuation case 2: 401k/roth-vs-traditional (0.136905ms)
✔ Independent equal-budget / lease / financing / valuation case 3: 401k/roth-vs-traditional (0.102203ms)
✔ Independent equal-budget / lease / financing / valuation case 4: 401k/roth-vs-traditional (0.084496ms)
✔ Independent equal-budget / lease / financing / valuation case 5: 401k/roth-vs-traditional (0.058979ms)
✔ Independent equal-budget / lease / financing / valuation case 6: 401k/roth-vs-traditional (0.052189ms)
✔ Independent equal-budget / lease / financing / valuation case 7: 401k/roth-vs-traditional (0.062564ms)
✔ Independent equal-budget / lease / financing / valuation case 8: 401k/roth-vs-traditional (0.04687ms)
✔ Independent equal-budget / lease / financing / valuation case 9: auto-lease/payment (0.05958ms)
✔ Independent equal-budget / lease / financing / valuation case 10: auto-lease/payment (0.041813ms)
✔ Independent equal-budget / lease / financing / valuation case 11: fha-loan/monthly (2.073858ms)
✔ Independent equal-budget / lease / financing / valuation case 12: mortgage/monthly (2.752265ms)
✔ Independent equal-budget / lease / financing / valuation case 13: irr/irregular (0.185888ms)
✔ Independent equal-budget / lease / financing / valuation case 14: present-value/lump (0.059829ms)
✔ Independent equal-budget / lease / financing / valuation case 15: irr/irregular (0.079869ms)
✔ Independent equal-budget / lease / financing / valuation case 16: present-value/lump (0.041081ms)
✔ Roth comparison rejects over-allowance budgets instead of silently changing their basis (0.261372ms)
✔ Invalid tax, timing, amount and basis inputs do not produce plausible-looking comparisons (0.224507ms)
✔ A restored comparison link and export retain the budget basis and qualified-withdrawal scope (0.996363ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-1 (0.47425ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-2 (0.174702ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-3 (0.111927ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-4 (0.209104ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-5 (0.097906ms)
✔ Independent stock-compensation arithmetic: rsu-tax-public-6 (0.103936ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-1 (0.148963ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-2 (0.082053ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-3 (0.075754ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-4 (0.071958ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-5 (0.122834ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-6 (0.136875ms)
✔ Independent stock-compensation arithmetic: espp-tax-public-7 (0.071918ms)
✔ Independent stock-compensation arithmetic: supplemental-0 (0.052539ms)
✔ Independent stock-compensation arithmetic: supplemental-998000 (0.045228ms)
✔ Independent stock-compensation arithmetic: supplemental-999999.99 (0.106029ms)
✔ Independent stock-compensation arithmetic: supplemental-1000000 (0.053079ms)
✔ Independent stock-compensation arithmetic: supplemental-1000000.01 (0.044046ms)
✔ Independent stock-compensation arithmetic: supplemental-2000000 (0.042543ms)
✔ Independent stock-compensation arithmetic: fractional-share-delivery (0.056846ms)
✔ Independent stock-compensation arithmetic: all-withheld (0.082714ms)
✔ Independent stock-compensation arithmetic: rsu-hold-2025-11-24-2026-11-24 (0.069555ms)
✔ Independent stock-compensation arithmetic: rsu-hold-2025-11-23-2026-11-24 (0.051266ms)
✔ Independent stock-compensation arithmetic: rsu-hold-2024-02-29-2026-02-28 (0.046841ms)
✔ Independent stock-compensation arithmetic: rsu-hold-2025-01-01-2026-01-01 (0.047351ms)
✔ Independent stock-compensation arithmetic: rsu-hold-2025-01-01-2026-01-02 (0.045308ms)
✔ Independent stock-compensation arithmetic: same-day-zero-gain (0.052198ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-23-0 (0.066019ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-23-60 (0.15986ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-23-68 (0.066099ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-23-80 (0.058087ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-23-120 (0.058868ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-24-0 (0.057166ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-24-60 (0.121321ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-24-68 (0.078667ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-24-80 (0.056836ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-24-120 (0.055623ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-25-0 (0.055323ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-25-60 (0.0802ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-25-68 (0.057657ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-25-80 (0.060972ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-23-2025-11-25-120 (0.055573ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-23-0 (0.054783ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-23-60 (0.055073ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-23-68 (0.057136ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-23-80 (0.100561ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-23-120 (0.060831ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-24-0 (0.092108ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-24-60 (0.116184ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-24-68 (0.094752ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-24-80 (0.068112ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-24-120 (0.145368ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-25-0 (0.071056ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-25-60 (0.058027ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-25-68 (0.052849ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-25-80 (0.052679ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-24-2025-11-25-120 (0.052208ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-23-0 (0.05309ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-23-60 (0.053661ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-23-68 (0.103575ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-23-80 (0.064256ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-23-120 (0.056505ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-24-0 (0.054581ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-24-60 (0.141813ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-24-68 (0.122043ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-24-80 (0.177415ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-24-120 (0.154702ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-25-0 (0.122143ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-25-60 (0.106359ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-25-68 (0.158998ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-25-80 (0.107801ms)
✔ Independent stock-compensation arithmetic: espp-bound-2024-11-25-2025-11-25-120 (0.070385ms)
✔ Independent stock-compensation arithmetic: leap-grant-2026-02-27 (0.062573ms)
✔ Independent stock-compensation arithmetic: leap-grant-2026-02-28 (0.120881ms)
✔ Independent stock-compensation arithmetic: leap-grant-2026-03-01 (0.059709ms)
✔ Independent stock-compensation arithmetic: fees-affect-capital-not-fmv (0.057626ms)
✔ Independent stock-compensation arithmetic: fixed-option-above-original-fmv (0.05323ms)
✔ Independent stock-compensation arithmetic: derive-Lower of grant / purchase FMV-0 (0.068322ms)
✔ Independent stock-compensation arithmetic: derive-Lower of grant / purchase FMV-10 (0.066369ms)
✔ Independent stock-compensation arithmetic: derive-Lower of grant / purchase FMV-15 (0.055102ms)
✔ Independent stock-compensation arithmetic: derive-Purchase-date FMV only-0 (0.050165ms)
✔ Independent stock-compensation arithmetic: derive-Purchase-date FMV only-10 (0.055152ms)
✔ Independent stock-compensation arithmetic: derive-Purchase-date FMV only-15 (0.050506ms)
✔ Stock-compensation client and export: rsu-tax/delivery (0.683054ms)
✔ Stock-compensation client and export: rsu-tax/sale (0.357826ms)
✔ Stock-compensation complete presets, links and scope: rsu-tax (0.438137ms)
✔ Stock-compensation client and export: espp-tax/known-price (0.418638ms)
✔ Stock-compensation client and export: espp-tax/discount-price (0.473549ms)
✔ Stock-compensation complete presets, links and scope: espp-tax (0.369674ms)
✔ Delivery conserves gross value and federal gap excludes supplied other withholding (0.208643ms)
✔ Optional and actual withholding hide and ignore the other method’s input (0.159048ms)
✔ Already-taxed RSU basis is not a second wage charge and losses get no automatic benefit (0.111718ms)
✔ ESPP compensation and capital loss conserve economic gain despite different tax classifications (0.777205ms)
✔ Calendar anniversaries do not use fixed 365-day years (0.153069ms)
✔ Stock compensation rejects unsupported years, plans, bad data and impossible allocated withholding (0.724205ms)
✔ Salary and IRA FAQs retain functional links, explain scope and advance only their content review dates (0.175212ms)
✔ Question examples reproduce gross salary arithmetic and whole-year IRA cash flows (0.22677ms)
✔ savings APY accumulation uses effective yield and exact contribution timing (0.266489ms)
✔ savings APY required deposit independently matches annuity equation and accumulation (0.24029ms)
✔ savings APY goal-time returns first whole month crossing target (0.131878ms)
✔ savings APY zero, negative, tax and already covered goals behave consistently (0.131977ms)
✔ legacy savings links retain nominal compounding in all three modes (1.246728ms)
✔ savings rejects invalid APY and has no APY selector on other shared growth tools (0.179479ms)
✔ Yearly grouping conserves flows and uses last balance, including partial years (0.221302ms)
✔ Annual loan tables follow selected weekly repayment frequency (0.162714ms)
✔ Mortgage annual tables retain dates and sum taxes separately (1.841349ms)
✔ DDB matches Microsoft 150% declining-balance example without terminal write-down (0.159819ms)
✔ DDB matches Microsoft double-declining final-period example (0.223765ms)
✔ Verified auto tax treatments distinguish rebates and Michigan capped trade credit (0.105629ms)
✔ Actual-days fiscal proration includes leap days and rejects out-of-year service (0.361802ms)
✔ Bond month-end coupons stay anchored to February end instead of rolling into March (0.162414ms)
✔ Biweekly payoff and weekly business-loan summaries use their actual period counts (0.320721ms)
✔ Cash-back comparison includes different rebate tax bases and upfront costs (0.142373ms)
✔ Arithmetic precedence, unary sign and right associative powers (3.396109ms)
✔ Scientific notation and implicit multiplication use a mathematical grammar (0.174281ms)
✔ Degree and radian trigonometry and inverse functions (0.232769ms)
✔ Logarithms, roots, factorial and postfix percentage (0.152399ms)
✔ Real-number domain and finite-result errors are explicit (0.277836ms)
✔ Malformed expressions and executable code are rejected without execution (0.212748ms)
✔ Resource limits bound expression length, tokens and recursion (0.342824ms)
✔ Schedule SE normal earnings, tax split and deductible half are independently reconciled (0.212659ms)
✔ W-2 coordination uses individual SS cap and separately allocates Additional Medicare (0.130005ms)
✔ SE small-earnings threshold, selected year, losses and joint individual caps (0.275643ms)
✔ Card percentage minimum, dollar floor, zero balance and no negative amortization (0.350665ms)
✔ Minimum comparison makes extra-payment savings visible without changing the minimum-only result (0.358858ms)
✔ No-fee APR matches contract rate; fees reconcile once and increase cash-flow APR (0.469533ms)
✔ CD comparison uses constant APY without double compounding (0.129814ms)
✔ 401k contribution tax savings separates Roth, mandatory Roth catch-up and payroll taxes (0.160971ms)
✔ New SE and 401k tax mode load in browser dispatch; researched worked examples execute (1.223613ms)
✔ Every guide presents consistent real editorial dates in article schema, sitemap and sharing metadata (6.310345ms)
✔ All catalog legacy HTML aliases redirect directly to canonical pages, with renamed routes preserved (0.78051ms)
✔ SEO defaults never invent a public origin or enable preview indexing (0.299058ms)
✔ Production sitemap lists canonical pages and only reviewed content dates (2.863751ms)
✔ Calculator canonicals consolidate shared query variants and schema matches the real app (0.268482ms)
✔ Published worked example: amortization / Zero-interest amortization over 12 months (0.225037ms)
✔ Published worked example: amortization / Monthly repayment with a 12% nominal annual rate (0.07961ms)
✔ Published worked example: amortization / No extra principal — full payoff comparison (0.168232ms)
✔ Published worked example: amortization / Add $100 each month — full payoff comparison (0.209965ms)
✔ Published worked example: amortization / Add $1,200 every year, starting month 12 — full payoff comparison (0.158197ms)
✔ Published worked example: amortization / Add $5,000 once in month 12 — full payoff comparison (0.160891ms)
✔ Published worked example: mortgage-payoff / Pay off a zero-interest balance faster (0.068513ms)
✔ Published worked example: mortgage-payoff / Start with a positive-interest repayment baseline (0.065298ms)
✔ Published worked example: mortgage-payoff / Add $250 monthly to the same mortgage (0.091187ms)
✔ Published worked example: mortgage-payoff / Make a one-time $10,000 extra payment in month one (0.078308ms)
✔ Published worked example: mortgage-payoff / Derive a current balance from original-loan information (0.090836ms)
✔ Published worked example: mortgage-payoff / Time an annual mortgage extra payment at month twelve (0.061753ms)
✔ Published worked example: mortgage-payoff / Delay a $10,000 mortgage principal payment until month twenty-four (0.052298ms)
✔ Published worked example: house-affordability / Translate a monthly housing budget into a home price (0.049814ms)
✔ Published worked example: house-affordability / Use a dollar down payment and fixed housing costs (0.039229ms)
✔ Published worked example: house-affordability / Estimate a home price from $100,000 gross income (0.042925ms)
✔ Published worked example: house-affordability / Compare the same income with $1,000 monthly debt (0.032378ms)
✔ Published worked example: house-affordability / Allow for 1% annual maintenance within the same housing budget (0.03337ms)
✔ Published worked example: house-affordability / Solve a home price with $100,000 cash down and fixed housing allowances (0.030836ms)
✔ Published worked example: rent / How much rent fits a 60,000 annual income? (0.031988ms)
✔ Published worked example: rent / Budget rent with no monthly debt (0.028333ms)
✔ Published worked example: rent / Compare the same rent budget with debt payments (0.024106ms)
✔ Published worked example: rent / Compare two rent limits on $50,000 annual income (0.024818ms)
✔ Published worked example: debt-to-income-ratio / Calculate debt-to-income with monthly payments (0.05366ms)
✔ Published worked example: refinance / A lower refinance payment without interest savings (0.054612ms)
✔ Published worked example: refinance / Check a simple payment-based refinance break-even (0.158027ms)
✔ Published worked example: refinance / Finance $3,000 refinance costs without treating them as free (0.170625ms)
✔ Published worked example: refinance / Keep an increased refinance payment distinct from simple recovery (0.116415ms)
✔ Published worked example: rental-property / Cash needed for an all-cash rental purchase (0.198457ms)
✔ Published worked example: rental-property / Separate cash purchase operating income from total return (0.090636ms)
✔ Published worked example: rental-property / Isolate how leverage changes invested cash and cash-on-cash (0.079829ms)
✔ Published worked example: rental-property / Keep positive rental cash flow separate from an exit loss (0.148582ms)
✔ Published worked example: apr / APR on a loan with no interest or fees (0.103515ms)
✔ Published worked example: apr / A no-fee loan keeps the nominal annual rate (0.085758ms)
✔ Published worked example: fha-loan / Separate FHA principal and interest from insurance (0.389764ms)
✔ Published worked example: fha-loan / FHA purchase with 3.5% down and financed upfront MIP (0.971826ms)
✔ Published worked example: fha-loan / FHA purchase with 10% down (1.240409ms)
✔ Published worked example: fha-loan / Read FHA premium LTV using a lower appraisal (1.018426ms)
✔ Published worked example: fha-loan / Add $100 monthly to an FHA loan without changing its premium baseline (0.848091ms)
✔ Published worked example: va-mortgage / VA payment with an assumed funding-fee exemption (0.402783ms)
✔ Published worked example: va-mortgage / Finance the funding fee on a $400,000 VA purchase (0.880078ms)
✔ Published worked example: va-mortgage / Pay the same VA funding fee at closing (0.84078ms)
✔ Published worked example: va-mortgage / Include property costs in a VA payment without monthly MIP (0.915982ms)
✔ Published worked example: va-mortgage / Apply the documented manufactured-home-only prior-use category (0.85412ms)
✔ Published worked example: home-equity-loan / Repay a home equity loan over one year (0.063535ms)
✔ Published worked example: home-equity-loan / Monthly repayment with a 12% nominal annual rate (0.047ms)
✔ Published worked example: home-equity-loan / Estimate a $60,000 fixed home equity loan without closing costs (0.092148ms)
✔ Published worked example: home-equity-loan / Pay $1,500 closing costs upfront on the same loan (0.092839ms)
✔ Published worked example: home-equity-loan / Finance $1,500 closing costs into the home equity loan (0.090606ms)
✔ Published worked example: home-equity-loan / Deduct $1,500 home equity closing costs from proceeds (0.090816ms)
✔ Published worked example: home-equity-loan / Keep an upfront fee when the stated interest rate is zero (0.089484ms)
✔ Published worked example: heloc / Estimate available HELOC credit from an LTV cap (0.037987ms)
✔ Published worked example: heloc / Annual fees stop when HELOC repayment starts (0.139479ms)
✔ Published worked example: heloc / Separate annual account fees from HELOC interest (0.11289ms)
✔ Published worked example: heloc / Compare the two phases of a $60,000 HELOC (0.542583ms)
✔ Published worked example: heloc / Stress-test the same HELOC at a constant 10% rate (0.848431ms)
✔ Published worked example: heloc / Estimate additional credit under an assumed 80% combined LTV (0.071277ms)
✔ Published worked example: heloc / Pay a 2% HELOC closing charge outside the borrowed balance (1.40104ms)
✔ Published worked example: heloc / Start HELOC repayment without a draw period (1.025507ms)
✔ Published worked example: heloc / Clamp an assumed HELOC borrowing ceiling at zero (0.061252ms)
✔ Published worked example: down-payment / Down payment plus closing costs on a 400,000 home (0.061543ms)
✔ Published worked example: rent-vs-buy / Equity after the fixed 30-year rent-versus-buy comparison (0.406028ms)
✔ Published worked example: rent-vs-buy / Isolating purchase and selling costs (0.392378ms)
✔ Published worked example: rent-vs-buy / Hold home appreciation at zero in the rent-versus-buy model (0.446659ms)
✔ Published worked example: rent-vs-buy / Remove investment growth without hiding rent-versus-buy funding gaps (0.48068ms)
✔ Published worked example: auto-loan / Monthly car payment after a down payment (0.17343ms)
✔ Published worked example: auto-loan / Monthly repayment with a 12% nominal annual rate (0.112869ms)
✔ Published worked example: auto-loan / Compare a car down payment at zero interest (0.074461ms)
✔ Published worked example: auto-loan / Solve a vehicle price from a $600 loan-payment budget (0.218247ms)
✔ Published worked example: cash-back-or-low-interest / Compare a rebate when both financing rates are zero (0.088252ms)
✔ Published worked example: cash-back-or-low-interest / Compare a $2,500 rebate at 7% with 2.9% financing (0.071377ms)
✔ Published worked example: cash-back-or-low-interest / See how a $4,000 rebate reverses the comparison (0.065718ms)
✔ Published worked example: auto-lease / A lease payment with no finance charge (0.062033ms)
✔ Published worked example: auto-lease / Build a monthly lease payment from its components (0.055213ms)
✔ Published worked example: auto-lease / Use a quoted money factor of 0.0025 (0.052849ms)
✔ Published worked example: auto-lease / Solve vehicle price from a $500 tax-inclusive lease payment (0.058958ms)
✔ Published worked example: investment / Investment growth with annual compounding (0.0797ms)
✔ Published worked example: investment / Reconcile one-year compound growth without deposits (0.053801ms)
✔ Published worked example: investment / Solve a monthly contribution at zero return (0.105448ms)
✔ Published worked example: investment / Solve the annual return implied by a target (0.246479ms)
✔ Published worked example: investment / Find the initial investment needed for a target (0.076885ms)
✔ Published worked example: investment / Find the first whole month reaching a goal (0.105949ms)
✔ Published worked example: finance / Understand cash-flow signs in a TVM calculation (0.060311ms)
✔ Published worked example: finance / Solve the monthly payment on a one-year loan (0.051827ms)
✔ Published worked example: finance / Recover a rate from present and future cash flows (0.091607ms)
✔ Published worked example: finance / Solve how many annual periods the same growth needs (0.06022ms)
✔ Published worked example: finance / Find the investment needed for a future receipt (0.063736ms)
✔ Published worked example: interest-rate / Find a loan rate from twelve monthly payments (0.064046ms)
✔ Published worked example: interest-rate / Reconstruct a five-year auto-loan rate (0.052399ms)
✔ Published worked example: interest-rate / Find the rate when payments equal principal (0.043245ms)
✔ Published worked example: savings / Build savings with monthly deposits and no interest (0.07404ms)
✔ Published worked example: savings / Save 12,000 in a year with monthly deposits (0.143235ms)
✔ Published worked example: savings / Reach a savings goal after twelve deposits (0.095773ms)
✔ Published worked example: savings / One year of savings at an illustrative 4% APY (0.070275ms)
✔ Published worked example: savings / Save $15,000 in one year with interest (0.075914ms)
✔ Published worked example: savings / Reach $15,000 with $200 monthly deposits (0.163656ms)
✔ Published worked example: savings / Earlier deadline: 36 months (0.077987ms)
✔ Published worked example: savings / Time needed with USD 400 monthly (0.200701ms)
✔ Published worked example: simple-interest / Simple interest on 10,000 for four years (0.058227ms)
✔ Published worked example: cd / A two-year CD with annual compounding (0.083395ms)
✔ Published worked example: cd / A 6-month CD at an illustrative 4% APY (0.130425ms)
✔ Published worked example: cd / A 12-month CD at an illustrative 4% APY (0.048993ms)
✔ Published worked example: cd / A 24-month CD at an illustrative 4% APY (0.085077ms)
✔ Published worked example: cd / 14 months at 4% APY (0.051657ms)
✔ Published worked example: bond / Price a one-year zero-coupon bond (0.041963ms)
✔ Published worked example: bond / Price a two-year coupon bond below face value (0.029864ms)
✔ Published worked example: bond / Recover yield from the coupon bond’s unrounded price (0.10027ms)
✔ Published worked example: bond / Separate clean price from accrued coupon interest (0.103094ms)
✔ Published worked example: mutual-fund / How a front-end load reduces invested money (0.059289ms)
✔ Published worked example: mutual-fund / Annual expense rises to 2% (0.051918ms)
✔ Published worked example: mutual-fund / No entry load; 1% annual expense (0.04708ms)
✔ Published worked example: mutual-fund / Add a 2% final-balance exit charge (0.047722ms)
✔ Published worked example: average-return / Why average return can hide a loss (0.058277ms)
✔ Published worked example: average-return / Measure return when another deposit is added later (0.130976ms)
✔ Published worked example: average-return / Annualize returns from unequal holding periods (0.063685ms)
✔ Published worked example: roi / Calculate ROI from a 1,000 investment (0.041292ms)
✔ Published worked example: roi / Distinguish total ROI from a compound annual return (0.027551ms)
✔ Published worked example: roi / Preserve a negative investment return (0.02608ms)
✔ Published worked example: roi / Use the date mode’s actual-days-over-365 convention (0.035383ms)
✔ Published worked example: roi / Compare a smaller total ROI over a shorter holding period (0.027641ms)
✔ Published worked example: roi / Include entry and exit fees once (0.024527ms)
✔ Published worked example: roi / Interpret annualization of a six-month gain (0.024166ms)
✔ Published worked example: payback-period / Recover an investment with four equal inflows (0.047952ms)
✔ Published worked example: present-value / Present value of 1,100 received next period (0.029374ms)
✔ Published worked example: future-value / Future value over two periods (0.029424ms)
✔ Published worked example: pension / Value one year of pension payments at a zero discount rate (0.038768ms)
✔ Published worked example: pension / Compare an undiscounted pension with a cash offer (0.048222ms)
✔ Published worked example: pension / Discount the same monthly pension (0.053881ms)
✔ Published worked example: pension / Separate joint income from the later survivor benefit (0.087441ms)
✔ Published worked example: pension / Compare the payment years lost by retiring later (0.085468ms)
✔ Published worked example: social-security / Compare benefit streams over a short illustrative lifespan (0.037006ms)
✔ Published worked example: social-security / Compare the number of payment years at zero discount (0.080962ms)
✔ Published worked example: social-security / Put two claiming streams on the same valuation date (0.079939ms)
✔ Published worked example: social-security / Test how a short entered horizon changes the best whole age (0.080801ms)
✔ Published worked example: annuity / Accumulate an annuity with monthly contributions (0.035323ms)
✔ Published worked example: annuity / Project contributions at period end (0.030425ms)
✔ Published worked example: annuity / Compare beginning-of-period contributions (0.02681ms)
✔ Published worked example: annuity / Reconcile deposits with no growth (0.026549ms)
✔ Published worked example: annuity-payout / Monthly withdrawals from a zero-return annuity balance (0.113711ms)
✔ Published worked example: annuity-payout / Divide a balance into twelve zero-return payouts (0.037766ms)
✔ Published worked example: annuity-payout / Use an effective annual return for monthly payouts (0.031988ms)
✔ Published worked example: annuity-payout / Cap a final payout instead of inventing a full payment (0.028402ms)
✔ Published worked example: roth-ira / Separate IRA contributions from investment growth (0.036735ms)
✔ Published worked example: roth-ira / Project ten annual Roth IRA deposits of $6,000 (0.034992ms)
✔ Published worked example: roth-ira / Compare Roth growth with zero investment return (0.032098ms)
✔ Published worked example: ira / Apply an assumed retirement tax rate to an IRA balance (0.03359ms)
✔ Published worked example: salary / Convert 30 per hour to annual salary (0.082954ms)
✔ Published worked example: salary / Convert $62,400 annual salary to $30 per hour (0.036916ms)
✔ Published worked example: marriage-tax / Understand the tax-difference sign with zero income (0.223164ms)
✔ Published worked example: marriage-tax / Marriage tax savings with one 80,000 wage income in 2026 (0.144977ms)
✔ Published worked example: estate-tax / Calculate an estate before applying the exclusion (0.051257ms)
✔ Published worked example: take-home-paycheck / Read the zero-wage paycheck baseline (0.100761ms)
✔ Published worked example: take-home-paycheck / Federal-only paycheck illustration on an 80,000 salary (0.086409ms)
✔ Published worked example: take-home-paycheck / A simple paycheck from one job (0.093941ms)
✔ Published worked example: payment / Find a monthly payment at zero interest (0.084947ms)
✔ Published worked example: payment / Monthly repayment with a 12% nominal annual rate (0.038418ms)
✔ Published worked example: currency / Convert USD to EUR using a custom exchange rate (0.035534ms)
✔ Published worked example: inflation / Adjust purchasing power using two CPI index values (0.040291ms)
✔ Published worked example: sales-tax / Add 7 percent sales tax to a price (0.029645ms)
✔ Published worked example: credit-card / Pay down a zero-APR credit card with fixed payments (0.034642ms)
✔ Published worked example: credit-card / Pay $150 monthly on a card at 24% APR (0.044797ms)
✔ Published worked example: credit-card / Pay $250 monthly on the same card (0.034742ms)
✔ Published worked example: credit-card / Repay the same card in 24 months (0.034472ms)
✔ Published worked example: credit-card / Compare a declining percentage minimum (0.121733ms)
✔ Published worked example: credit-card / Pay $300 instead of $200 on a $6,000 card balance (0.038248ms)
✔ Published worked example: credit-card / A percentage minimum plus interest (0.094231ms)
✔ Published worked example: credit-cards-payoff / Repay two cards using a combined monthly budget (0.068603ms)
✔ Published worked example: credit-cards-payoff / Keeping a larger combined budget across both cards (0.043294ms)
✔ Published worked example: debt-payoff / Use extra payments on multiple zero-rate debts (0.077426ms)
✔ Published worked example: debt-payoff / Avalanche with payment rollover (0.064316ms)
✔ Published worked example: debt-payoff / Snowball with payment rollover (0.054191ms)
✔ Published worked example: debt-payoff / Avalanche with rollover turned off (0.056084ms)
✔ Published worked example: debt-payoff / Snowball with rollover turned off (0.135633ms)
✔ Published worked example: debt-payoff / Pay the smallest balance first with a debt snowball (0.086519ms)
✔ Published worked example: debt-consolidation / A fee-free consolidation with zero interest (0.064036ms)
✔ Published worked example: debt-consolidation / Compare interest plus fees rather than the rate alone (0.077466ms)
✔ Published worked example: debt-consolidation / A lower payment can cost more over a longer term (0.083224ms)
✔ Published worked example: debt-consolidation / Pay the consolidation fee upfront instead of financing it (0.070406ms)
✔ Published worked example: debt-consolidation / Consolidate two different-rate cards with a five-year loan (0.141823ms)
✔ Published worked example: repayment / Repay 12,000 with twelve monthly installments (0.046079ms)
✔ Published worked example: repayment / Monthly repayment with a 12% nominal annual rate (0.034612ms)
✔ Published worked example: repayment / Extra loan payments save one month and 5.15 of interest (0.038678ms)
✔ Published worked example: repayment / Add a $2,000 lump sum in the first payment month (0.049995ms)
✔ Published worked example: student-loan / A one-year student loan repayment illustration (0.035243ms)
✔ Published worked example: student-loan / Monthly repayment with a 12% nominal annual rate (0.028893ms)
✔ Published worked example: student-loan / Repay a $30,000 student loan over ten years (0.130156ms)
✔ Published worked example: student-loan / Add $100 monthly to the same student loan (0.071527ms)
✔ Published worked example: student-loan / Illustrate two years of borrowing before repayment (0.074752ms)
✔ Published worked example: student-loan / Add $1,200 annually to a student loan (0.057546ms)
✔ Published worked example: student-loan / Make one $1,200 extra student-loan payment (0.061733ms)
✔ Published worked example: college-cost / Plan for four years of constant college costs (0.129134ms)
✔ Published worked example: depreciation / Straight-line depreciation with a salvage value (0.061653ms)
✔ Published worked example: depreciation / Compare declining balance with the same straight-line asset (0.039459ms)
✔ Published worked example: depreciation / Use sum-of-years digits on the same asset (0.03368ms)
✔ Published worked example: margin / Profit margin versus markup on the same sale (0.031066ms)
✔ Published worked example: margin / Convert a markup on cost into selling price and margin (0.032989ms)
✔ Published worked example: margin / Stock margin: separate position value from your equity (0.031407ms)
✔ Published worked example: margin / FX margin: keep notional and collateral in the quote currency (0.029184ms)
✔ Published worked example: discount / Take 20 percent off a price of 100 (0.032238ms)
✔ Published worked example: discount / Apply 20% off, then an additional 10% off (0.034632ms)
✔ Published worked example: discount / Recover the price before 20% off (0.027552ms)
✔ Published worked example: business-loan / Separate business borrowing fees from principal repayment (0.050405ms)
✔ Published worked example: business-loan / Monthly repayment with a 12% nominal annual rate (0.042714ms)
✔ Published worked example: business-loan / See how deducted fees reduce proceeds and raise modeled APR (0.038688ms)
✔ Published worked example: business-loan / Finance the same $500 fees instead (0.040081ms)
✔ Published worked example: business-loan / Keep insurance separate from interest totals (0.040491ms)
✔ Published worked example: personal-loan / A personal loan with no fees or interest (0.040601ms)
✔ Published worked example: personal-loan / Monthly repayment with a 12% nominal annual rate (0.070686ms)
✔ Published worked example: personal-loan / Compare a 12% loan with a deducted 3% fee (0.059039ms)
✔ Published worked example: personal-loan / Finance the same personal loan origination fee (0.048723ms)
✔ Published worked example: personal-loan / Show the cost of a fee on a zero-interest loan (0.048082ms)
✔ Published worked example: personal-loan / Read a separately paid personal-loan fee as net initial cash (0.045058ms)
✔ Published worked example: personal-loan / Separate $20 monthly insurance from loan interest (0.046379ms)
✔ Published worked example: boat-loan / Calculate a boat payment after a cash down payment (0.05357ms)
✔ Published worked example: boat-loan / Monthly repayment with a 12% nominal annual rate (0.047441ms)
✔ Published worked example: boat-loan / Finance tax and fees on a $50,000 boat (0.065748ms)
✔ Published worked example: boat-loan / Compare a 20-year term on the same boat (0.103385ms)
✔ Published worked example: boat-loan / Pay boat tax and fees upfront (0.065538ms)
✔ Published worked example: boat-loan / Work backward from a $700 monthly boat payment (0.071067ms)
✔ Published worked example: boat-loan / 10 years, USD 20,000 down (0.067931ms)
✔ Published worked example: lease / Lease payments with no residual or interest (0.060911ms)
✔ Published worked example: lease / Compute a lease payment with interest and a residual (0.029925ms)
✔ Published worked example: lease / Recover the lease rate from the same payment (0.076805ms)
✔ Published worked example: budget / Monthly budget after tax and housing (0.163635ms)
✔ Published worked example: budget / Convert annual salary and reserve money for saving (0.120661ms)
✔ Published worked example: budget / Normalize biweekly income and annual bills (0.087081ms)
✔ Published worked example: budget / Show a shortfall without hiding it (0.07956ms)
✔ Published worked example: commission / Calculate a five-percent sales commission (0.032479ms)
✔ Published worked example: commission / Find a missing commission rate (0.03997ms)
✔ Published worked example: percentage / Find 15 percent of 200 (0.038378ms)
✔ Published worked example: percentage / Increase from 80 to 100 (0.034361ms)
✔ Published worked example: tip-bill-split / Split a 115 dollar total among three people (0.210676ms)
✔ Published worked example: date / Count across a leap day (0.054642ms)
✔ Published worked example: date / Add one day at the end of February in a leap year (0.042573ms)
✔ Published worked example: unit-converter / Convert one metre to centimetres (0.035944ms)
✔ Published worked example: unit-converter / Convert water’s freezing point between temperature scales (0.028072ms)
✔ Published worked example: scientific / Combine a degree-mode sine and a power (0.245648ms)
✔ Published worked example: scientific / Use parentheses to change arithmetic order (0.111057ms)
✔ Published worked example: scientific / Evaluate a sine in radians (0.097787ms)
✔ Published worked example: cagr / Double over ten years (0.08643ms)
✔ Published worked example: cagr / Reverse CAGR ending value (0.038658ms)
✔ Published worked example: markup / Cost 100 with 50% markup (0.028002ms)
✔ Published worked example: markup / Price from a 25% margin (0.028032ms)
✔ Published worked example: markup / Convert a 25% margin to markup (0.03326ms)
✔ Published worked example: emergency-fund / Six months of essential expenses (0.029454ms)
✔ Published worked example: emergency-fund / Build a reserve over 26 months (0.025749ms)
✔ Published worked example: emergency-fund / Compare a 3-month emergency reserve (0.023786ms)
✔ Published worked example: emergency-fund / Compare a 12-month emergency reserve (0.022033ms)
✔ Published worked example: break-even / Cover fixed costs with 500 units (0.029595ms)
✔ Published worked example: break-even / Earn 5,000 operating profit (0.025689ms)
✔ Published worked example: break-even / Cover $10,000 fixed cost at $20 unit contribution (0.020631ms)
✔ Published worked example: break-even / Round a fractional break-even point upward (0.021422ms)
✔ Published worked example: break-even / Add a target operating profit (0.022084ms)
✔ Published worked example: break-even / Solve a selling price at an entered volume (0.02691ms)
✔ Published worked example: investment-fee / One year of a 1% advisor fee (0.047431ms)
✔ Published worked example: investment-fee / Fund fees already in the quoted return (0.02611ms)
✔ Published worked example: investment-fee / 0.20% fund fee; no advisor fee (0.067781ms)
✔ Published worked example: investment-fee / Equivalent return already after fund fees (0.032709ms)
✔ Published worked example: investment-fee / Compare 0.20% and 0.05% fund fees (0.036655ms)
✔ Published worked example: real-return / 8% nominal return and 3% inflation (0.028343ms)
✔ Published worked example: real-return / Ten-year purchasing power at matching rates (0.061542ms)
✔ Published worked example: vat / Add 20% VAT to a net price of 100 (0.04662ms)
✔ Published worked example: vat / Remove 20% VAT from a gross price of 120 (0.028052ms)
✔ Published worked example: vat / Find the rate from a gross price and tax amount (0.035994ms)
✔ Published worked example: loan / A 100,000 loan at 6% over 30 years (0.150295ms)
✔ Published worked example: loan / A two-year loan with one maturity payment (0.03327ms)
✔ Published worked example: loan / Discount the same future payment back to today (0.030987ms)
✔ Published worked example: mortgage / Separate loan payment from ownership costs (0.941871ms)
✔ Published worked example: mortgage / Add annual taxes and insurance to principal and interest (0.904726ms)
✔ Published worked example: mortgage / Automatic PMI with 4% down (1.327659ms)
✔ Published worked example: mortgage / Project an existing balance with no interest (0.174332ms)
✔ Published worked example: mortgage / 30 years, 10% down and manual PMI (1.521339ms)
✔ Published worked example: mortgage / 30 years, tax and insurance rise 3% (0.992858ms)
✔ Published worked example: interest / Grow 1,000 at 5% with no additions (0.07341ms)
✔ Published worked example: compound-interest / Compound growth with monthly contributions (0.038928ms)
✔ Published worked example: compound-interest / Convert 5% nominal monthly compounding to an annual rate (0.03347ms)
✔ Published worked example: compound-interest / 5% nominal, daily compounding (0.040801ms)
✔ Published worked example: compound-interest / Same yield, converted daily rate (0.039659ms)
✔ Published worked example: compound-interest / 5% monthly, 3% inflation (0.038327ms)
✔ Published worked example: retirement / Keep annual deposits separate from monthly savings (0.101983ms)
✔ Published worked example: retirement / Save from age 35 to 67 toward 600,000 (0.091717ms)
✔ Published worked example: retirement / Find an immediate shortfall when retirement starts now (0.080381ms)
✔ Published worked example: retirement / Count the smaller final retirement withdrawal (0.044326ms)
✔ Published worked example: retirement / Start withdrawals from $1 million with 2% inflation (0.034091ms)
✔ Published worked example: retirement / Compare the same retirement with fixed dollar withdrawals (0.033601ms)
✔ Published worked example: 401k / Withdraw a retirement balance over one year (0.048643ms)
✔ Published worked example: 401k / Find a steady contribution window for a two-tier match (0.038407ms)
✔ Published worked example: 401k / Understand the first year of a 401(k) projection (0.07367ms)
✔ Published worked example: 401k / Separate employee contributions from the employer match (0.064016ms)
✔ Published worked example: 401k / Estimate the net of an early $10,000 distribution (0.029594ms)
✔ Published worked example: 401k / Traditional deferrals and estimated paycheck cost (0.086329ms)
✔ Published worked example: 401k / Compare one year with the same take-home budget (0.076835ms)
✔ Published worked example: 401k / 50% of first 3% (0.03983ms)
✔ Published worked example: income-tax / A basic 2026 single wage-earner estimate (0.118187ms)
✔ Published worked example: rmd / Uniform Lifetime Table example at age 75 (0.04676ms)
✔ Published worked example: rmd / Compute a $10,000 RMD at age 73 (0.050305ms)
✔ Published worked example: rmd / Compute a 2026 owner RMD at age 80 (0.036174ms)
✔ Published worked example: rmd / Track a remaining 2026 RMD after credited withdrawals (0.028773ms)
✔ Published worked example: irr / A 40,000 investment with three annual inflows (0.084186ms)
✔ Published worked example: irr / Monthly cash-flow periods, annual IRR (0.066509ms)
✔ Published worked example: irr / A cash-flow pattern with two IRRs (0.446189ms)
✔ Published worked example: irr / Annualize a six-month investment without interim flows (0.065217ms)
✔ Published worked example: irr / Verify a simple annual IRR (0.050686ms)
✔ Published worked example: irr / Recognize two valid IRRs for one cash-flow sequence (0.400099ms)
✔ Published worked example: irr / Preserve an empty year and a negative annual return (0.050786ms)
✔ Published worked example: pmi / A quoted PMI premium with zero interest (0.175242ms)
✔ Published worked example: pmi / A low current LTV does not prove PMI has ended (0.191337ms)
✔ Published worked example: pmi / Estimate PMI on a $500,000 home using a lender quote (0.164517ms)
✔ Published worked example: pmi / Compare PMI with a 20% down payment (0.208602ms)
✔ Published worked example: biweekly-mortgage / An extra annual payment without interest (0.062885ms)
✔ Published worked example: biweekly-mortgage / Same annual budget, monthly alternative (0.045939ms)
✔ Published worked example: biweekly-mortgage / A $300,000 mortgage at 6%: monthly versus biweekly (0.296004ms)
✔ Published worked example: discount-points / One point costs one percent, not a promised rate reduction (0.103966ms)
✔ Published worked example: discount-points / Points with no rate benefit never recover their cost (0.043155ms)
✔ Published worked example: discount-points / Buying one point: sell or refinance after 3 years (0.089364ms)
✔ Published worked example: discount-points / Buying one point: sell or refinance after 5 years (0.087802ms)
✔ Published worked example: discount-points / Buying one point: sell or refinance after 10 years (0.091217ms)
✔ Published worked example: mortgage-recast / Zero-interest recast lowers payment but the fee still costs money (0.054332ms)
✔ Published worked example: mortgage-recast / A one-year balance with two months already prepaid (0.082794ms)
✔ Published worked example: tax-equivalent-yield / Four percent exempt equals five percent taxable at a 20% rate (0.051066ms)
✔ Published worked example: treasury-bill / TreasuryDirect discount-pricing example (0.041522ms)
✔ Published worked example: treasury-bill / Quoted price separates gross profit from fee and tax (0.031367ms)
✔ Published worked example: roas / Turn $12,000 of revenue and $3,000 of ads into 4x ROAS (0.032909ms)
✔ Published worked example: roas / Find break-even ROAS with a 40% contribution margin (0.036054ms)
✔ Published worked example: roas / Leave a 10% post-ad contribution from a 40% pre-ad margin (0.027371ms)
✔ Published worked example: landed-cost / Estimate $6,800 landed cost for 500 units (0.041332ms)
✔ Published worked example: landed-cost / Avoid adding charges twice to an all-in quote (0.027771ms)
✔ Published worked example: quick-ratio / Calculate quick ratio from liquid-asset components (0.028473ms)
✔ Published worked example: quick-ratio / Reconcile quick ratio using exclusions (0.024176ms)
✔ Published worked example: current-ratio / Compare a current ratio of 3.2 with $55,000 working capital (0.027161ms)
✔ Published worked example: current-ratio / Build the same current assets from components (0.034332ms)
✔ Published worked example: coast-fire / Invest until age 49, then model a contribution-free path to 65 (0.070826ms)
✔ Published worked example: coast-fire / Meet the modeled threshold now without new investments (0.047351ms)
✔ Published worked example: coast-fire / Recognize a plan that reaches the threshold only at retirement (0.038667ms)
✔ Published worked example: coast-fire / Show an unreached milestone rather than inventing a Coast age (0.035243ms)
✔ Published worked example: noi / Turn monthly rent and operating costs into annual NOI (0.051488ms)
✔ Published worked example: noi / Reconcile the same property with annual entries (0.030916ms)
✔ Published worked example: noi / Show a genuine operating deficit (0.030596ms)
✔ Published worked example: fire / Reach a $1 million full FIRE target with monthly investing (0.051497ms)
✔ Published worked example: fire / Reach a target with no real investment growth (0.037447ms)
✔ Published worked example: fire / Recognize an already-met sizing target (0.03323ms)
✔ Published worked example: mirr / Reinvest annual project receipts at 10% (0.082303ms)
✔ Published worked example: mirr / Preserve a zero month and annualize the periodic return (0.043225ms)
✔ Published worked example: mirr / Keep a negative MIRR rather than hiding the loss (0.03345ms)
✔ Published worked example: lean-fire / Build a $31,200 Lean FIRE budget before sizing the target (0.078278ms)
✔ Published worked example: lean-fire / Reach a $300,000 target at zero real growth (0.057125ms)
✔ Published worked example: fat-fire / Turn a core-plus-lifestyle budget into a $3 million target (0.070226ms)
✔ Published worked example: fat-fire / Include a tax allowance before applying a spending buffer (0.073029ms)
✔ Published worked example: debt-snowball / Pay extra toward Card B while maintaining both minimums (0.131908ms)
✔ Published worked example: debt-snowball / Check a zero-interest plan without adding a growth assumption (0.190316ms)
✔ Published worked example: debt-avalanche / Target Card A’s 22% APR before Card B’s 18% APR (0.242624ms)
✔ Published worked example: debt-avalanche / Check a zero-interest plan without adding a growth assumption (0.08646ms)
✔ Published worked example: hsa / Self-only contribution room after employer deposits (0.057727ms)
✔ Published worked example: hsa / One-year HSA growth with medical spending (0.085117ms)
✔ Published worked example: self-employment-tax / Regular self-employment tax on $80,000 profit (0.10678ms)
✔ Published worked example: barista-fire / Why an income stop date changes the target (0.07974ms)
✔ Published worked example: barista-fire / When earnings cover the entire bridge budget (0.059218ms)
✔ Published worked example: brrrr / Reconcile cash invested with refinance proceeds (0.065508ms)
✔ Published worked example: brrrr / Cash returned above the original investment (0.045058ms)
✔ Published worked example: cash-on-cash-return / A $6,000 cash distribution on $60,000 invested (0.051908ms)
✔ Published worked example: cash-on-cash-return / Separate the purchase cash, debt and replacement reserve (0.159058ms)
✔ Published worked example: mortgage-vs-invest / A fair zero-return comparison reinvests freed payments (0.163716ms)
✔ Published worked example: mortgage-vs-invest / Equal monthly growth produces equal positions (0.268642ms)
✔ Published worked example: house-hacking / A duplex budget with one tenant unit (0.088613ms)
✔ Published worked example: house-hacking / The same budget with different room rents (0.10019ms)
✔ Published worked example: covered-call / An upside rally with capped expiry profit (0.086931ms)
✔ Published worked example: covered-call / Fees and two contracts during a stock decline (0.055754ms)
✔ Published worked example: drip / Quarterly reinvestment versus keeping dividends as cash (0.050986ms)
✔ Published worked example: drip / Zero dividends isolate equal external contributions (0.03338ms)
✔ Published worked example: roth-conversion-ladder / A zero-growth ten-year bridge separates spending from conversion tax (0.131858ms)
✔ Published worked example: roth-conversion-ladder / Funding only the initial bridge does not fund later conversion taxes (0.127481ms)
✔ Published worked example: cap-rate / An $18,000 NOI property at a $300,000 price (0.079569ms)
✔ Published worked example: cap-rate / Vacancy and costs separate gross rent from cap rate (0.104457ms)
✔ Published worked example: credit-card-minimum-payment / A percentage plus interest gives a $200 initial minimum (0.239669ms)
✔ Published worked example: credit-card-minimum-payment / A small balance caps the final payment (0.095543ms)
✔ Published worked example: credit-card-minimum-payment / Recalculated minimum + $50 — full payoff comparison (0.143715ms)
✔ Published worked example: credit-card-minimum-payment / Recalculated minimum + $100 — full payoff comparison (0.135212ms)
✔ Published worked example: seller-financing / A zero-interest note with an early maturity (0.079369ms)
✔ Published worked example: seller-financing / An interest-only owner-financed note (0.070246ms)
✔ Published worked example: fix-and-flip / An all-cash flip with itemized selling costs (0.131557ms)
✔ Published worked example: fix-and-flip / A lower resale price turns the same project into a loss (0.078738ms)
✔ Published worked example: stock-profit / A $1,000 price gain becomes $990 after fees (0.095634ms)
✔ Published worked example: stock-profit / Cash dividends do not erase a price loss (0.07341ms)
✔ Published worked example: stock-average / Unequal purchases with total buy fees (0.135373ms)
✔ Published worked example: stock-average / A lower average does not remove the original dollar loss (0.068223ms)
✔ Published worked example: stock-average / Include one new order fee in an average-down target (0.059048ms)
✔ Published worked example: stock-average / Whole-share mode rounds the target quantity upward (0.047421ms)
✔ Published worked example: stock-average / An already met target does not create a new order (0.04656ms)
✔ Published worked example: retirement-withdrawal / A one-year portfolio spent exactly (0.141061ms)
✔ Published worked example: retirement-withdrawal / A shortfall starts after six complete months (0.079128ms)
✔ Published worked example: retirement-withdrawal / Gross up withdrawals for a flat tax assumption (0.108212ms)
✔ Published worked example: retirement-withdrawal / A 10% initial rate on 12,000 sets a 100 monthly withdrawal (0.065899ms)
✔ Published worked example: retirement-withdrawal / A zero-return one-year nest egg funds twelve payments (0.067852ms)
✔ Published worked example: retirement-withdrawal / Flat withdrawal tax changes the gross nest egg need (0.056816ms)
✔ Published worked example: balance-transfer / A 0% transfer is not automatically cheaper (0.087571ms)
✔ Published worked example: balance-transfer / Include a financed fee in the promotional payment (0.080982ms)
✔ Published worked example: balance-transfer / Compare two zero-interest offers with different fees (0.130325ms)
✔ Published worked example: balance-transfer / 12-month promotion, financed fee (0.052208ms)
✔ Published worked example: balance-transfer / Two offers: 3% / 18 months vs 5% / 24 months (0.044927ms)
✔ Published worked example: dscr / Annual income exactly meets a 1.25 target (0.039729ms)
✔ Published worked example: dscr / Zero-interest amortization still repays principal (0.042163ms)
✔ Published worked example: dscr / Interest-only coverage is a separate payment scenario (0.029524ms)
✔ Published worked example: fsa / A tax saving can be reduced by unused funds (0.059059ms)
✔ Published worked example: fsa / A lower employer carryover cap applies (0.03981ms)
✔ Published worked example: fsa / Additional grace-period expenses are counted once (0.039439ms)
✔ Published worked example: closing-cost / Reconcile buyer cash without double-counting deposits (0.044848ms)
✔ Published worked example: closing-cost / Points use loan principal rather than purchase price (0.035694ms)
✔ Published worked example: closing-cost / Seller net cash is not taxable gain (0.035062ms)
✔ Published worked example: credit-utilization / Two equal-limit cards produce 20% overall utilization (0.048993ms)
✔ Published worked example: credit-utilization / A low overall ratio can hide one highly used card (0.030736ms)
✔ Published worked example: credit-utilization / An over-limit balance needs more than the over-limit amount paid (0.029634ms)
✔ Published worked example: dca / Equal dollars buy more shares at lower prices (0.040831ms)
✔ Published worked example: dca / A fixed fee reduces shares bought from each budget (0.063835ms)
✔ Published worked example: dca / A rising price path can favor the lump-sum comparison (0.035774ms)
✔ Published worked example: rule-of-72 / An 8% return gives a nine-year rule estimate (0.034571ms)
✔ Published worked example: rule-of-72 / A 100% annual return doubles exactly in one year (0.022614ms)
✔ Published worked example: rule-of-72 / Doubling in ten years requires about 7.1773% (0.028784ms)
✔ Published worked example: vacancy-rate / Two vacant units out of ten mean 20% snapshot vacancy (0.03386ms)
✔ Published worked example: vacancy-rate / Unit-day vacancy and bad debt produce separate losses (0.032849ms)
✔ Published worked example: vacancy-rate / A completely vacant single unit has zero occupied rent (0.02702ms)
✔ Published worked example: home-maintenance-cost / A 1% allowance on a 400,000 home is 4,000 per year (0.032709ms)
✔ Published worked example: home-maintenance-cost / A two-year roof reserve plus routine maintenance (0.037296ms)
✔ Published worked example: home-maintenance-cost / Work due now is an immediate cash need (0.037195ms)
✔ Published worked example: 1031-exchange / Cash received remains boot despite taking on more debt (0.033951ms)
✔ Published worked example: 1031-exchange / New cash offsets liability relief in the simplified worksheet (0.025147ms)
✔ Published worked example: 1031-exchange / Qualifying exchange expenses reduce boot once (0.02705ms)
✔ Published worked example: capital-gains-tax / A long-term gain can straddle the 0% and 15% bands (0.048903ms)
✔ Published worked example: capital-gains-tax / Short-term gains use the ordinary-income tax difference (0.038348ms)
✔ Published worked example: capital-gains-tax / NIIT applies only to the modeled excess subject to the lesser-of test (0.061432ms)
✔ Published worked example: cd-ladder / Five equal rungs with a constant APY (0.084547ms)
✔ Published worked example: cd-ladder / One CD maturing at the horizon (0.054241ms)
✔ Published worked example: cd-ladder / Withdraw interest at each annual maturity (0.044787ms)
✔ Published worked example: npv / Three annual receipts after an initial investment (0.054341ms)
✔ Published worked example: npv / Monthly flows with an effective annual rate (0.041712ms)
✔ Published worked example: npv / Actual dates across a leap year (0.067942ms)
✔ Published worked example: lease-vs-buy-car / Compare cash purchase with a simple two-year lease (0.058127ms)
✔ Published worked example: lease-vs-buy-car / Reconcile a remaining purchase loan (0.138578ms)
✔ Published worked example: lease-vs-buy-car / Include excess mileage once over the full term (0.056865ms)
✔ Published worked example: mortgage-comparison / Different terms with no interest or fees (0.095633ms)
✔ Published worked example: mortgage-comparison / Upfront fees and financed fees at zero interest (0.069735ms)
✔ Published worked example: mortgage-comparison / Extra principal reduces balance without becoming an expense (0.047321ms)
✔ Published worked example: inventory-turnover / Annual turnover from opening and closing stock (0.048142ms)
✔ Published worked example: inventory-turnover / Four turns in a quarter are not four turns in a year (0.037026ms)
✔ Published worked example: inventory-turnover / Average stock implied by a chosen target (0.031628ms)
✔ Published worked example: inventory-turnover / Zero COGS does not produce a finite holding time (0.103235ms)
✔ Published worked example: sba-loan / FY2027 standard fee and usable proceeds (0.11951ms)
✔ Published worked example: sba-loan / Use a lender-confirmed waived fee without inferring relief (0.088903ms)
✔ Published worked example: sba-loan / A 504 bank maturity creates an additional principal payment (0.234571ms)
✔ Published worked example: sba-loan / CDC-financed fees and a recurring fee are counted once (0.277996ms)
✔ Published worked example: wacc / Debt and equity produce a 7.8% WACC (0.096835ms)
✔ Published worked example: wacc / Preferred stock has a separate financing weight (0.08003ms)
✔ Published worked example: capm / Market return of 9% gives a 5-point premium (0.078358ms)
✔ Published worked example: capm / Enter a known 5% premium directly (0.071597ms)
✔ Published worked example: capm / Negative beta can imply a return below the risk-free rate (0.065929ms)
✔ Published worked example: bond-duration / A ten-year semiannual 5% coupon bond (0.089074ms)
✔ Published worked example: bond-duration / Zero-coupon Macaulay duration equals remaining maturity (0.103726ms)
✔ Published worked example: cd-early-withdrawal-penalty / 90 days of contract interest on a 365-day basis (0.068373ms)
✔ Published worked example: cd-early-withdrawal-penalty / Three months of interest differs from 90 actual days (0.054852ms)
✔ Published worked example: cd-early-withdrawal-penalty / A known bank penalty can be entered directly (0.057026ms)
✔ Published worked example: cd-early-withdrawal-penalty / A penalty can reduce the returned principal (0.051677ms)
✔ Published worked example: burn-rate / A cash reserve shortens usable runway (0.056745ms)
✔ Published worked example: burn-rate / Financing cannot conceal operating cash consumption (0.108422ms)
✔ Published worked example: mortgage-buydown / A 2-1 buydown starts a $300,000 loan at $1,610.46 a month (0.105819ms)
✔ Published worked example: mortgage-buydown / A 3-2-1 buydown spreads the temporary reductions over three years (0.081713ms)
✔ Published worked example: mortgage-buydown / A 1-0 buydown provides one year of reduced borrower payments (0.088823ms)
✔ Published worked example: mortgage-buydown / A 1-1 buydown keeps the same reduction for two years (0.11962ms)
✔ Published worked example: cash-secured-put / Above the $50 strike: keep $496 net premium (0.054311ms)
✔ Published worked example: cash-secured-put / At $47.52 per share: the position breaks even after fees (0.0331ms)
✔ Published worked example: cash-secured-put / At $45 per share: premium offsets part of a $1,000 obligation (0.031568ms)
✔ Published worked example: cash-secured-put / At a zero stock price: the modeled maximum loss is $9,504 (0.028052ms)
✔ Published worked example: profitability-index / A $12,000 present value against a $10,000 outlay gives PI of 1.20 (0.045107ms)
✔ Published worked example: profitability-index / Three $4,000 receipts fall slightly short at a 10% discount rate (0.04704ms)
✔ Published worked example: return-on-equity / Earn $200,000 on $1.25 million of average equity (0.033109ms)
✔ Published worked example: return-on-equity / Estimate average equity from $1 million and $1.5 million balances (0.098858ms)
✔ Published worked example: return-on-equity / Reconcile 16% ROE through margin, turnover and leverage (0.037536ms)
✔ Published worked example: 72t / An age-50 RMD-method illustration uses a 36.2-year divisor (0.066951ms)
✔ Published worked example: 72t / A 4% fixed-amortization illustration gives a different annual amount (0.056224ms)
✔ Published worked example: 72t / Fixed annuitization uses mortality weights rather than a single term (0.054852ms)
✔ Published worked example: credit-card-rewards / Separate $630 of cash back from the fee and one-time bonus (0.052349ms)
✔ Published worked example: credit-card-rewards / Value 60,000 annual points at an entered one cent each (0.092038ms)
✔ Published worked example: credit-card-rewards / Compare a 2% card with a $95 fee against a fee-free 1% card (0.060971ms)
✔ Published worked example: accounts-receivable-turnover / Convert 12 annual receivables turns into about 30.42 collection days (0.055343ms)
✔ Published worked example: accounts-receivable-turnover / Average $20,000 and $30,000 receivables balances before calculating (0.047622ms)
✔ Published worked example: days-payable-outstanding / Ten payables turns imply 36.5 payment days in a 365-day year (0.037867ms)
✔ Published worked example: days-payable-outstanding / Use beginning and ending payables to estimate the same average (0.029364ms)
✔ Published worked example: days-payable-outstanding / A $400,000 COGS proxy changes the estimate to 45.625 days (0.027231ms)
✔ Published worked example: cash-conversion-cycle / A 75-day operating cycle becomes a 15-day cash conversion cycle (0.039929ms)
✔ Published worked example: cash-conversion-cycle / Derive each component before combining financial-statement inputs (0.032609ms)
✔ Published worked example: cash-conversion-cycle / Changing only the payables denominator changes the reported cycle (0.027651ms)
✔ Published worked example: roic / Compare 12% ROIC with an entered 8% WACC (0.03311ms)
✔ Published worked example: roic / Convert $200,000 EBIT to $150,000 NOPAT at a 25% tax assumption (0.030015ms)
✔ Published worked example: roic / Average $1 million and $1.5 million of invested capital (0.027101ms)
✔ Published worked example: interest-coverage-ratio / $100,000 EBIT covers $25,000 annual interest four times (0.032188ms)
✔ Published worked example: interest-coverage-ratio / Rebuild $100,000 EBIT from net income, tax and interest (0.03329ms)
✔ Published worked example: interest-coverage-ratio / An operating loss produces negative interest coverage (0.02705ms)
✔ Published worked example: stock-split / A 3-for-2 split turns 120 shares into 180 theoretical shares (0.04028ms)
✔ Published worked example: stock-split / A 3-for-2 split followed by a 1-for-5 reverse split leaves 36 shares (0.081682ms)
✔ Published worked example: stock-split / A 1-for-10 reverse split can leave a fractional entitlement (0.03949ms)
✔ Published worked example: customer-acquisition-cost / Reconcile $25,000 of acquisition costs for 100 new customers (0.036674ms)
✔ Published worked example: customer-acquisition-cost / An already reconciled $6,000 total for 40 new customers gives $150 CAC (0.029334ms)
✔ Published worked example: customer-acquisition-cost / Advertising-only cost is a narrower $120 per customer measure (0.026821ms)
✔ Published worked example: dividend-discount-model / Grow the latest $2 dividend before applying Gordon growth (0.032999ms)
✔ Published worked example: dividend-discount-model / Discount two early-growth dividends and a later stable-growth value (0.032769ms)
✔ Published worked example: earnings-per-share / Allocate $900,000 of common earnings over 300,000 average shares (0.034451ms)
✔ Published worked example: earnings-per-share / Weight a share issuance across a 365-day reporting period (0.037546ms)
✔ Published worked example: sharpe-ratio / An 8-percentage-point annual excess return over 16% volatility (0.036544ms)
✔ Published worked example: sharpe-ratio / Calculate sample volatility from four monthly returns (0.039069ms)
✔ Published worked example: black-scholes / Price a one-year European call with $100 spot and strike (2.199576ms)
✔ Published worked example: basis-point / Convert 25 bps to 0.25% and 0.0025 (0.302173ms)
✔ Published worked example: basis-point / A 1.25% rate quantity equals 125 bps (0.138277ms)
✔ Published worked example: basis-point / A 0.0025 decimal fraction equals 25 bps (0.123966ms)
✔ Published worked example: basis-point / A move from 5% to 5.25% is 25 bps, not a 25% rise (0.139029ms)
✔ Published worked example: basis-point / A fall from 5% to 4.5% is negative 50 bps (0.139889ms)
✔ Published worked example: basis-point / Apply 25 bps to a fixed $200,000 base (0.102805ms)
✔ Published worked example: prorated-rent / Fifteen January days at $2,000 monthly rent (0.107782ms)
✔ Published worked example: prorated-rent / The same fifteen days with a 30-day denominator (0.056314ms)
✔ Published worked example: prorated-rent / Split four billable days across January and February (0.044567ms)
✔ Published worked example: prorated-rent / Count February 29 in a leap-year partial month (0.042253ms)
✔ Published worked example: prorated-rent / Use a fixed 365-day annual denominator (0.036134ms)
✔ Published worked example: prorated-rent / Use 366 annual days for the leap-year illustration (0.048693ms)
✔ Published worked example: prorated-rent / Use a confirmed count of fifteen days in a 31-day month (0.092358ms)
✔ Published worked example: prorated-rent / Zero billable days produces a zero partial rent charge (0.028753ms)
✔ Published worked example: operating-cash-flow / Reconcile $120,000 net income to $130,000 operating cash flow (0.040982ms)
✔ Published worked example: operating-cash-flow / Replace the component changes with one $20,000 operating NWC increase (0.031778ms)
✔ Published worked example: operating-cash-flow / Cross-check $600,000 receipts against $470,000 operating payments (0.034652ms)
✔ Published worked example: operating-cash-flow / A $30,000 receivables decrease releases cash in the bridge (0.030946ms)
✔ Published worked example: operating-cash-flow / A net loss can coexist with a further operating cash outflow (0.026359ms)
✔ Published worked example: business-line-of-credit / 30 days on $25,000 with a 365-day basis (0.033911ms)
✔ Published worked example: business-line-of-credit / 30 days on $25,000 with a 360-day basis (0.02715ms)
✔ Published worked example: business-line-of-credit / Two dated principal changes through December (0.085117ms)
✔ Published worked example: business-line-of-credit / Default fixed-payment credit paydown (0.083876ms)
✔ Published worked example: business-line-of-credit / Horizon ends before payoff (0.044096ms)
✔ Published worked example: triple-net-lease / Annual per-square-foot quotes, one year (0.049263ms)
✔ Published worked example: triple-net-lease / Area-share expenses reconcile with the same NNN quote (0.041762ms)
✔ Published worked example: triple-net-lease / Two abated months leave NNN and other charges payable (0.03965ms)
✔ Published worked example: triple-net-lease / Separate annual base and NNN escalation (0.041342ms)
✔ Published worked example: arm-mortgage / Entered index reaches 7% then 7.5% (0.175403ms)
✔ Published worked example: arm-mortgage / Upward-cap stress reaches 7%, 9%, then 10% (0.150856ms)
✔ Published worked example: arm-mortgage / Falling index descends through symmetric caps to the floor (0.157416ms)
✔ Published worked example: arm-mortgage / Six-month resets follow successive entered indices (0.143064ms)
✔ Published worked example: portfolio-rebalancing / Full 60/40 rebalance of a 70/30 holding (0.072268ms)
✔ Published worked example: portfolio-rebalancing / A $10,000 contribution leaves target deviations (0.050025ms)
✔ Published worked example: portfolio-rebalancing / A $20,000 contribution reaches cent-rounded targets (0.046339ms)
✔ Published worked example: portfolio-rebalancing / A withdrawal and fees reduce the allocatable portfolio (0.043966ms)
✔ Published worked example: sortino-ratio / All four observations stay in the denominator (0.0466ms)
✔ Published worked example: sortino-ratio / Known statistics reproduce the series result (0.030425ms)
✔ Published worked example: sortino-ratio / Changing only the target changes the downside set (0.07332ms)
✔ Published worked example: sortino-ratio / Negative mean return keeps a negative ratio (0.043084ms)
✔ Published worked example: sortino-ratio / Every return meets the target (0.035123ms)
✔ Published worked example: gross-rent-multiplier / Monthly rent becomes annual rent before division (0.035804ms)
✔ Published worked example: gross-rent-multiplier / Annual and monthly inputs reconcile (0.027401ms)
✔ Published worked example: gross-rent-multiplier / Reverse the formula for a selected price (0.029905ms)
✔ Published worked example: gross-rent-multiplier / Reverse the formula for required rent (0.029474ms)
✔ Published worked example: debt-to-equity-ratio / Total liabilities divided by book equity (0.085528ms)
✔ Published worked example: debt-to-equity-ratio / A narrower debt definition gives a different ratio (0.068513ms)
✔ Published worked example: debt-to-equity-ratio / Repayment and new equity affect different balances (0.036194ms)
✔ Published worked example: debt-to-equity-ratio / New equity can restore a positive denominator (0.030475ms)
✔ Published worked example: sustainable-growth-rate / A 40% payout leaves 60% of earnings (0.040561ms)
✔ Published worked example: sustainable-growth-rate / Annual accounting inputs reproduce the same 9% (0.03293ms)
✔ Published worked example: sustainable-growth-rate / Retain all earnings at unchanged ROE (0.027491ms)
✔ Published worked example: sustainable-growth-rate / Distribute all earnings in the equation (0.024687ms)
✔ Published worked example: sustainable-growth-rate / Retention needed for a selected 12% target (0.032309ms)
✔ Published worked example: sustainable-growth-rate / The maximum feasible target at this ROE (0.025979ms)
✔ Published worked example: cash-advance-fee / Pay fees separately and repay after 30 days (0.044306ms)
✔ Published worked example: cash-advance-fee / Finance fees on the same advance (0.122654ms)
✔ Published worked example: cash-advance-fee / Compare daily compounding with simple interest (0.056515ms)
✔ Published worked example: cash-advance-fee / Zero days isolates the upfront fees (0.037376ms)
✔ Published worked example: cobra-cost / Combine employee and employer contributions (0.092358ms)
✔ Published worked example: cobra-cost / Use an already-known full plan premium (0.053821ms)
✔ Published worked example: cobra-cost / Model an entered monthly employer subsidy (0.048983ms)
✔ Published worked example: cobra-cost / Model a plan with no administrative charge (0.030886ms)
✔ Published worked example: ebitda / Reconcile net income to a 28% margin (0.038898ms)
✔ Published worked example: ebitda / Include nonoperating income in the operating bridge (0.030846ms)
✔ Published worked example: ebitda / Preserve a loss and a tax benefit (0.028472ms)
✔ Published worked example: invoice-factoring / Prorate a 45-day fee interval (0.033541ms)
✔ Published worked example: invoice-factoring / Charge every started period (0.028183ms)
✔ Published worked example: invoice-factoring / Fees exceed the reserve (0.027531ms)
✔ Published worked example: average-daily-balance / Weight a purchase and payment by posting date (0.069304ms)
✔ Published worked example: average-daily-balance / Restore the equivalent consecutive segments (0.039699ms)
✔ Published worked example: average-daily-balance / Combine transactions on the same posting day (0.045238ms)
✔ Published worked example: construction-loan / Two draws across a 30-day construction period (0.060381ms)
✔ Published worked example: construction-loan / Choose an actual/360 rate convention (0.054812ms)
✔ Published worked example: construction-loan / Delay the second draw to the final day (0.050486ms)
✔ Published worked example: bond-ladder / Let three coupon bonds mature without renewal (0.138037ms)
✔ Published worked example: bond-ladder / Preserve a premium-bond redemption loss (0.075103ms)
✔ Published worked example: bond-ladder / Roll coupon principal at par and keep coupons in cash (0.075653ms)
✔ Published worked example: bond-ladder / Separate bill principal from its discount income (0.067551ms)
✔ Published worked example: bond-ladder / Roll the same bill face rather than all maturity cash (0.145037ms)
✔ Published worked example: irmaa / Use the exact 2027 first threshold (0.145308ms)
✔ Published worked example: irmaa / Move one dollar above the 2027 threshold (0.063425ms)
✔ Published worked example: irmaa / Count both covered people on a 2026 joint return (0.047341ms)
✔ Published worked example: irmaa / Build Medicare MAGI from known AGI and exempt interest (0.04697ms)
✔ Published worked example: irmaa / Check the exact 2027 separately-filing top boundary (0.039569ms)
✔ Published worked example: irmaa / Include only Part D when Part B is not selected (0.081962ms)
✔ Published worked example: rsu-tax / Separate wage value from retained shares equivalent (0.065188ms)
✔ Published worked example: rsu-tax / Split an award across the $1 million supplemental threshold (0.039158ms)
✔ Published worked example: rsu-tax / Enter actual federal withholding instead of assuming a payroll method (0.034942ms)
✔ Published worked example: rsu-tax / Sell an already-taxed known lot without double counting wage income (0.048202ms)
✔ Published worked example: rsu-tax / Preserve a later stock loss without promising a tax refund (0.038608ms)
✔ Published worked example: rsu-tax / Use the entered long-term rate after the acquisition anniversary (0.039429ms)
✔ Published worked example: espp-tax / Keep the lookback purchase price distinct from the grant-date price (0.06003ms)
✔ Published worked example: espp-tax / Derive the same prices from a 15% lower-FMV lookback (0.085858ms)
✔ Published worked example: espp-tax / Retain compensation and a capital loss in an early declining sale (0.055784ms)
✔ Published worked example: espp-tax / Distinguish a disqualifying sale from short-term capital gain (0.047451ms)
✔ Published worked example: espp-tax / Preserve a qualifying-date loss with zero compensation (0.04675ms)
✔ Published worked example: espp-tax / Reproduce IRS Example 10 arithmetic with illustrative 2026 dates (0.04667ms)
✔ Published worked example: espp-tax / Reproduce IRS Example 11 early-sale arithmetic with 2026 dates (0.048102ms)
✔ Published worked example: return-on-assets / Calculate 12% period ROA from two balance dates (0.056314ms)
✔ Published worked example: return-on-assets / Use a documented average rather than two endpoints (0.04003ms)
✔ Published worked example: return-on-assets / Preserve a loss as negative ROA (0.034221ms)
✔ Published worked example: return-on-assets / Estimate income required for a 15% period target (0.031237ms)
✔ Published worked example: return-on-assets / Keep direct ROA when revenue is zero (0.028984ms)
✔ Published worked example: assumable-mortgage / Compare the same 150,000 cash contribution (0.057056ms)
✔ Published worked example: assumable-mortgage / Borrow the remaining 100,000 gap (0.051107ms)
✔ Published worked example: assumable-mortgage / Ignore gap-loan charges when the gap is fully cash-funded (0.043946ms)
✔ Published worked example: assumable-mortgage / Track payoff at a horizon beyond the old remaining term (0.034121ms)
✔ Published worked example: assumable-mortgage / Retain a negative assumption advantage when new borrowing is cheaper (0.044486ms)
✔ Published worked example: assumable-mortgage / Show remaining debt before either loan is fully repaid (0.033911ms)
✔ Published worked example: merchant-cash-advance / Reconcile gross advance, withheld fee and total cash cost (0.34697ms)
✔ Published worked example: merchant-cash-advance / Annualize the explicit weekday remittance dates (0.308892ms)
✔ Published worked example: merchant-cash-advance / Match a 10% holdback to 5,000 eligible sales per interval (0.308292ms)
✔ Published worked example: merchant-cash-advance / Reduce the final remittance to the remaining contract amount (0.051216ms)
✔ Published worked example: merchant-cash-advance / Extend the scenario when eligible sales are lower (0.599798ms)
✔ Published worked example: merchant-cash-advance / Keep zero financing cost at a 1.00 factor with no fee (0.267581ms)
✔ Published worked example: backdoor-roth-ira / Allocate basis across existing IRA balances (0.09302ms)
✔ Published worked example: backdoor-roth-ira / Convert with no other included year-end IRA value (0.073811ms)
✔ Published worked example: backdoor-roth-ira / Keep growth above nondeductible basis taxable (0.14009ms)
✔ Published worked example: backdoor-roth-ira / Exclude an early-2027 contribution from the 2026 allocation (0.060361ms)
✔ Published worked example: backdoor-roth-ira / Share basis once across conversion and other included distributions (0.041823ms)
✔ Published worked example: backdoor-roth-ira / Include established basis carried from earlier years (0.032528ms)
✔ Published worked example: backdoor-roth-ira / Preserve basis when only part of a basis-only pool is converted (0.031367ms)
✔ Contextual related tools are real, distinct and not self-links (1.74896ms)
✔ Every functional calculator has a unique guide, reproducible examples and specific questions (3.553314ms)
✔ Production SEO follows the confirmed www extensionless destination while old routes stay intact (18.436166ms)
✔ Markdown tables preserve complete reports and escape literal cell boundaries, formatting and HTML (1.294841ms)
✔ HTML citations link the descriptive calculator title and keep publisher and access date outside the anchor (0.167722ms)
✔ Embed resources lists exactly supported widgets and owns one canonical sitemap entry (1.811385ms)
✔ Embed topic groups cover every supported calculator exactly once (0.152158ms)
✔ Seven specialist modes share the exact calculations with complete private fragment and capability contracts (3.961776ms)
✔ Roth summary retains dates, taxes, funding status and actual shortfall categories (0.545287ms)
✔ Housing summary omits tenant nicknames unless complete inputs are explicitly selected (0.776314ms)
✔ Rental exports preserve every IRR root and an explicit absence status rather than manufacturing a single return (1.374279ms)
✔ Enhanced sharing covers all 180 calculators while Embed and Pinterest remain capability gated (1.670483ms)
✔ Citations use canonical page URLs with no calculation or tracking payload (0.269124ms)
✔ Direct sharing entries respect embed availability and preserve calculation fragments (0.962853ms)
✔ Citations safely format HTML and BibTeX without invented publication metadata (0.325818ms)
✔ Social URLs retain a result fragment inside the encoded share destination and no amounts in default text (0.163955ms)
✔ Table exports preserve all rows, annual schedules and independently selectable extra reports (0.811075ms)
✔ CSV and spreadsheet paste escape formula text, quotes, line breaks and leading control characters (0.115113ms)
✔ Every approved embed mode uses the exact existing main-site client calculation, not a substitute formula (58.555729ms)
✔ Every mode round-trips default inputs and recomputes the same results without sending inputs in a query (70.109577ms)
✔ Share links preserve blank any-two fields, zeroes and punctuation while rejecting unsupported modes and versions (0.635272ms)
✔ Copied summary matches displayed marriage savings, preserves currency and date and excludes input fields by default (0.408743ms)
✔ Summary captions preserve tax year and conversion direction without adding amounts (0.142022ms)
✔ Legacy VAT mode URLs map to the unified form without injecting default inputs (0.236695ms)
✔ The four sitemaps partition every maintained URL exactly once without changing dates (4.511621ms)
✔ Calculator pages, directory hubs, guides and terms have the intended ownership (2.471884ms)
✔ The stable index points to the four child XML files, not the content pages (21.826386ms)
✔ Child XML preserves canonical URLs and leaves unknown update dates absent (4.056889ms)
✔ Missing origin and disabled indexing expose no URLs in the index or children (3.825352ms)
✔ Alternate origins and bare production host use the existing URL normalization (3.858622ms)
✔ Independent specialist reference: business-line-of-credit / 30 days on $25,000 with a 365-day basis (0.646919ms)
✔ Independent specialist reference: business-line-of-credit / 30 days on $25,000 with a 360-day basis (0.373049ms)
✔ Independent specialist reference: business-line-of-credit / Zero interest with a separately paid fee (0.250195ms)
✔ Independent specialist reference: business-line-of-credit / Two dated principal changes through December (0.483525ms)
✔ Independent specialist reference: business-line-of-credit / Start-day draw and last-included-day principal repayment (0.391096ms)
✔ Independent specialist reference: business-line-of-credit / Leap day is included with a constant 365-day denominator (0.388723ms)
✔ Independent specialist reference: business-line-of-credit / No activity leaves the opening principal unchanged (0.217005ms)
✔ Independent specialist reference: business-line-of-credit / Three zero-rate payments (0.235893ms)
✔ Independent specialist reference: business-line-of-credit / Fixed payment with a monthly fee (0.181442ms)
✔ Independent specialist reference: business-line-of-credit / Horizon ends before payoff (0.17989ms)
✔ Independent specialist reference: business-line-of-credit / Default fixed-payment credit paydown (0.178488ms)
✔ Independent specialist reference: triple-net-lease / Annual per-square-foot quotes, one year (0.246209ms)
✔ Independent specialist reference: triple-net-lease / Area-share expenses reconcile with the same NNN quote (0.215773ms)
✔ Independent specialist reference: triple-net-lease / An explicitly all-in gross quote matches the initial total (0.195764ms)
✔ Independent specialist reference: triple-net-lease / Monthly quotes normalize to the same annual cost (0.466239ms)
✔ Independent specialist reference: triple-net-lease / Two abated months leave NNN and other charges payable (0.32034ms)
✔ Independent specialist reference: triple-net-lease / Separate annual base and NNN escalation (0.278407ms)
✔ Independent specialist reference: triple-net-lease / A full year of base-rent abatement still has NNN charges (0.204286ms)
✔ Independent specialist reference: triple-net-lease / Default five-year quoted lease (0.308282ms)
✔ Independent specialist reference: triple-net-lease / Default five-year area-share lease (0.430465ms)
✔ Independent specialist reference: arm-mortgage / Entered index reaches 7% then 7.5% (0.631446ms)
✔ Independent specialist reference: arm-mortgage / Upward-cap stress reaches 7%, 9%, then 10% (0.508552ms)
✔ Independent specialist reference: arm-mortgage / Falling index descends through symmetric caps to the floor (0.551427ms)
✔ Independent specialist reference: arm-mortgage / Six-month resets follow successive entered indices (0.534912ms)
✔ Independent specialist reference: arm-mortgage / Zero-rate, zero-cap amortization (0.726379ms)
✔ Independent specialist reference: arm-mortgage / A zero lifetime increase blocks a high index (2.706756ms)
✔ Independent specialist reference: portfolio-rebalancing / Full 60/40 rebalance of a 70/30 holding (0.612348ms)
✔ Independent specialist reference: portfolio-rebalancing / A $10,000 contribution leaves target deviations (0.411227ms)
✔ Independent specialist reference: portfolio-rebalancing / A $20,000 contribution reaches cent-rounded targets (0.297916ms)
✔ Independent specialist reference: portfolio-rebalancing / A withdrawal and fees reduce the allocatable portfolio (0.217827ms)
✔ Independent specialist reference: portfolio-rebalancing / New cash covers separately entered transaction costs (0.222513ms)
✔ Independent specialist reference: portfolio-rebalancing / A final cent follows the largest fractional target (0.481681ms)
✔ Independent specialist reference: portfolio-rebalancing / A held zero-target asset cannot disappear without a sale (0.279278ms)
✔ Independent specialist reference: portfolio-rebalancing / New cash creates a portfolio from zero current holdings (0.210095ms)
✔ Credit dates, transaction order and principal limits have explicit boundaries (0.975512ms)
✔ Credit ledgers and repayment rows conserve principal and distinguish paid charges (0.312788ms)
✔ NNN units, base-rent abatement and deposit remain separate in monthly and annual totals (0.606239ms)
✔ ARM reset timing, caps and complete amortization match the stated rate convention (2.926405ms)
✔ Rebalancing conserves cents, fees and withdrawals while contributions never sell (0.725757ms)
✔ Portfolio inputs reject ambiguous weights, excessive precision and unfunded contribution fees (0.428342ms)
✔ Published specialist examples restore complete independently checked inputs: business-line-of-credit (1.303944ms)
✔ Published specialist examples restore complete independently checked inputs: triple-net-lease (1.529672ms)
✔ Published specialist examples restore complete independently checked inputs: arm-mortgage (3.402769ms)
✔ Published specialist examples restore complete independently checked inputs: portfolio-rebalancing (0.991196ms)
✔ Static currency retains manual and dated snapshot modes without a live feed (0.468251ms)
✔ Static source has no external API fetches or server API route (15.960106ms)
✔ Independent stock Decimal case 0: stock-profit (0.497725ms)
✔ Independent stock Decimal case 1: stock-profit (0.107601ms)
✔ Independent stock Decimal case 2: stock-profit (0.062664ms)
✔ Independent stock Decimal case 3: stock-profit (0.289364ms)
✔ Independent stock Decimal case 4: stock-profit (0.04657ms)
✔ Independent stock Decimal case 5: stock-profit (0.038448ms)
✔ Independent stock Decimal case 6: stock-profit (0.042243ms)
✔ Independent stock Decimal case 7: stock-profit (0.034922ms)
✔ Independent stock Decimal case 8: stock-profit (0.038117ms)
✔ Independent stock Decimal case 9: stock-profit (0.075614ms)
✔ Independent stock Decimal case 10: stock-profit (0.060972ms)
✔ Independent stock Decimal case 11: stock-profit (0.038918ms)
✔ Independent stock Decimal case 12: stock-profit (0.03337ms)
✔ Independent stock Decimal case 13: stock-profit (0.032588ms)
✔ Independent stock Decimal case 14: stock-profit (0.035353ms)
✔ Independent stock Decimal case 15: stock-profit (0.032018ms)
✔ Independent stock Decimal case 16: stock-profit (0.031687ms)
✔ Independent stock Decimal case 17: stock-profit (0.044867ms)
✔ Independent stock Decimal case 18: stock-profit (0.032879ms)
✔ Independent stock Decimal case 19: stock-profit (0.031607ms)
✔ Independent stock Decimal case 20: stock-profit (0.034953ms)
✔ Independent stock Decimal case 21: stock-profit (0.031778ms)
✔ Independent stock Decimal case 22: stock-profit (0.031387ms)
✔ Independent stock Decimal case 23: stock-profit (0.029935ms)
✔ Independent stock Decimal case 24: stock-profit (0.036555ms)
✔ Independent stock Decimal case 25: stock-profit (0.05971ms)
✔ Independent stock Decimal case 26: stock-profit (0.037576ms)
✔ Independent stock Decimal case 27: stock-profit (0.109765ms)
✔ Independent stock Decimal case 28: stock-profit (0.05332ms)
✔ Independent stock Decimal case 29: stock-profit (0.041022ms)
✔ Independent stock Decimal case 30: stock-profit (0.041723ms)
✔ Independent stock Decimal case 31: stock-profit (0.038187ms)
✔ Independent stock Decimal case 32: stock-profit (0.06659ms)
✔ Independent stock Decimal case 33: stock-profit (0.0465ms)
✔ Independent stock Decimal case 34: stock-profit (0.073681ms)
✔ Independent stock Decimal case 35: stock-profit (0.06033ms)
✔ Independent stock Decimal case 36: stock-profit (0.03988ms)
✔ Independent stock Decimal case 37: stock-profit (0.035453ms)
✔ Independent stock Decimal case 38: stock-profit (0.037136ms)
✔ Independent stock Decimal case 39: stock-profit (0.038338ms)
✔ Independent stock Decimal case 40: stock-profit (0.07308ms)
✔ Independent stock Decimal case 41: stock-profit (0.034291ms)
✔ Independent stock Decimal case 42: stock-profit (0.034712ms)
✔ Independent stock Decimal case 43: stock-profit (0.03363ms)
✔ Independent stock Decimal case 44: stock-profit (0.034702ms)
✔ Independent stock Decimal case 45: stock-profit (0.030746ms)
✔ Independent stock Decimal case 46: stock-profit (0.063134ms)
✔ Independent stock Decimal case 47: stock-profit (0.036955ms)
✔ Independent stock Decimal case 48: stock-profit (0.092399ms)
✔ Independent stock Decimal case 49: stock-profit (0.045509ms)
✔ Independent stock Decimal case 50: stock-profit (0.032248ms)
✔ Independent stock Decimal case 51: stock-profit (0.041833ms)
✔ Independent stock Decimal case 52: stock-profit (0.033771ms)
✔ Independent stock Decimal case 53: stock-profit (0.03324ms)
✔ Independent stock Decimal case 54: stock-average (0.114412ms)
✔ Independent stock Decimal case 55: stock-average (0.041162ms)
✔ Independent stock Decimal case 56: stock-average (0.035654ms)
✔ Independent stock Decimal case 57: stock-average (0.040821ms)
✔ Independent stock Decimal case 58: stock-average (0.037016ms)
✔ Independent stock Decimal case 59: stock-average (0.037396ms)
✔ Independent stock Decimal case 60: stock-average (0.038638ms)
✔ Independent stock Decimal case 61: stock-average (0.037046ms)
✔ Independent stock Decimal case 62: stock-average (0.036705ms)
✔ Independent stock Decimal case 63: stock-average (0.10707ms)
✔ Independent stock Decimal case 64: stock-average (0.054272ms)
✔ Independent stock Decimal case 65: stock-average (0.050986ms)
✔ Independent stock Decimal case 66: stock-average (0.124106ms)
✔ Independent stock Decimal case 67: stock-average (0.092148ms)
✔ Independent stock Decimal case 68: stock-average (0.191657ms)
✔ Stock profit handles fee degeneracy, losses and zero-cost returns explicitly (0.438958ms)
✔ Stock average is weighted, preserves blank drafts and does not turn missing price into a total loss (0.352358ms)
✔ Stock sharing restores purchase rows and image export distinguishes highlights from all inputs (1.431055ms)
✔ HELOC percentage fees and payment methods conserve net closing cash and APR (0.517215ms)
✔ Retirement percentage saving tracks salary growth and fixed-dollar targets remain fixed (0.208803ms)
✔ 401k employee deposits are separate from starting balance and additions limits protect the account (0.270465ms)
✔ 401k matching uses eligible compensation in the full-match lower endpoint (0.102915ms)
✔ Mortgage extra yearly payments can start independently from monthly extras (0.270836ms)
✔ Bond maturity accepts additional months without changing the nominal compound convention (0.142564ms)
✔ IRR holding months, no-flow and additional investment preserve actual dates and NPV (0.207922ms)
✔ Growth monthly and annual ledgers reconcile with the initial/deposit earnings split (0.142894ms)
✔ CD ledgers reproduce compound identities and fractional maturity without phantom full months (0.201822ms)
✔ Annuity accumulation schedules reproduce the visible original source case (0.198948ms)
✔ Annuity payout has a final truncated payment and conserves principal and return (0.114011ms)
✔ House affordability solves dollar expenses and down payment without treating them as percentages (0.368242ms)
✔ Income-tax additional payments and dividend definitions avoid double counting (0.576514ms)
✔ Medicare wages can differ from taxable wages without changing AGI (0.231427ms)
✔ 2026 non-itemizer cash gifts reduce ordinary taxable income at the applicable cap (0.334281ms)
✔ Source-shaped paycheck pays only this job while other wages affect its allocated tax (0.290005ms)
✔ Paycheck self-employment does not subtract employee FICA or reduce SE profit by retirement deposits (0.183364ms)
✔ Commission any-two solves each unknown and distinguishes indeterminate zero cases (0.373469ms)
✔ Whole-sale commission details agree with summary; item rates support currency per item (0.30004ms)
✔ Biweekly mortgage comparison honors the independent annual-extra start month (0.508181ms)
✔ Independent SGR reference: sgr-ratios (0.322253ms)
✔ Independent SGR reference: sgr-financials (0.125779ms)
✔ Independent SGR reference: sgr-no-payout (0.102744ms)
✔ Independent SGR reference: sgr-full-payout (0.064807ms)
✔ Independent SGR reference: sgr-target (0.052078ms)
✔ Independent SGR reference: sgr-target-limit (0.043415ms)
✔ Independent SGR reference: sgr-target-zero (0.039849ms)
✔ Independent SGR reference: sgr-target-decimal (0.040481ms)
✔ Independent SGR reference: sgr-small-target (0.039439ms)
✔ Independent SGR reference: sgr-payout-fraction (0.098107ms)
✔ Independent SGR reference: sgr-financial-other (0.071858ms)
✔ Independent SGR reference: sgr-financial-full-payout (0.044727ms)
✔ Annual accounting bridge uses average equity, current-year retained earnings and matched scope (0.118267ms)
✔ SGR stops rather than assigning healthy growth to losses, nonpositive/crossing equity or excess distributions (0.609594ms)
✔ SGR table isolates payout at fixed ROE and includes the exact selected case (0.328472ms)
✔ SGR lazy client and primary result: ratios (0.347601ms)
✔ SGR lazy client and primary result: financials (0.187811ms)
✔ SGR lazy client and primary result: target (0.135053ms)
✔ SGR public calculator, guide and term examples restore complete independently checked inputs (0.826228ms)
✔ Tax embed labels distinguish selected year, exclusions and before-tax salary (0.24009ms)
✔ Conditional spouse fields keep nonzero, blank and invalid drafts recoverable (0.134502ms)
✔ Selected-year SE caps preserve independent arithmetic and existing client models (0.843334ms)
✔ Independent tax-price identity: sales-add (0.338528ms)
✔ Independent tax-price identity: sales-remove (0.049525ms)
✔ Independent tax-price identity: sales-rate (0.068813ms)
✔ Independent tax-price identity: sales-zero (0.047221ms)
✔ Independent tax-price identity: vat-rate-net (0.049604ms)
✔ Independent tax-price identity: vat-rate-gross (0.035293ms)
✔ Independent tax-price identity: vat-rate-tax (0.035934ms)
✔ Independent tax-price identity: vat-net-gross (0.035724ms)
✔ Independent tax-price identity: vat-net-tax (0.033891ms)
✔ Independent tax-price identity: vat-gross-tax (0.072338ms)
✔ Independent tax-price identity: vat-zero (0.054331ms)
✔ VAT task links clear every unknown field and all six input pairs recover one invoice (0.436564ms)
✔ Tax guide compares tax dollars when rates vary, preserving complete input cases (0.405427ms)
✔ No saved choice preserves Default; invalid stored themes fall back (1.948134ms)
✔ Restore stored theme dark-pro (0.62039ms)
✔ Restore stored theme classic-blue (0.59382ms)
✔ Selecting Classic Blue persists locally and clears Dark Pro class (0.582353ms)
✔ Valid preview query selects a theme; invalid query preserves preference (1.008131ms)
✔ Blocked local storage still allows query preview and button switching (1.204114ms)
✔ Cross-tab updates and cleared preferences stay synchronized (0.512408ms)
✔ An explicit selection replaces preview preference and preserves other URL state (0.974941ms)
✔ US-01: 2025 education credit is applied before the CTC tax limit (0.205458ms)
✔ US-01: 2026 education credit is applied before the CTC tax limit (0.074581ms)
✔ US-01: dependent-care and other entered nonrefundable credits preserve ACTC headroom (0.249955ms)
✔ US-02: ACTC earned income deducts half of regular self-employment tax (0.122234ms)
✔ US-03: 2025 MFS Social Security distinguishes all-year separation (0.113671ms)
✔ US-03: 2026 MFS Social Security distinguishes all-year separation (0.058568ms)
✔ US-03: MFS all-year separation threshold at combined income 24999 (0.077777ms)
✔ US-03: MFS all-year separation threshold at combined income 25000 (0.037816ms)
✔ US-03: MFS all-year separation threshold at combined income 25001 (0.096555ms)
✔ US-03: MFS all-year separation threshold at combined income 34000 (0.084907ms)
✔ US-03: MFS all-year separation threshold at combined income 34001 (0.041202ms)
✔ US-04: 2026 section68 uses exact2/37 and leaves2025 unchanged (0.104347ms)
✔ US-04: single section68 threshold and partial reduction (0.090836ms)
✔ US-04: head_household section68 threshold and partial reduction (0.047611ms)
✔ US-04: married_joint section68 threshold and partial reduction (0.184386ms)
✔ US-04: married_separate section68 threshold and partial reduction (0.127031ms)
✔ US-04: section68 changes neither QBI computation nor AMT income (0.122223ms)
✔ US-05: FHA base320000/price400000/360months (0.07394ms)
✔ US-05: FHA base475000/price500000/360months (0.035614ms)
✔ US-05: FHA base482500/price500000/360months (0.024947ms)
✔ US-05: FHA base800000/price1000000/360months (0.021382ms)
✔ US-05: FHA base950000/price1000000/360months (0.019349ms)
✔ US-05: FHA base960000/price1000000/360months (0.020912ms)
✔ US-05: FHA base320000/price400000/180months (0.019129ms)
✔ US-05: FHA base475000/price500000/180months (0.017966ms)
✔ US-05: FHA base760000/price1000000/180months (0.021972ms)
✔ US-05: FHA base800000/price1000000/180months (0.024146ms)
✔ US-05: FHA base950000/price1000000/180months (0.021412ms)
✔ US-05: FHA base726200/price1000000/360months (0.048663ms)
✔ US-05: FHA base726200.01/price1000000/360months (0.024266ms)
✔ US-05: FHA base90000/price100000/360months (0.01991ms)
✔ US-05: FHA base90000.01/price100000/360months (0.01993ms)
✔ US-05: FHA base95000/price100000/360months (0.01988ms)
✔ US-05: FHA base95000.01/price100000/360months (0.01955ms)
✔ US-05: FHA base320000/price400000/120months (0.018188ms)
✔ US-05: FHA base320000/price400000/181months (0.022013ms)
✔ US-05: FHA base0/price400000/360months (0.027171ms)
✔ US-05/06: FHA 20% down example stops at11years and exposes reconciled premium amounts (1.47479ms)
✔ FHA premium LTV uses the lower purchase price or entered appraised value (2.085034ms)
✔ US-06: HUD published worked example preserves annual averages and staged cents rounding (0.234902ms)
✔ US-06: extra payments leave original MIP basis intact but stop premiums at payoff (2.123673ms)
✔ FHA manual terms and legacy links retain explicit zero/custom premiums (5.243958ms)
✔ Public tax models use repaired rules and serialize the MFS residence choice (0.708582ms)
✔ Lazy client calculations and server calculations agree for repaired tax/FHA cases (5.43276ms)
✔ VAT any two: rate + net (0.177897ms)
✔ VAT any two: rate + gross (0.051988ms)
✔ VAT any two: rate + tax (0.051748ms)
✔ VAT any two: net + gross (0.048332ms)
✔ VAT any two: net + tax (0.131357ms)
✔ VAT any two: gross + tax (0.063114ms)
✔ VAT requires exactly two known values: {} (0.102945ms)
✔ VAT requires exactly two known values: {"net":"100"} (0.046109ms)
✔ VAT requires exactly two known values: {"net":"100","gross":"120","rate":"20"} (0.036906ms)
✔ VAT requires exactly two known values: {"net":"100","gross":"120","rate":"20","tax":"20"} (0.034312ms)
✔ VAT rejects inconsistent amounts: {"net":"100","gross":"80"} (0.101723ms)
✔ VAT rejects inconsistent amounts: {"gross":"10","tax":"20"} (0.050365ms)
✔ VAT rejects inconsistent amounts: {"net":"0","tax":"5"} (0.038668ms)
✔ VAT rejects inconsistent amounts: {"rate":"0","tax":"5"} (0.037265ms)
✔ VAT rejects inconsistent amounts: {"net":"0","gross":"5"} (0.03373ms)
✔ VAT identifies indeterminate zero pairs: {"net":"0","gross":"0"} (0.159759ms)
✔ VAT identifies indeterminate zero pairs: {"net":"0","tax":"0"} (0.051387ms)
✔ VAT identifies indeterminate zero pairs: {"gross":"0","tax":"0"} (0.039319ms)
✔ VAT identifies indeterminate zero pairs: {"rate":"0","tax":"0"} (0.039048ms)
✔ VAT accepts unique zero-tax pair: {"rate":"0","net":"100"} (0.064737ms)
✔ VAT accepts unique zero-tax pair: {"rate":"0","gross":"100"} (0.034782ms)
✔ VAT accepts unique zero-tax pair: {"net":"100","gross":"100"} (0.033751ms)
✔ VAT accepts unique zero-tax pair: {"net":"100","tax":"0"} (0.033761ms)
✔ VAT accepts unique zero-tax pair: {"gross":"100","tax":"0"} (0.032209ms)
✔ VAT keeps a known positive rate when prices are zero: {"rate":"20","net":"0"} (0.056966ms)
✔ VAT keeps a known positive rate when prices are zero: {"rate":"20","gross":"0"} (0.035523ms)
✔ VAT keeps a known positive rate when prices are zero: {"rate":"20","tax":"0"} (0.029454ms)
✔ VAT rejects negative and nonnumeric input (0.106059ms)
✔ VAT default form has four optional fields with exactly two filled (0.081051ms)
✔ workspace policy covers reviewed pages, preserves broad forms, and never loses metrics (32.887997ms)
✔ requested payment and comparison amounts remain visible before disclosures (13.002344ms)
✔ exported summaries prioritize the same result as the active workspace mode (2.105525ms)
✔ comparison and inverse-solving modes surface the figure the user requested (0.289434ms)
✔ loan opening curves reflect elapsed principal, financed fees and solved loan amounts (0.577104ms)
✔ HELOC draw plateau and terminal balance come directly from its computed phases (1.227379ms)
✔ CD curve is before tax while its primary result is after tax (0.20068ms)
✔ withdrawal graphs use actual fractional years and reduced final payments (0.459448ms)
✔ IRA graph starts at entered age and identifies pre-tax account value (0.324586ms)
✔ fee comparison retains both actual balances without labeling either as contributions (0.196494ms)
✔ depreciation shows book value with schedule years and actual salvage endpoint (0.206579ms)
✔ every enabled curve matches the full computed schedule's exact terminal value (27.572777ms)
ℹ tests 3996
ℹ suites 0
ℹ pass 3996
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 10055.099993
npm notice
npm notice New major version of npm available! 11.9.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 修改后typecheck

原文件：`/workspace/work/third-batch-content-implementation-20261201/typecheck.log`；字节数：265；SHA-256：`43110f7f411d0c9c4e90a18e5e43e9cee436f23cc089858bc12a5340c84cd30c`。

```text

> financial-calculators@1.0.0 typecheck
> tsc --noEmit

npm notice
npm notice New major version of npm available! 11.9.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 修改后生产构建

原文件：`/workspace/work/third-batch-content-implementation-20261201/after-build.log`；字节数：14324；SHA-256：`aa9c825030b598a0868959e3afbd2003a742570b8c03125390bfc720826e2b83`。

```text

> financial-calculators@1.0.0 build
> next build && node --import tsx scripts/build-embeds.mts && node scripts/finalize-static.mjs

▲ Next.js 16.4.2 (Turbopack)
✓ Running next.config.ts took 27ms

  Creating an optimized production build ...
✓ Compiled successfully in 11.3s
  Running TypeScript ...
  Finished TypeScript in 5.5s ...
  Collecting page data using 2 workers ...
  Generating static pages using 2 workers (0/514) ...
  Generating static pages using 2 workers (128/514)
  Generating static pages using 2 workers (256/514)
  Generating static pages using 2 workers (385/514)
✓ Generating static pages using 2 workers (514/514) in 7.2s
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├   /[slug]
│ ├ ● /mortgage-calculator.html
│ ├ ● /amortization-calculator.html
│ ├ ● /mortgage-payoff-calculator.html
│ └ ● [+189 more paths]
├ ○ /embed-resources
├ ○ /glossary
├   /glossary/[term]
│ ├ ● /glossary/merchant-cash-advance
│ ├ ● /glossary/backdoor-roth-ira
│ ├ ● /glossary/return-on-assets
│ └ ● [+140 more paths]
├ ○ /guides
├ ○ /guides/15-vs-30-year-mortgage
├ ○ /guides/2-1-vs-3-2-1-mortgage-buydown
├ ○ /guides/4-percent-rule
├ ○ /guides/401k-vs-roth-ira
├ ○ /guides/50-30-20-rule
├ ○ /guides/72t-sepp-methods-and-rules
├ ○ /guides/annualized-return-vs-total-return
├ ○ /guides/apr-vs-apy
├ ○ /guides/apr-vs-interest-rate
├ ○ /guides/are-mortgage-points-worth-it
├ ○ /guides/are-reinvested-dividends-taxable
├ ○ /guides/arm-vs-fixed-mortgage-rate-caps
├ ○ /guides/assumable-mortgage-cash-gap-and-second-loan
├ ○ /guides/average-daily-balance-posting-dates
├ ○ /guides/backdoor-roth-2026-pro-rata-and-basis
├ ○ /guides/balance-transfer-vs-personal-loan
├ ○ /guides/barista-fire-vs-coast-fire
├ ○ /guides/basic-eps-vs-diluted-eps
├ ○ /guides/basis-points-vs-percentage-points
├ ○ /guides/biweekly-vs-monthly-mortgage-payments
├ ○ /guides/bond-ladder-coupons-and-treasury-bills
├ ○ /guides/bond-price-coupon-and-yield
├ ○ /guides/book-depreciation-methods-and-salvage
├ ○ /guides/brrrr-refinance-cash-flow-analysis
├ ○ /guides/business-line-of-credit-vs-term-loan
├ ○ /guides/cagr-and-annualized-growth
├ ○ /guides/capm-cost-of-equity-and-market-risk-premium
├ ○ /guides/cash-advance-fees-vs-interest
├ ○ /guides/cash-back-vs-points-and-annual-fees
├ ○ /guides/cash-conversion-cycle-vs-operating-cycle
├ ○ /guides/cash-out-refinance-vs-heloc
├ ○ /guides/cash-rebate-vs-low-interest-financing
├ ○ /guides/cash-secured-put-vs-covered-call
├ ○ /guides/cd-ladder
├ ○ /guides/cd-vs-savings-account
├ ○ /guides/coast-fire-inflation-sensitivity
├ ○ /guides/cobra-premium-vs-payroll-deduction
├ ○ /guides/college-costs-and-saving-before-enrollment
├ ○ /guides/compound-interest-with-monthly-contributions
├ ○ /guides/construction-loan-draws-and-interest
├ ○ /guides/covered-call-expiry-profit-and-downside
├ ○ /guides/credit-card-minimum-payment-and-payoff-time
├ ○ /guides/currency-conversion-rate-direction-and-spread
├ ○ /guides/current-ratio-vs-quick-ratio
├ ○ /guides/customer-acquisition-cost-vs-roas
├ ○ /guides/debt-snowball-vs-avalanche
├ ○ /guides/debt-to-equity-definitions-and-capital-changes
├ ○ /guides/discounts-and-sales-commission-bases
├ ○ /guides/dividend-discount-model-vs-dividend-reinvestment
├ ○ /guides/down-payment-and-closing-cost-cash
├ ○ /guides/dpo-credit-purchases-vs-cogs
├ ○ /guides/espp-qualifying-disposition-and-cost-basis
├ ○ /guides/federal-estate-tax-exclusion-and-gifts
├ ○ /guides/federal-income-tax-vs-paycheck-estimate
├ ○ /guides/fha-vs-conventional-loan
├ ○ /guides/grm-vs-cap-rate-gross-rent-and-noi
├ ○ /guides/gross-margin-vs-net-margin
├ ○ /guides/gross-vs-net-burn-rate-and-cash-runway
├ ○ /guides/heloc-vs-home-equity-loan
├ ○ /guides/hourly-to-salary-and-paid-time-off
├ ○ /guides/how-401k-matching-works
├ ○ /guides/how-are-heloc-payments-calculated
├ ○ /guides/how-does-a-1031-exchange-work
├ ○ /guides/how-does-an-hsa-work
├ ○ /guides/how-long-will-retirement-savings-last
├ ○ /guides/how-much-emergency-fund-should-i-have
├ ○ /guides/how-much-house-can-i-afford
├ ○ /guides/how-much-money-do-i-need-to-retire
├ ○ /guides/how-much-to-budget-for-home-maintenance
├ ○ /guides/how-soon-can-you-refinance-a-mortgage
├ ○ /guides/how-to-calculate-annuity-future-value
├ ○ /guides/how-to-calculate-annuity-payouts
├ ○ /guides/how-to-calculate-auto-lease-payments
├ ○ /guides/how-to-calculate-auto-loan-payments
├ ○ /guides/how-to-calculate-average-stock-price
├ ○ /guides/how-to-calculate-boat-loan-payments
├ ○ /guides/how-to-calculate-break-even-point
├ ○ /guides/how-to-calculate-business-loan-payments
├ ○ /guides/how-to-calculate-cap-rate
├ ○ /guides/how-to-calculate-capital-gains-tax
├ ○ /guides/how-to-calculate-cash-on-cash-return
├ ○ /guides/how-to-calculate-cd-early-withdrawal-penalty
├ ○ /guides/how-to-calculate-coast-fire
├ ○ /guides/how-to-calculate-credit-utilization
├ ○ /guides/how-to-calculate-debt-avalanche
├ ○ /guides/how-to-calculate-debt-snowball
├ ○ /guides/how-to-calculate-debt-to-income-ratio
├ ○ /guides/how-to-calculate-ebitda-and-margin
├ ○ /guides/how-to-calculate-fha-loan-payments
├ ○ /guides/how-to-calculate-future-value
├ ○ /guides/how-to-calculate-home-equity-loan-payments
├ ○ /guides/how-to-calculate-house-flipping-profit
├ ○ /guides/how-to-calculate-inventory-turnover
├ ○ /guides/how-to-calculate-irr
├ ○ /guides/how-to-calculate-landed-cost
├ ○ /guides/how-to-calculate-mirr
├ ○ /guides/how-to-calculate-monthly-budget
├ ○ /guides/how-to-calculate-monthly-mortgage-payment
├ ○ /guides/how-to-calculate-net-operating-income
├ ○ /guides/how-to-calculate-personal-loan-payments
├ ○ /guides/how-to-calculate-pmi-and-cancellation
├ ○ /guides/how-to-calculate-present-value
├ ○ /guides/how-to-calculate-rent-affordability
├ ○ /guides/how-to-calculate-rental-property-cash-flow
├ ○ /guides/how-to-calculate-rental-vacancy-rate
├ ○ /guides/how-to-calculate-rmd
├ ○ /guides/how-to-calculate-roi
├ ○ /guides/how-to-calculate-savings-goal
├ ○ /guides/how-to-calculate-seller-financing
├ ○ /guides/how-to-calculate-simple-interest
├ ○ /guides/how-to-calculate-stock-profit
├ ○ /guides/how-to-calculate-student-loan-payments
├ ○ /guides/how-to-calculate-va-loan-payments
├ ○ /guides/how-to-calculate-wacc
├ ○ /guides/how-to-compare-debt-consolidation-loans
├ ○ /guides/how-to-compare-social-security-claiming-ages
├ ○ /guides/how-to-prorate-rent-by-days
├ ○ /guides/how-to-read-amortization-and-loan-payments
├ ○ /guides/hsa-vs-fsa
├ ○ /guides/inflation-and-real-investment-return
├ ○ /guides/interest-coverage-vs-dscr
├ ○ /guides/invoice-factoring-fees-and-reserve
├ ○ /guides/irr-vs-npv
├ ○ /guides/is-refinancing-worth-it
├ ○ /guides/lease-payment-and-residual-value
├ ○ /guides/leasing-vs-buying-a-car
├ ○ /guides/lump-sum-vs-dollar-cost-averaging
├ ○ /guides/macaulay-vs-modified-duration
├ ○ /guides/margin-vs-markup
├ ○ /guides/marriage-tax-penalty-or-bonus
├ ○ /guides/medicare-irmaa-magi-and-premium-years
├ ○ /guides/merchant-cash-advance-factor-rate-and-cash-flow-cost
├ ○ /guides/mortgage-recast-vs-refinance
├ ○ /guides/mutual-fund-fees-and-investment-costs
├ ○ /guides/nnn-vs-gross-lease-cost
├ ○ /guides/operating-cash-flow-vs-net-income
├ ○ /guides/option-theoretical-value-vs-expiration-payoff
├ ○ /guides/pay-off-car-loan-early
├ ○ /guides/pay-off-mortgage-or-invest
├ ○ /guides/pension-lump-sum-vs-monthly-payments
├ ○ /guides/profitability-index-vs-npv
├ ○ /guides/rebalance-with-contributions-vs-selling
├ ○ /guides/receivables-turnover-vs-dso
├ ○ /guides/rent-vs-buy-a-house
├ ○ /guides/return-on-assets-average-balance-and-margin
├ ○ /guides/roas-profit-margin-analysis
├ ○ /guides/roe-dupont-analysis
├ ○ /guides/roic-vs-roe-roi-and-wacc
├ ○ /guides/roth-conversion-ladder
├ ○ /guides/roth-conversion-taxes
├ ○ /guides/roth-ira-vs-traditional-ira
├ ○ /guides/roth-vs-traditional-401k
├ ○ /guides/rsu-withholding-and-sale-cost-basis
├ ○ /guides/sba-7a-vs-504-loan-payments
├ ○ /guides/self-employment-tax-net-profit-and-wages
├ ○ /guides/sharpe-ratio-vs-total-return
├ ○ /guides/should-i-pay-off-debt-or-save
├ ○ /guides/should-you-reinvest-dividends
├ ○ /guides/simple-and-discounted-payback
├ ○ /guides/simple-interest-vs-compound-interest
├ ○ /guides/sortino-vs-sharpe-target-and-downside
├ ○ /guides/stock-split-vs-reverse-stock-split
├ ○ /guides/sustainable-growth-rate-vs-actual-growth
├ ○ /guides/tax-equivalent-yield-and-after-tax-income
├ ○ /guides/tax-inclusive-prices-sales-tax-and-vat
├ ○ /guides/treasury-bill-discount-vs-investment-yield
├ ○ /guides/what-is-house-hacking
├ ○ /robots.txt
├ ○ /sitemap-calculators.xml
├ ○ /sitemap-glossary.xml
├ ○ /sitemap-guides.xml
├ ○ /sitemap-pages.xml
└ ○ /sitemap.xml


○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)

Built 88 ad-free, noindex embed documents with shared browser calculation models.
Prepared 192 static .html routes.
Prepared glossary directory documents.
Prepared guides directory documents.
AdSense coverage: {
  passed: true,
  htmlPages: 596,
  publisher: 'ca-pub-5145325695425659',
  adFreeEmbedPages: [
    'embed/401k-calculator/index.html',
    'embed/amortization-calculator/index.html',
    'embed/apr-calculator/index.html',
    'embed/auto-loan-calculator/index.html',
    'embed/average-return-calculator/index.html',
    'embed/barista-fire-calculator/index.html',
    'embed/biweekly-mortgage-calculator/index.html',
    'embed/bond-calculator/index.html',
    'embed/break-even-calculator/index.html',
    'embed/brrrr-calculator/index.html',
    'embed/budget-calculator/index.html',
    'embed/business-loan-calculator/index.html',
    'embed/cagr-calculator/index.html',
    'embed/cap-rate-calculator/index.html',
    'embed/cash-on-cash-return-calculator/index.html',
    'embed/cd-calculator/index.html',
    'embed/coast-fire-calculator/index.html',
    'embed/commission-calculator/index.html',
    'embed/compound-interest-calculator/index.html',
    'embed/covered-call-calculator/index.html',
    'embed/credit-card-minimum-payment-calculator/index.html',
    'embed/current-ratio-calculator/index.html',
    'embed/debt-avalanche-calculator/index.html',
    'embed/debt-consolidation-calculator/index.html',
    'embed/debt-ratio-calculator/index.html',
    'embed/debt-snowball-calculator/index.html',
    'embed/depreciation-calculator/index.html',
    'embed/discount-calculator/index.html',
    'embed/discount-points-calculator/index.html',
    'embed/down-payment-calculator/index.html',
    'embed/drip-calculator/index.html',
    'embed/emergency-fund-calculator/index.html',
    'embed/fat-fire-calculator/index.html',
    'embed/fha-loan-calculator/index.html',
    'embed/finance-calculator/index.html',
    'embed/fire-calculator/index.html',
    'embed/fix-and-flip-calculator/index.html',
    'embed/future-value-calculator/index.html',
    'embed/heloc-calculator/index.html',
    'embed/home-equity-loan-calculator/index.html',
    'embed/house-affordability-calculator/index.html',
    'embed/house-hacking-calculator/index.html',
    'embed/hsa-calculator/index.html',
    'embed/inflation-calculator/index.html',
    'embed/interest-calculator/index.html',
    'embed/interest-rate-calculator/index.html',
    'embed/investment-calculator/index.html',
    'embed/investment-fee-calculator/index.html',
    'embed/irr-calculator/index.html',
    'embed/landed-cost-calculator/index.html',
    'embed/lean-fire-calculator/index.html',
    'embed/margin-calculator/index.html',
    'embed/markup-calculator/index.html',
    'embed/mirr-calculator/index.html',
    'embed/mortgage-calculator/index.html',
    'embed/mortgage-payoff-calculator/index.html',
    'embed/mortgage-recast-calculator/index.html',
    'embed/multiple-credit-card-payoff-calculator/index.html',
    'embed/mutual-fund-calculator/index.html',
    'embed/noi-calculator/index.html',
    'embed/pay-off-mortgage-vs-invest-calculator/index.html',
    'embed/payback-period-calculator/index.html',
    'embed/personal-loan-calculator/index.html',
    'embed/pmi-calculator/index.html',
    'embed/present-value-calculator/index.html',
    'embed/quick-ratio-calculator/index.html',
    'embed/real-return-calculator/index.html',
    'embed/refinance-calculator/index.html',
    'embed/rent-affordability-calculator/index.html',
    'embed/rent-vs-buy-calculator/index.html',
    'embed/rental-property-calculator/index.html',
    'embed/retirement-calculator/index.html',
    'embed/rmd-calculator/index.html',
    'embed/roas-calculator/index.html',
    'embed/roi-calculator/index.html',
    'embed/roth-conversion-ladder-calculator/index.html',
    'embed/salary-calculator/index.html',
    'embed/sales-tax-calculator/index.html',
    'embed/savings-calculator/index.html',
    'embed/self-employment-tax-calculator/index.html',
    'embed/seller-financing-calculator/index.html',
    'embed/simple-interest-calculator/index.html',
    'embed/single-credit-card-payoff-calculator/index.html',
    'embed/stock-average-calculator/index.html',
    'embed/stock-profit-calculator/index.html',
    'embed/tax-equivalent-yield-calculator/index.html',
    'embed/treasury-bill-calculator/index.html',
    'embed/va-mortgage-calculator/index.html'
  ],
  adFreeErrorPages: [ '404.html', '_not-found.html' ]
}
Public export domain check passed (2745 text assets).
npm notice
npm notice New major version of npm available! 11.9.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### SEO导出检查

原文件：`/workspace/work/third-batch-content-implementation-20261201/seo-check.log`；字节数：317；SHA-256：`a71d051c4ddac55cc60e1f96929ec86ade5ac70ca71212394050d5f84887c307`。

```text
{"passed": true, "configuration": "indexable-test-origin", "sitemap_index": true, "child_sitemaps": 4, "pages": 505, "guides": 167, "internal_links_checked": 36898, "calculator_state_links": 3195, "max_contextual_depth": 3, "redirect_rules": 212, "curated_llms_links": 255, "no_live_indexing_or_ranking_claim": true}
```

### AdSense导出检查

原文件：`/workspace/work/third-batch-content-implementation-20261201/adsense-check.log`；字节数：4308；SHA-256：`97b2ed8253054c0803aea01a4b0bf8d4590bb052ea75aeafa4d7134ac45c8b6c`。

```text
{
  passed: true,
  htmlPages: 596,
  publisher: 'ca-pub-5145325695425659',
  adFreeEmbedPages: [
    'embed/401k-calculator/index.html',
    'embed/amortization-calculator/index.html',
    'embed/apr-calculator/index.html',
    'embed/auto-loan-calculator/index.html',
    'embed/average-return-calculator/index.html',
    'embed/barista-fire-calculator/index.html',
    'embed/biweekly-mortgage-calculator/index.html',
    'embed/bond-calculator/index.html',
    'embed/break-even-calculator/index.html',
    'embed/brrrr-calculator/index.html',
    'embed/budget-calculator/index.html',
    'embed/business-loan-calculator/index.html',
    'embed/cagr-calculator/index.html',
    'embed/cap-rate-calculator/index.html',
    'embed/cash-on-cash-return-calculator/index.html',
    'embed/cd-calculator/index.html',
    'embed/coast-fire-calculator/index.html',
    'embed/commission-calculator/index.html',
    'embed/compound-interest-calculator/index.html',
    'embed/covered-call-calculator/index.html',
    'embed/credit-card-minimum-payment-calculator/index.html',
    'embed/current-ratio-calculator/index.html',
    'embed/debt-avalanche-calculator/index.html',
    'embed/debt-consolidation-calculator/index.html',
    'embed/debt-ratio-calculator/index.html',
    'embed/debt-snowball-calculator/index.html',
    'embed/depreciation-calculator/index.html',
    'embed/discount-calculator/index.html',
    'embed/discount-points-calculator/index.html',
    'embed/down-payment-calculator/index.html',
    'embed/drip-calculator/index.html',
    'embed/emergency-fund-calculator/index.html',
    'embed/fat-fire-calculator/index.html',
    'embed/fha-loan-calculator/index.html',
    'embed/finance-calculator/index.html',
    'embed/fire-calculator/index.html',
    'embed/fix-and-flip-calculator/index.html',
    'embed/future-value-calculator/index.html',
    'embed/heloc-calculator/index.html',
    'embed/home-equity-loan-calculator/index.html',
    'embed/house-affordability-calculator/index.html',
    'embed/house-hacking-calculator/index.html',
    'embed/hsa-calculator/index.html',
    'embed/inflation-calculator/index.html',
    'embed/interest-calculator/index.html',
    'embed/interest-rate-calculator/index.html',
    'embed/investment-calculator/index.html',
    'embed/investment-fee-calculator/index.html',
    'embed/irr-calculator/index.html',
    'embed/landed-cost-calculator/index.html',
    'embed/lean-fire-calculator/index.html',
    'embed/margin-calculator/index.html',
    'embed/markup-calculator/index.html',
    'embed/mirr-calculator/index.html',
    'embed/mortgage-calculator/index.html',
    'embed/mortgage-payoff-calculator/index.html',
    'embed/mortgage-recast-calculator/index.html',
    'embed/multiple-credit-card-payoff-calculator/index.html',
    'embed/mutual-fund-calculator/index.html',
    'embed/noi-calculator/index.html',
    'embed/pay-off-mortgage-vs-invest-calculator/index.html',
    'embed/payback-period-calculator/index.html',
    'embed/personal-loan-calculator/index.html',
    'embed/pmi-calculator/index.html',
    'embed/present-value-calculator/index.html',
    'embed/quick-ratio-calculator/index.html',
    'embed/real-return-calculator/index.html',
    'embed/refinance-calculator/index.html',
    'embed/rent-affordability-calculator/index.html',
    'embed/rent-vs-buy-calculator/index.html',
    'embed/rental-property-calculator/index.html',
    'embed/retirement-calculator/index.html',
    'embed/rmd-calculator/index.html',
    'embed/roas-calculator/index.html',
    'embed/roi-calculator/index.html',
    'embed/roth-conversion-ladder-calculator/index.html',
    'embed/salary-calculator/index.html',
    'embed/sales-tax-calculator/index.html',
    'embed/savings-calculator/index.html',
    'embed/self-employment-tax-calculator/index.html',
    'embed/seller-financing-calculator/index.html',
    'embed/simple-interest-calculator/index.html',
    'embed/single-credit-card-payoff-calculator/index.html',
    'embed/stock-average-calculator/index.html',
    'embed/stock-profit-calculator/index.html',
    'embed/tax-equivalent-yield-calculator/index.html',
    'embed/treasury-bill-calculator/index.html',
    'embed/va-mortgage-calculator/index.html'
  ],
  adFreeErrorPages: [ '404.html', '_not-found.html' ]
}
```

### 浏览器24视口、键盘及29预设

原文件：`/workspace/work/third-batch-content-implementation-20261201/browser-qa.log`；字节数：129；SHA-256：`a0d1b06d37ca63e58a540417d9da0ce0b0f038b6e2c17cebe7c1dc7a767927fb`。

```text
{"passed":true,"staticPages":6,"viewportScenarios":24,"keyboardDisclosureScenarios":24,"presetCases":29,"keyboardPresetLinks":6}
```

## 附录A：29个展示字符串的实际完整旧值与新值
### A1 · `src/lib/coast-fire-content.json`

精确路径：`$["coast-fire"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 35; retire: 65; balance: 150000; spending: 40000; withdrawal: 4; monthly: 1000; return: 7; inflation: 2.5. All monetary inputs are in today’s USD.

新值：

> Plan from age 35 to a target retirement age of 65 with $150,000 invested, a $40,000 annual portfolio-funded budget and $1,000 invested at each month end until the Coast threshold is reached. All amounts use today's USD; monthly deposits keep the same purchasing power. Assume a constant 7% nominal annual return after fees, 2.5% inflation and a 4% withdrawal rate for target sizing. Living costs before retirement must be funded separately.

### A2 · `src/lib/coast-fire-content.json`

精确路径：`$["coast-fire"]["examples"][1]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 40; retire: 50; balance: 400000; spending: 40000; withdrawal: 4; monthly: 0; return: 10; inflation: 0. All monetary inputs are in today’s USD.

新值：

> At age 40, plan for retirement at 50 with $400,000 invested, a $40,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Assume a constant 10% nominal annual return after fees, zero inflation and a 4% withdrawal rate for target sizing. The 10% return is an illustration, not a forecast or guarantee; living costs before age 50 are separate.

### A3 · `src/lib/coast-fire-content.json`

精确路径：`$["coast-fire"]["examples"][2]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 40; retire: 50; balance: 180000; spending: 12000; withdrawal: 4; monthly: 1000; return: 5; inflation: 5. All monetary inputs are in today’s USD.

新值：

> At age 40, plan for retirement at 50 with $180,000 invested, a $12,000 annual portfolio-funded budget and $1,000 invested at each month end until the threshold is reached. Use today's USD and deposits with constant purchasing power. Assume a constant 5% nominal annual return after fees, 5% inflation and a 4% withdrawal rate for target sizing; equal return and inflation imply zero real growth.

### A4 · `src/lib/coast-fire-content.json`

精确路径：`$["coast-fire"]["examples"][3]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 40; retire: 50; balance: 10000; spending: 12000; withdrawal: 4; monthly: 0; return: 0; inflation: 0. All monetary inputs are in today’s USD.

新值：

> At age 40, plan for retirement at 50 with $10,000 invested, a $12,000 annual portfolio-funded budget and no new deposits. All amounts are in today's USD. Set the nominal annual return and inflation to 0%, and use a 4% withdrawal assumption to size the target. The search ends at age 50; it does not infer a later Coast age.

### A5 · `src/lib/extended-guides.json`

精确路径：`$["roth-ira"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

新值：

> Project a Roth IRA from age 35 to 36. Start with $1,000 (USD), contribute another $1,000 at year end and assume a 0% annual return. Use the entered contribution rather than the maximum-contribution option. The taxable-account comparison also uses a 0% tax rate; no inflation adjustment is applied.

### A6 · `src/lib/extended-guides.json`

精确路径：`$["roth-ira"]["examples"][0]["steps"][0]`；与已审核建议稿完全一致。

旧值：

> With a zero assumed return over one projection year, opening savings of 1,000 plus a year-end contribution of 1,000 gives 2,000. Contribution eligibility must be checked separately.

新值：

> With no investment growth, the $1,000 opening balance plus one $1,000 year-end contribution produces a $2,000 balance at age 36. Contribution eligibility is assumed, not checked.

### A7 · `src/lib/extended-guides.json`

精确路径：`$["roth-ira"]["examples"][0]["answer"]`；与已审核建议稿完全一致。

旧值：

> Roth IRA balance: 2,000 USD.

新值：

> The projected Roth IRA balance is $2,000 (USD): $1,000 of starting savings plus a $1,000 contribution. This projection does not establish that a withdrawal at age 36 would be qualified or tax-free.

### A8 · `src/lib/extended-guides.json`

精确路径：`$["investment"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

新值：

> Project $1,000 (USD) for two years at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set the tax and inflation adjustments to 0%.

### A9 · `src/lib/extended-guides.json`

精确路径：`$["investment"]["examples"][0]["answer"]`；与已审核建议稿完全一致。

旧值：

> Ending balance: 1,210 USD.

新值：

> The modeled ending balance is $1,210 (USD), including $210 of growth on the $1,000 starting amount. The constant 10% return is an assumption, not an investment guarantee.

### A10 · `src/lib/extended-guides.json`

精确路径：`$["savings"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative inputs are specified in the steps below; the example link loads the complete settings. Unmentioned settings use the linked defaults.

新值：

> Start with $1,000 (USD) and deposit a fixed $100 at each month end for one year. Assume 0% interest, no separate annual deposit, no annual increase in deposits, and no tax or inflation adjustment.

### A11 · `src/lib/extended-guides.json`

精确路径：`$["savings"]["examples"][3]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

新值：

> Start with $10,000 (USD) and deposit a fixed $200 at each month end for one year. Assume a constant 4% annual percentage yield (APY), with no separate annual deposits, deposit increases, tax or inflation adjustment. APY already includes compounding; this is an illustration, not a bank rate quote.

### A12 · `src/lib/extended-guides.json`

精确路径：`$["savings"]["examples"][4]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

新值：

> Find the monthly deposit needed to grow $10,000 to a $15,000 nominal savings goal (USD) in one year. Assume a constant 4% annual percentage yield (APY) and deposits at each month end, with no separate annual deposits, tax or inflation adjustment. The APY is illustrative, not a bank rate quote.

### A13 · `src/lib/extended-guides.json`

精确路径：`$["savings"]["examples"][5]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Illustrative 4% APY, $10,000 starting savings, no annual contribution, tax or inflation; deposits at month end. Rate held constant for comparison, not a bank quote.

新值：

> Find the first whole month when $10,000 reaches a $15,000 nominal savings goal (USD) with $200 deposited at each month end. Assume a constant 4% annual percentage yield (APY), no separate annual deposits, and no tax or inflation adjustment. The APY is illustrative, not a bank rate quote.

### A14 · `src/lib/extended-guides.json`

精确路径：`$["investment-fee"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> balance: 10000; deposit: 0; years: 1; rate: 10; basis: Before fund fees; fund: 0; advisor: 1

新值：

> Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return before fund fees. Set the fund expense ratio to 0% and the annual advisor fee to 1%. The advisor fee is charged after growth; no tax or sales load is modeled.

### A15 · `src/lib/extended-guides.json`

精确路径：`$["investment-fee"]["examples"][0]["answer"]`；与已审核建议稿完全一致。

旧值：

> Ending balance after modeled fees: 10,890

新值：

> The modeled ending balance is $10,890 (USD), after a $110 advisor fee. The 1% fee applies to the $11,000 post-growth balance, not the $10,000 opening investment.

### A16 · `src/lib/extended-guides.json`

精确路径：`$["investment-fee"]["examples"][1]["inputs"]`；与已审核建议稿完全一致。

旧值：

> balance: 10000; deposit: 0; years: 1; rate: 10; basis: After fund fees; fund: 1; advisor: 0

新值：

> Start with $10,000 (USD), make no new deposits and model one year at an assumed 10% annual return already after fund fees. Enter a 1% fund expense ratio and a 0% advisor fee. Because the return already includes fund fees, the model does not deduct that expense ratio again; no tax or sales load is modeled.

### A17 · `src/lib/extended-guides.json`

精确路径：`$["investment-fee"]["examples"][1]["answer"]`；与已审核建议稿完全一致。

旧值：

> Ending balance after modeled fees: 11,000

新值：

> The modeled ending balance is $11,000 (USD). Modeled additional fees paid are $0 because the fund expense is already included in the entered return; this does not mean the fund has no fee.

### A18 · `src/lib/researched-calculator-content.json`

精确路径：`$["roth-ira"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Age 35 to 45; opening balance $10,000; $6,000 deposited at each year end; maximum-contribution switch off; 6% annual return; taxable comparison rate 22%.

新值：

> Project from age 35 to 45 with a $10,000 Roth IRA balance and $6,000 in after-tax cash contributed at each year end (USD). Use that contribution rather than the maximum option and assume a constant 6% annual return before inflation. The taxable-account comparison taxes positive returns annually at an assumed 22% rate. Contribution eligibility is assumed; there is no inflation adjustment.

### A19 · `src/lib/researched-calculator-content.json`

精确路径：`$["roth-ira"]["examples"][0]["answer"]`；与已审核建议稿完全一致。

旧值：

> Modeled Roth balance is $96,993.25, assuming permitted contributions and qualified distributions.

新值：

> The projected Roth IRA balance at age 45 is $96,993.25 (USD), including the $10,000 opening balance and $60,000 in new contributions. The model assumes qualified Roth treatment; it does not determine whether an actual withdrawal at age 45 would qualify.

### A20 · `src/lib/researched-calculator-content.json`

精确路径：`$["roth-ira"]["examples"][1]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Keep the $10,000 opening balance and ten $6,000 year-end deposits; change the assumed return to 0%.

新值：

> Project from age 35 to 45 with $10,000 already in the Roth IRA and ten $6,000 year-end contributions from after-tax cash (USD). Use the entered contribution, a 0% annual return and a 22% tax rate for the taxable comparison. No inflation adjustment applies; eligibility is assumed rather than verified.

### A21 · `src/lib/researched-calculator-content.json`

精确路径：`$["roth-ira"]["examples"][1]["answer"]`；与已审核建议稿完全一致。

旧值：

> Both modeled balances are $70,000; contribution and withdrawal eligibility still require separate checks.

新值：

> Both modeled balances are $70,000 (USD): $10,000 of starting savings plus $60,000 in new deposits, with no investment gains to tax. The age-45 projection does not establish eligibility for a qualified Roth withdrawal.

### A22 · `src/lib/researched-calculator-content.json`

精确路径：`$["investment"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %. Amounts in USD.

新值：

> Invest $1,000 (USD) for one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This isolates one year of compound growth.

### A23 · `src/lib/researched-calculator-content.json`

精确路径：`$["investment"]["examples"][1]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Starting amount: $0; Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.

新值：

> Find the monthly deposit needed to reach $1,200 (USD) in one year, starting from $0. Assume a 0% annual return, no separate annual contribution, and deposits at each month end. Tax and inflation adjustments are both 0%.

### A24 · `src/lib/researched-calculator-content.json`

精确路径：`$["investment"]["examples"][2]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Starting amount: $1,000; Investment length: 1 years; Additional months: 0 months; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.

新值：

> Find the nominal annual return needed for $1,000 to reach $1,100 (USD) in one year with annual compounding. Make no monthly or annual deposits, and apply no tax or inflation adjustment. This solves a hypothetical target; it does not identify an available investment return.

### A25 · `src/lib/researched-calculator-content.json`

精确路径：`$["investment"]["examples"][3]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Investment length: 1 years; Additional months: 0 months; Annual interest / return rate: 10 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $0; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,100. Amounts in USD.

新值：

> Find the starting investment needed to reach $1,100 (USD) in one year at an assumed 10% nominal annual return compounded annually. Make no monthly or annual deposits, and set tax and inflation adjustments to 0%.

### A26 · `src/lib/researched-calculator-content.json`

精确路径：`$["investment"]["examples"][4]["inputs"]`；与已审核建议稿完全一致。

旧值：

> Starting amount: $0; Annual interest / return rate: 0 %; Compounding: Annually; Annual contribution: $0; Monthly contribution: $100; Contribution timing: End of period; Tax on interest: 0 %; Inflation rate: 0 %; Target end amount: $1,200. Amounts in USD.

新值：

> Find the first whole month when savings reach $1,200 (USD), starting at $0 and depositing $100 at each month end. Assume a 0% annual return, no separate annual contribution, and no tax or inflation adjustment. The search checks complete months, up to the model's 200-year limit.

### A27 · `src/lib/strategy-tools-content.json`

精确路径：`$["fire"]["examples"][0]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 35; max_age: 80; balance: 150000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.

新值：

> At age 35, start with $150,000 invested and add $2,000 at each month end. All amounts are in today's USD; monthly investments keep the same purchasing power. Fund a $40,000 annual budget using a 4% withdrawal assumption. Assume a constant 7% nominal annual return after fees and 2.5% inflation. Search through age 80 or stop earlier at the full target; the age limit is not a promised retirement date.

### A28 · `src/lib/strategy-tools-content.json`

精确路径：`$["fire"]["examples"][1]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 40; max_age: 50; balance: 180000; spending: 12000; monthly: 1000; return: 5; inflation: 5; withdrawal: 4.

新值：

> At age 40, start with $180,000 invested and add $1,000 at each month end in today's USD. Size the target from a $12,000 annual budget and a 4% withdrawal assumption. Use a constant 5% nominal annual return after fees and 5% inflation, so real growth is zero. Search through age 50; monthly investments keep the same purchasing power.

### A29 · `src/lib/strategy-tools-content.json`

精确路径：`$["fire"]["examples"][2]["inputs"]`；与已审核建议稿完全一致。

旧值：

> age: 35; max_age: 80; balance: 1000000; spending: 40000; monthly: 2000; return: 7; inflation: 2.5; withdrawal: 4.

新值：

> At age 35, enter $1,000,000 invested, a $40,000 annual budget and a 4% withdrawal assumption, all in today's USD. Use a constant 7% nominal annual return after fees and 2.5% inflation, with an age-80 search limit. The preset monthly investment is $2,000 in today's dollars, but no new deposits are counted when current assets already meet the full target.

## 附录B：全部验证证据

证据目录：`/workspace/work/third-batch-content-implementation-20261201`。包含 approved-plan.md、approved-plan-edits.json、approved-cases.json、initial-state.json、before/after-snapshot.json、applied-string-edits.json、token-scope-verification.json、data-verification.json、export-verification.json、browser-qa.json、existing-overlay-check.json、source.diff、final-git-verification.json、所有日志、截图及只在仓库外使用的核验脚本。before / after 是独立构建副本，未放入Git。原计划证据仍在 `/workspace/work/third-batch-content-plan-20261201`，哈希核对未变。
