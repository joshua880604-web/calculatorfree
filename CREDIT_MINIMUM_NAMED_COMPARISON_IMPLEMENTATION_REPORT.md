# Credit Card Minimum Payment 具名竞品对比实施报告

日期：2026-12-04，北京时间。状态：本地实施与验收完成，未提交、推送、合并或部署。

## 1. 完成内容

为信用卡最低还款页增加 5 个任务与参数维度的具名对比表，比较 CalculatorFree、Dinkytown 官方最低还款页和 Calculator.net 信用卡页。保留原有三个段落与全部数值案例，不修改例子输入、期数和利息。Bankrate 的动态功能未核实，不进入公开功能表。

同一余额/APR 下的三种还款路径明确区分：最低还款、重算最低金额加固定额外金额、固定总月供。同首付款不代表同持续预算或同终身预算。同行未核实功能不显示为不支持，不宣称本站独有、更准确或投资结果更好。

新增两条可核对的同行来源和一个已有 Single Credit Card Payoff 工具入口。该工具已提供 Payoff by Deadline；本轮只增加入口，不复制引擎、不自动带入用户数据，也未改变目标工具默认模式。用户可在该工具选择期限模式。

## 2. 实际文件范围

| 文件 | 修改 |
| --- | --- |
| src/lib/calculator-comparison-notes.json | 只改 credit-card-minimum-payment 对象，原 3 段完整保留，新增表格、证据范围、来源、适用场景、限制和期限工具链接 |
| src/components/CalculatorComparisonNotes.tsx | 明确可选 comparison.reference 类型并条件渲染；复用已存在表格，其他两工具输出保持 |
| src/lib/seo.ts | 仅增加该信用卡页 2026-12-04 的真实正文更新时间记录，不改通用 Sitemap 算法 |
| scripts/check-public-brand.mjs | 对批准引用增加页面和精确字符串例外，保留全输出扫描并补强多层转义检测；保持真实构建入口执行 |
| tests/seo.test.ts | 只同步该页日期期望，保留其他日期断言 |
| tests/coast-named-comparison.test.ts | 旧段落渲染断言保留 Investment Fee；信用卡已转为具名表格，改由专项测试覆盖；Coast 原断言保留 |
| tests/credit-named-comparison.test.ts | 新增 3 项内容、静态可访问表格、证据边界和既有期限工具测试 |
| tests/public-brand-citation.test.ts | 新增 5 项品牌引用边界和真实构建入口测试 |
| CREDIT_MINIMUM_NAMED_COMPARISON_IMPLEMENTATION_REPORT.md | 本报告 |

没有修改计算器 JavaScript、公式、默认值、字段、expected、示例、URL、CSS、共享站点布局或 AdSense。模型保护检查对原跟踪文件逐个哈希，只允许上述已有文件变化；两份新增测试及报告单独列出。

## 3. 修改前文案

Compare the payment rule, not just the payoff date

Choose the minimum-payment percentage, dollar floor and whether monthly interest is added to the percentage amount. The calculator recalculates the minimum as the balance falls, then adds your selected fixed extra amount. This is different from keeping the total monthly payment fixed.

For a hypothetical $5,000 balance at 24% APR, a 2% minimum plus interest and a $25 floor, minimum-only payments take 138 months and produce $4,625.07 in modeled interest. Adding $50 above each recalculated minimum reduces that to 53 months and $2,273.94 in interest.

These examples use APR divided by twelve for monthly interest, with no new purchases, fees or rate changes. Your issuer may use daily accrual, different minimum rules and statement rounding. Match those assumptions before comparing calculators, and use your statement for the actual minimum due.

## 4. 修改后完整对比区文案

Compare credit card calculators by the payment question

Choose the minimum-payment percentage, dollar floor and whether monthly interest is added to the percentage amount. The calculator recalculates the minimum as the balance falls, then adds your selected fixed extra amount. This is different from keeping the total monthly payment fixed.

For a hypothetical $5,000 balance at 24% APR, a 2% minimum plus interest and a $25 floor, minimum-only payments take 138 months and produce $4,625.07 in modeled interest. Adding $50 above each recalculated minimum reduces that to 53 months and $2,273.94 in interest.

These examples use APR divided by twelve for monthly interest, with no new purchases, fees or rate changes. Your issuer may use daily accrual, different minimum rules and statement rounding. Match those assumptions before comparing calculators, and use your statement for the actual minimum due.

See how three payment strategies change your payoff time and interest—with adjustable minimum-payment rules and monthly schedules. A declining minimum plus a fixed extra amount is different from a fixed total monthly payment.

| Question or feature | CalculatorFree | Dinkytown minimum-payment page | Calculator.net credit-card page |
| --- | --- | --- | --- |
| Main question | Compare three payment strategies for one balance | Docs: payoff using declining minimum payments | Form: fixed-payment payoff or payment for a chosen deadline |
| Minimum-payment controls | Percentage, dollar floor and optional monthly interest | Docs: percentage with a stated $15 floor; floor editability unverified | Percentage shortcuts visible; changing-minimum behavior and floor unverified |
| Extra versus fixed total | Separate minimum-plus-extra and fixed-total paths | Other payment paths unverified | Fixed-total input visible; fixed-extra path unverified |
| Comparison detail | Full monthly schedules for supported paths | Docs describe payoff details and totals; interactive report unverified | Schedule and export behavior unverified in this review |
| Deadline calculation | Available in our separate Single Credit Card Payoff tool | Unverified | Deadline inputs visible on this page |

