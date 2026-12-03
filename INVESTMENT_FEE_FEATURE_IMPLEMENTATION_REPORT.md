# Investment Fee Calculator 新功能实施报告

日期：2026-12-03（北京时间）。状态：开发与验证完成，等待人工审核。未提交、未推送、未部署。

# 1. 结果与范围

在现有 /investment-fee-calculator URL 新增第三个模式 Flexible Fee Plan（planning）。原 Fee Impact / Compare Fees 的函数、公式、字段、默认值、结果和顺序保持不变。新模式支持月度或年度投入、期初或期末投入、百分比/固定美元年费/两至三档边际顾问费，以及相同收益和投入条件下的A/B比较。

开发工作区：`/workspace/work/investment-fee-planning-implementation-20261203/site`。分支：`feature/investment-fee-planning-20261203`。HEAD：`f2ce244d7b75299875b73c8401c765d4d1974f7c`。起点为核实后的生产分支；生产树与已发布竞品说明试点一致。原 seo-optimization-v2 工作区和14份报告、已发布试点工作区均完整保留。

用户随后明确批准最小扩展 `src/embed/index.ts`：新模式被现有构建器自动加入嵌入版，而原嵌入渲染器未处理其条件字段。本轮仅在 investment-fee + planning 分支复用同一可见性规则；不适用控件隐藏并禁用原生必填校验，其原始DOM值保留，重新启用可恢复。没有修改共享React组件、CSS、通用Sitemap生成器或AdSense配置。

# 2. 计算契约

- 金额统一为USD；收益率为费用前的假设有效年收益率，不是保证回报或产品APY。旧模式保留Before / After fund fees。
- 每期投入金额随Monthly/Annually单位选择解释，切换频率不自动把100改成1200。
- 月增长系数为 (1+r)^(1/12)，年度直接为1+r；期初投入先于当期增长，期末投入后于当期增长。
- 每年最后一期：增长 → 基金费 → 顾问费 → 当日应发生的期末投入。月度计划前11次期末投入已进入年费基数，12月期末投入在年费之后。
- 百分比顾问费基于扣除基金费后的资产。固定美元年费仅从组合支付；不足时停止并指出方案与年份，不减免费用、不借钱、不使用未来投入。
- 两或三档为边际分档，每档仅作用于所在资产区间；正阈值严格递增，费率可递增或递减，不使用全额套档。
- A/B共享起始资产、收益、频率、时点和投入。B advantage = B − A，允许负数，不强称节省。
- 费用实际支付、余额影响和额外增长影响分开显示。负收益时额外增长影响可为负，不表示退费。
- 不计算税、通胀、销售负荷、交易费用、外部现金付费、季度或平均日资产计费、最低/封顶费或真实产品报价。

# 3. 新字段与默认值

27个新字段的键、顺序、英文标签和默认值逐一与审核规格核对一致；旧模式不新增字段。金额$在模式说明和案例中明确为USD。

| Key | Label | Default | Unit |
|---|---|---|---|
| balance | Starting investment | 10000 | $ |
| years | Investment years | 20 | years |
| rate | Assumed annual return before fees | 8 | % |
| contribution | Contribution each selected period | 100 | $ |
| frequency | Contribution frequency | Monthly | selection |
| timing | Contribution timing | End of period | selection |
| compare_options | Compare a second option? | No | selection |
| plan_fund_a | Option A fund expense ratio | 0.2 | % |
| plan_advisor_type_a | Option A advisor fee type | Percentage of assets | selection |
| plan_advisor_rate_a | Option A annual advisor rate | 0 | % |
| plan_advisor_flat_a | Option A flat advisor fee per year | 0 | $/year |
| plan_tier_count_a | Option A number of fee tiers | 2 | selection |
| plan_tier1_limit_a | Option A first tier upper limit | 500000 | $ |
| plan_tier1_rate_a | Option A first tier rate | 1 | % |
| plan_tier2_limit_a | Option A second tier upper limit | 1000000 | $ |
| plan_tier2_rate_a | Option A second tier rate | 0.75 | % |
| plan_tail_rate_a | Option A rate above the last limit | 0.5 | % |
| plan_fund_b | Option B fund expense ratio | 0.05 | % |
| plan_advisor_type_b | Option B advisor fee type | Percentage of assets | selection |
| plan_advisor_rate_b | Option B annual advisor rate | 0 | % |
| plan_advisor_flat_b | Option B flat advisor fee per year | 0 | $/year |
| plan_tier_count_b | Option B number of fee tiers | 2 | selection |
| plan_tier1_limit_b | Option B first tier upper limit | 500000 | $ |
| plan_tier1_rate_b | Option B first tier rate | 1 | % |
| plan_tier2_limit_b | Option B second tier upper limit | 1000000 | $ |
| plan_tier2_rate_b | Option B second tier rate | 0.75 | % |
| plan_tail_rate_b | Option B rate above the last limit | 0.5 | % |

# 4. 图表、表格与分享

新模式有独立列结构和趋势适配分支；旧图表分支不改。月度原始表最多1200期，年度汇总加总投入、增长与费用，并取末期余额，不累加余额。A/B表保留两条完整路径；另有Annual advisor fee detail表。

使用现有share_version=1、calculationLink、sharedInputs、resultTables、tableText及既有CSV/PNG/打印导出。主页面完整27个输入（包括暂时隐藏参数）由现有UI生成链接后经生产解析器严格恢复。切换顾问费方式或启用B时原值恢复；不适用原值不参与计算。未修改通用分享/解析代码。

# 5. 静态内容

原五个worked examples完整保留并保持顺序，仅追加三个案例；不新增路由，不调整Title、Description、H1、Canonical或Schema。三个案例及其输入、步骤、答案存在于生产静态HTML中，无JavaScript可阅读，原生details可用键盘展开。

## Monthly deposits with no modeled fees

Start with $1,000 (USD) and contribute $100 at the end of each month for one year. Use a hypothetical 0% annual return and zero fund and advisor fees to isolate the deposits.

- Twelve monthly deposits contribute 12 × $100 = $1,200.
- Starting assets plus deposits = $1,000 + $1,200 = $2,200.

The modeled ending balance is $2,200 (USD), with no fees or investment growth. Changing frequency to Annually would make the same $100 input a once-a-year deposit; it does not automatically become $1,200.

预设期望：Ending balance after modeled fees = 2200 USD；新案例数值来自实际模型并由独立算术校验。

## A flat annual fee versus a percentage fee

Compare two hypothetical advisor quotes on $10,000 (USD) for two years, with no deposits, no fund fee and a 0% return. Option A charges $100 per year; Option B charges 1% of year-end assets.

- Option A deducts $100 twice: $10,000 − $200 = $9,800.
- Option B charges $100 in year one and $99 in year two: $9,801 remains.

Option B ends $1 (USD) higher in this example. Its $199 in modeled fees is slightly below Option A’s $200. This compares the entered costs only, not the quality or value of the advisors’ services. Both fees are paid from the portfolio before any year-end end-of-period deposit.

预设期望：Option A ending balance = 9800 USD；新案例数值来自实际模型并由独立算术校验。

## Three marginal advisor-fee tiers

Use $750,000 (USD), no deposits, no fund fee and a hypothetical 0% return for one year. The entered advisor rates are 1% on the first $500,000, 0.75% on the next $500,000, and 0.5% above $1 million.

- The first $500,000 costs $5,000; the remaining $250,000 costs $1,875.
- Total modeled advisor fee = $6,875; ending balance = $750,000 − $6,875 = $743,125.

The modeled ending balance is $743,125 (USD). Only the assets within each tier receive that tier’s rate; the top rate is not applied to the whole portfolio. No assets reach the final tier in this example. These are illustrative rates, not a quoted market fee schedule.

预设期望：Ending balance after modeled fees = 743125 USD；新案例数值来自实际模型并由独立算术校验。

## 两处范围文案同步

`src/lib/calculator-comparison-notes.json` → investment-fee.paragraphs[0]

**修改前：** Use this calculator to compare percentage-based fund and advisor fees under a stated return basis. Choose Before fund fees for a gross return, or After fund fees when the entered return already includes fund expenses. In the latter case, the model does not deduct the fund expense ratio again. Annual contributions arrive at year end.

**修改后：** Fee Impact and Compare Fees use annual, year-end contributions and percentage-based fund and advisor fees. Choose Before fund fees for a gross return, or After fund fees when the entered return already includes fund expenses; those fund expenses are then not deducted again. Flexible Fee Plan uses a before-fee return and the contribution frequency and timing you select.

`src/lib/calculator-comparison-notes.json` → investment-fee.paragraphs[2]

**修改前：** NerdWallet’s advisor-fee calculator describes fixed-percentage AUM fees, tiered AUM fees and flat annual fees. Those options may suit a contract this tool does not model. Our model excludes flat or tiered advisor fees, taxes, sales loads and trading costs. Match return basis, contribution timing and fee treatment before comparing results.