Feature review: December 4, 2026. Docs identifies published documentation; Form identifies visible controls. Unverified does not mean unavailable. This review does not rank numerical accuracy.

[Dinkytown: minimum-payment definitions](https://www.dinkytown.net/java/credit-card-minimum-payment-calculator.html)

[Calculator.net: credit-card calculator](https://www.calculator.net/credit-card-calculator.html)

### Where CalculatorFree may help

Use Compare Payment Strategies to view minimum-only, minimum-plus-extra and fixed-total payments with the same starting balance and APR. Match the first payment, or enter a fixed total amount. Matching the first payment does not make later payments or lifetime budgets equal.

### Scope to match before using a result

This is a monthly, single-balance estimate with no new purchases, fees, promotional rate changes or multiple APR balances. Interest uses the opening balance and APR divided by 12. Fractional cents are retained internally. Use your statement for the actual amount due.

### Need a payment for a deadline?

This is a separate tool; a percentage shortcut does not by itself establish a changing-minimum schedule.

[Single Credit Card Payoff Calculator](/single-credit-card-payoff-calculator)

## 5. 计算结果保护

181 个模型、379 个模式定义（含完整计算函数文本）、所有默认值和原始 typed Result 严格深度一致。636 个原有例子及 23,287 行明细一致，预设链接及生产解析器恢复结果一致；所有指南数据、例子数量和顺序一致，不使用显示两位小数或 expected 容差掩盖变化。

研究中保存的 6 组信用卡输入另行重放：18 条路径、1,411 行支持路径明细和完整序列化结果均精确一致，含 share 参数与恢复值。覆盖默认、extra=$50、手动固定 $250、低于最低金额、最低路径不减本金、零 APR。

关键案例的三条路径保持为：138 个月/$4,625.069128731746 利息，53 个月/$2,273.9414443917904 利息，26 个月/$1,449.3641423448164 利息。其条件为 $5,000、24% APR、2% 加利息、$25 下限，后两路径分别加 $50 与固定总付款 $250。首付款虽相同，后续付款不同。

原有 4 个页面示例及预设均保留；本轮不新增数值示例，也不改变小数舍入或模型 1,200 个月比较上限。

## 6. 精确引用例外与构建保护

原品牌扫描统一禁止 calculator.net，直接拦截本次已审核的具名来源。没有使用编码隐藏域名，也没有删除扫描或给整个域名放行。

仅允许输出路径 out/credit-card-minimum-payment-calculator.html 与其 .html.txt RSC 文件中的三个完整值：批准的 https://www.calculator.net/credit-card-calculator.html URL、指定表头 Calculator.net credit-card page、指定来源标签 Calculator.net: credit-card calculator。完整引号值及页面文本边界限制避免用 URL 前缀放行其他路径、查询或片段。

其余页面、JavaScript、JSON、XML、CSS、地图和静态文本仍按原范围扫描；不批准其他 Calculator.net URL、附加 query/fragment/子路径或裸品牌描述。多层 Unicode/hex 转义域名同样拒绝。

构建通过 finalize-static.mjs 导入扫描脚本。新增临时目录集成测试真实运行这一入口：批准引用产物通过，加入未批准文件时非零退出并记录违反文件；没有靠禁用入口取得通过。最终构建证据确认扫描 2746 份文本、0 违反。

### 已解决的检查失败

- 可选参考段落引起 JSON 联合类型推断失败，增加明确的 Comparison 类型后通过，无运行时强制断言。
- 首次构建按旧品牌禁令失败，保留日志后实施上述窄范围例外。
- 新测试发现旧模式漏检多层转义，已加强检测并保留失败日志。
- 最初脚本入口判断阻止了 finalize-static 的 import 触发扫描。补查扫描证据发现后修复，并新增真实入口正/反回归；最终标准 npm run build 实际执行扫描通过。
- 第一轮完整浏览器运行与隔离导出重建有重叠，出现临时本地 404；保留失败记录。固定最终产物后使用原脚本从头完整重跑，没有修改测试断言、生产服务器或重定向规则。

## 7. 最终测试结果

| 检查 | 最终结果 |
| --- | --- |
| npm test | 4,093/4,093 通过，0 失败、0 跳过 |
| npm run typecheck | 退出码 0 |
| 隔离完整生产构建 | 退出码 0；SITE_URL=https://www.calculatorfree.io、SITE_INDEXABLE=true、NEXT_TELEMETRY_DISABLED=1 |
| 品牌扫描 | 真正随构建执行；2,746 份文本，0 违反 |
| SEO build check | 505 页、4 子 Sitemap、36,906 个内链、3,201 个状态链接、212 条重定向，通过 |
| AdSense build check | 退出码 0 |
| 具名对比区浏览器 | 13 项通过；信用卡/Coast/Investment Fee 四视口及无 JS |
| 原完整信用卡浏览器脚本 | 180 项通过；原样执行，退出码 0 |
| 模型和示例精确保护 | 181 模型、379 模式、636 例子通过 |
| 研究中六组案例回归 | 18 条路径、1,411 行明细一致 |
| 505 URL 本地 HTTP | 全部 200 |
| git diff --check | 退出码 0 |

原浏览器脚本覆盖 320、390、768、1440px 下的主页面与嵌入版多场景、4 个原预设、隐藏值及分享恢复、键盘、固定月供跨工具跳转、各明细 CSV、PNG、打印/PDF准备、旧嵌入默认结果、无 JavaScript 和错误请求检查。没有拿之前发布的测试替代本轮结果。原生操作系统保存对话框未自动化，头部 PDF 及打印内容由原脚本检查。

对比区有 caption、行列标题、可聚焦滚动区，手机端局部横向滚动且无页面溢出。已实际查看最终 390px 和 1440px 截图；原 Coast 表格与 Investment Fee 段落通过回归。禁用 JavaScript 时所有 5 行和来源仍可读。没有增加外部脚本、图片或 iframe；测试中的生产 AdSense 请求精确识别后拦截，异常外部和本地请求、pageerror 均为 0。

## 8. 全站静态影响与五份 Sitemap

505 个 URL 的数量、集合和顺序不变。仅信用卡最低还款页的正文与内部/来源链接变化，其余 504 页正文和链接相同。505 页 Title、Description、H1、Canonical、Meta Robots 与 JSON-LD 结构均不变。

| 文件 | 前后变化 |
| --- | --- |
| sitemap.xml | 字节一致，四个子 Sitemap 引用不变 |
| sitemap-calculators.xml | 仅该信用卡 URL 的 lastmod 从 2026-12-03 到 2026-12-04 |
| sitemap-guides.xml | 字节一致 |
| sitemap-glossary.xml | 字节一致 |
| sitemap-pages.xml | 字节一致 |

Robots、_headers、_redirects 均不变；信用卡及 Coast 嵌入 HTML 字节一致。只记录真实正文更新时间，不修改来源核验或数学示例日期，不虚构专业审核。

## 9. Git 差异与停止状态

分支 feature/credit-named-comparison-20261204，基线及当前 HEAD 63d5866107293b43b50786e5e237e86ceb980cbf。当前生产版本已包含上轮 Coast 具名对比，本轮在独立工作树执行；没有切换或修改生产分支。

以下为已有跟踪文件统计，新文件另列在第 2 节。完整 patch 与新增测试随证据包提供。

```text
 scripts/check-public-brand.mjs               | 35 ++++++++++---
 src/components/CalculatorComparisonNotes.tsx | 18 +++++--
 src/lib/calculator-comparison-notes.json     | 74 +++++++++++++++++++++++++++-
 src/lib/seo.ts                               |  3 ++
 tests/coast-named-comparison.test.ts         |  4 +-
 tests/seo.test.ts                            |  3 ++
 6 files changed, 123 insertions(+), 14 deletions(-)
```

暂存区为空，未提交、推送、合并或部署。原有其他工作树及历史报告均保留。最终 Git 状态在证据包 final-git-state.json 中；仓库外构建/证据不进入提交范围。

## 10. 未解决项与边界

- Bankrate 动态表单以及部分同行交互仍未核实，不发布不支持结论，也没有同行精度排名。
- 逐日交易、多 APR、促销利率和费用模型仍属现有限制，本轮没有开发，不影响旧功能。
- 对比日期为真实文案核验日；未来同行功能变更后需重新核验。
- 验证基于本地生产构建，不等于线上已更新、Google 已收录、排名改善或真实 CrUX 通过。
- 先审核本报告，再决定独立提交、推送和发布。


## 11. 最后价值说明微调

在对比表前的 introduction 中加入以下首句，保留后一句支付规则区别说明：

See how three payment strategies change your payoff time and interest—with adjustable minimum-payment rules and monthly schedules.

避免重复，把原介绍中的 Compare the payment rule before comparing the payoff date 替换为价值说明，没有另加新段落或修改组件。相对此轮开始，网站仅一个 JSON 字符串叶节点变化；原有三个段落、对比表、来源、计算结果和日期保持。

本次重新执行 4,093 项 npm 测试、typecheck、完整隔离生产构建、品牌扫描、SEO/AdSense、505 页静态差异检查以及 13 项对比区浏览器检查，均通过。另重新计算 181 模型/379 模式/636 例子，完整结果与基线一致；新句在静态 HTML 和无 JavaScript 页面可读。

180 项完整信用卡功能浏览器检查属于此次一句微调前已完成的同一批验收，未重复运行；不将其标为本次新增运行。公式、功能代码和 UI 未改。此次日志及单叶节点校验位于 value-proposition-20261204 证据目录。未提交、未推送、未部署。