**修改后：** Flexible Fee Plan adds flat annual advisor fees and up to three marginal AUM tiers. NerdWallet also describes percentage, tiered and flat annual advisor fees. Match the fee base, contribution timing and payment order before comparing results. These models exclude taxes, sales loads and trading costs. A lower modeled cost alone does not establish which investment or advisory service is better.

标题、paragraphs[1]、来源及其他工具的竞品说明未改；只描述已实现能力和模型范围，不把功能开发解释成准确性排名或贬低同行。

# 6. 旧功能精确保护

16个旧场景、282行原始明细，服务端和实际客户端模块的完整Result均与审核时保存基线严格deepEqual；不以显示两位小数或容差替代比较。16个旧预设和16个分享链接字符串完全不变，经生产解析器完成32次恢复与结果精确比较。原五个示例完整结构、expected及顺序不变。

| Legacy scenario | Mode | Rows | Full Result / inputs / links |
|---|---|---:|---|
| impact | impact | 20 | Exact match |
| compare | compare | 20 | Exact match |
| One year of a 1% advisor fee | impact | 1 | Exact match |
| Fund fees already in the quoted return | impact | 1 | Exact match |
| 0.20% fund fee; no advisor fee | impact | 20 | Exact match |
| Equivalent return already after fund fees | impact | 20 | Exact match |
| Compare 0.20% and 0.05% fund fees | compare | 20 | Exact match |
| 0.20% fund fee; no advisor fee | impact | 20 | Exact match |
| Add a 1% advisor fee | impact | 20 | Exact match |
| Equivalent return already after fund fees | impact | 20 | Exact match |
| Net return plus a separate 1% advisor fee | impact | 20 | Exact match |
| Compare 0.20% and 0.05% fund fees | compare | 20 | Exact match |
| Expense ratio calculator | impact | 20 | Exact match |
| Investment fee calculator | impact | 20 | Exact match |
| Expense ratio comparison calculator | compare | 20 | Exact match |
| Financial advisor fee calculator | impact | 20 | Exact match |

181个原计算器定义的标题、类别、intro、directory、原有模式、字段、公式和calculate函数源码，经与保存时相同的JSON序列化规则比较完全一致，仅排除本次新增planning模式。原始快照的JSON不保存undefined属性；这不是数值容差。源码diff同时确认旧fees/feeCalc未改。

# 7. 独立算术与新模式验证

29项60位Decimal参考：23项有效结果、6项应拒绝输入；309行原始参考明细逐格比对。新模型的IEEE双精度与Decimal参考采用 max(0.000001 USD, |reference|×1e-11) 数值容差；这仅用于新模型跨实现校验，绝不用于旧结果保护。

9种A/B收费组合均与单独运行A、B的完整期间明细精确一致；调换A/B后符号反转。年度汇总现金流/费用加总、末期余额、隐藏非法参数、严格递增阈值、允许非递减费率、100%费率、A/B固定费用不足、负增长影响均有断言。

| Reference | Expected outcome |
|---|---|
| R01 Annual end deposit | 1200.0 |
| R02 Annual beginning deposit | 1210.0 |
| R03 Monthly zero return | 2200 |
| R04 Annual zero return same annual deposits | 2200 |
| R05 Growth then fund then advisor | 10781.10000 |
| R06 Flat fee two years | 9800 |
| R07 Percentage fee two years | 9801.0000 |
| R08 Three tiers $750000 | 743125.00 |
| R09 Two tiers $750000 | 743750.0 |
| R10 Boundary $500000 | 495000.00 |
| R11 Boundary $1000000 | 991250.00 |
| R12 Above last tier | 1240000.00 |
| R13 Zero assets zero flat | 0 |
| R14 Flat exactly exhausts assets | 0 |
| R15 Flat unaffordable | Insufficient portfolio assets in year 1 |
| R16 No use of future annual end deposit to pay fee | Insufficient portfolio assets in year 1 |
| R17 Annual beginning deposit can fund fee | 1100 |
| R18 Negative return signed growth effect | 620.00 |
| R19 Monthly end deposits annual fee cutoff | 11089.00 |
| R20 Annual end same annual contributions different fee base | 11100.00 |
| R21 Monthly beginning deposits fee cutoff | 11088.00 |
| R22 Monthly effective 12% no deposits | 11200.0000000000000000000000000000000000000000000000000000003 |
| R23 Non-integer years | Invalid active inputs |
| R24 Non-ascending tiers | Invalid tier boundaries/rates |
| R25 Return -100% | Invalid active inputs |
| R26 Fund 100% then positive flat fee | Insufficient portfolio assets in year 1 |
| R27 Fund 100% then end deposit | 100 |
| R28 All zero tier rates | 750000 |
| R29 Monthly 20-year no-fee annuity identity | 103509.478359309967946888928575848937621031444603095638398373 |

# 8. 完整测试结果

| Command / verification | Result |
|---|---|
| npm test | 4034 / 4034 passed; 0 failed, skipped, cancelled |
| npm run typecheck | Exit 0 |
| Production npm run build | Exit 0; SITE_URL=https://www.calculatorfree.io, SITE_INDEXABLE=true, NEXT_TELEMETRY_DISABLED=1 |
| python scripts/check-seo-build.py https://www.calculatorfree.io | Exit 0; 505 pages, 4 child sitemaps, 36,901 internal links, 3,198 state links, 212 redirects |
| node scripts/check-adsense-build.mjs | Exit 0; loaders/publisher and ad-free embed/error pages checked |
| Dedicated browser QA | Exit 0; 238 completed checks |
| git diff --check | Exit 0 |

浏览器使用Linux headless Chromium与实际生产静态输出，所有外部网络请求由Playwright拦截。正式AdSense加载器精确读取源码并与验证器publisher一致：

`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145325695425659`

Publisher：`ca-pub-5145325695425659`。预期广告请求87次，全部abort；异常外部请求0，本地资源失败0，pageerror 0。没有按Google域名整体放行。

## 浏览器覆盖

| Kind | Count | Result |
|---|---:|---|
| viewport | 56 | Passed |
| legacy-replay | 16 | Passed |
| worked-example-replay | 8 | Passed |
| hidden-values-share-and-reactivation | 1 | Passed |
| frequency-no-rescale-and-beginning-timing | 1 | Passed |
| validation-error | 3 | Passed |
| negative-growth-effect-not-a-refund | 1 | Passed |
| keyboard-mode-tabs | 1 | Passed |
| csv-export | 3 | Passed |
| detailed-png-export | 1 | Passed |
| print-pdf-headless-output | 1 | Passed |
| no-javascript-eight-static-examples | 1 | Passed |
| embed-viewport | 56 | Passed |
| embed-inactive-inputs-retain-raw-values | 1 | Passed |
| embed-default-regression | 88 | Passed |

主页面：2旧模式+3单方案收费类型+9种A/B组合，分别在320/390/768/1440px验证，共56场景；逐字段检查当前可见性、值、标签以及全部结果显示，无页面横向溢出。嵌入版同样56场景，额外验证隐藏控件禁用且原值恢复，88个嵌入工具默认计算均回归通过。

CSV逐字比对生产导出器的全部原始行、年度汇总行和顾问费表；详细PNG验证文件签名/非空；实际打印报告与Chromium PDF生成成功。头部无图形操作系统的Save as PDF对话框未自动操作，不将其宣称为已手工验证。键盘检查包含模式Home/End、无JavaScript示例details的Space/Enter；这不是完整WCAG认证。

## 本轮发现并修正的测试问题

1. 新模式使全金融分享覆盖计数264→265，启用趋势覆盖79→80；仅同步显式计数与标题，原有逐模式/终值断言保留。初次完整测试4032/4034，修正后完整4034/4034。
2. 新测试对象初始类型声明不足，修正Values标注后typecheck通过；未改生产类型。
3. 专用浏览器QA按当前实际Share your results入口定位；区分Next路由播报器与计算错误；场景间等待动态资源完成再进行真实文档导航，避免测试主动导航取消请求。最终本地失败必须为0，未忽略ERR_ABORTED。
4. 静态页面全局有13个Try these inputs（5行研究表+8个worked examples），其中7个案例初始折叠。改为对worked-example静态DOM严格计数8并用原生键盘展开检查，不以可访问树的初始可见数量代替HTML数量。
5. 沿用的库存提取器会把SVG <title>拼入网页Title；正式检查单独读取<head>首个Title并与旧输出逐页比对，真实Title变更为0。

# 9. 全站与原工作区保护

- 505个正式URL集合、遍历顺序不变。所有正式页面Title、Meta Description、Meta Robots、H1、Canonical、JSON-LD不变。
- 其他504页main HTML完全一致；Investment Fee main变化为新模式入口/说明、追加3例和批准的2段范围文案。
- 五份Sitemap、robots.txt、_headers、_redirects逐字节不变。没有新增/删除URL或主动调整日期。
- 忽略编译后bundle哈希，其他87个嵌入页面初始HTML完全一致；Investment Fee嵌入页新增模式配置。共享widget/model文件会重编译、改变哈希，因此不宣称全部JS资产字节不变。
- 原工作区1756份文件（含14报告）、已发布试点1744份文件SHA-256完全一致，分支、HEAD、Git状态均与实施前相同。
- 构建后置脚本写入的品牌扫描快照已保存到仓库外证据，并仅恢复新隔离工作区原先干净的该生成文件；用户工作区未执行恢复或清理。

# 10. 实际文件清单

| File | Purpose |
|---|---|
| `src/lib/calculators/evergreen.ts` | 追加第三模式，旧函数不动 |
| `src/lib/investment-fee-planning.ts` | 新独立模型与明细 |
| `src/lib/investment-fee-planning-inputs.ts` | 27字段与可见性 |
| `src/lib/expansion-field-visibility.ts` | 仅plan_*委托 |
| `src/lib/progressive-inputs.ts` | 仅planning输入分组 |
| `src/lib/result-trend.ts` | 仅planning列适配 |
| `src/lib/calculator-scope.ts` | 仅planning范围说明 |
| `src/lib/investment-fee-planning-content.json` | 追加3个新案例 |
| `src/lib/guides.ts` | 只导入并追加案例 |
| `src/lib/calculator-comparison-notes.json` | 仅两段Investment Fee范围说明 |
| `src/embed/index.ts` | 用户额外批准的嵌入条件字段处理 |
| `tests/investment-fee-planning.test.ts` | 34项新专项测试 |
| `tests/fixtures/investment-fee-legacy-baseline.json` | 16个审核旧场景原样基线 |
| `tests/fixtures/investment-fee-planning-reference.json` | 29项独立Decimal参考 |
| `scripts/browser-investment-fee-planning-qa.mjs` | 专用完整浏览器QA |
| `tests/financial-share-rollout.test.ts` | 分享模式覆盖数265 |
| `tests/workspace-layout.test.ts` | 趋势覆盖数80 |

新增本报告。完整可复核源码patch在下载包 investment-fee-feature.patch，包含所有新文件，不需要git add即可审阅；日志、基线、截图和结果JSON分目录保存。

# 11. Git与停止状态

当前分支：`feature/investment-fee-planning-20261203`。HEAD保持`f2ce244d7b75299875b73c8401c765d4d1974f7c`。暂存区为空。改动仅上述17个源/测试/fixture文件及本报告；没有提交、推送、合并或Cloudflare部署。原seo-optimization-v2工作区及历史报告未改。

# 12. 限制与待审核事项

- 已实现范围内没有剩余失败断言。尚未生产发布，线上网站仍为既有版本。需审核改动与报告后再单独授权Git提交/推送或部署。
- 固定假设模型不是顾问合同复刻；年度扣费与真实每日基金费用/季度顾问账单可能有差异。固定费用仅从资产支付；混合收费、外部现金、最低/封顶费留待未来需求评估。
- 单一收益假设不反映资产配置差异、服务价值、市场波动、税或通胀；不得称为投资保证或同行准确性胜出。
- 没有Lighthouse/CrUX新分数、Google收录、排名或流量提升数据；受控浏览器回归不代表线上真实用户Core Web Vitals通过。
- 本轮使用新专用QA覆盖现有模式与新增模式，不宣称旧browser-evergreen-qa脚本已运行通过。

# 附录：最终Git状态

```text
 M src/embed/index.ts
 M src/lib/calculator-comparison-notes.json
 M src/lib/calculator-scope.ts
 M src/lib/calculators/evergreen.ts
 M src/lib/expansion-field-visibility.ts
 M src/lib/guides.ts
 M src/lib/progressive-inputs.ts
 M src/lib/result-trend.ts
 M tests/financial-share-rollout.test.ts
 M tests/workspace-layout.test.ts
?? INVESTMENT_FEE_FEATURE_IMPLEMENTATION_REPORT.md
?? scripts/browser-investment-fee-planning-qa.mjs
?? src/lib/investment-fee-planning-content.json
?? src/lib/investment-fee-planning-inputs.ts
?? src/lib/investment-fee-planning.ts
?? tests/fixtures/investment-fee-legacy-baseline.json
?? tests/fixtures/investment-fee-planning-reference.json
?? tests/investment-fee-planning.test.ts
```
