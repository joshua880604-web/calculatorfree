# CalculatorFree Coast FIRE 退休收入时间线实施报告

日期：2026-12-04，北京时间。状态：开发与本地验收完成，等待人工审核；未提交、推送、合并或部署。

## 1. 完成结果

在现有 `/coast-fire-calculator` 增加独立的 **Retirement Income Timeline** 模式，ID 为 `coast-income`。支持最多两笔用户确认的养老金、Social Security 或其他定期收入，按实际月份开始和停止；支持今日购买力与开始月名义金额、固定名义支付与随假设通胀调整、不同的退休前后收益率，以及规划末保留资产。

原 **Coast FIRE Projection**（`coast`）仍是默认模式，原公式、默认值、4 个工作示例、3 个情景预设、A/B、分享和结果保持。没有增加新页面或更改 URL，也没有把高级模式包装成 SSA 福利估算或退休安全保证。

完整测试 **4,081/4,081** 通过，0 跳过；typecheck、隔离生产构建、SEO 和 AdSense 检查通过。主浏览器脚本从头完成 **41 项**，另完成 **6 项**嵌入隐藏状态/视口与截图检查，共 47 项。24 组数学场景的 **15,204 行**明细通过独立高精度核验。

## 2. 分支和保护基线

- 实施前实际确认 GitHub 生产分支 `static-preview-20261021` 的 SHA 为 `4f491aabc639d3749459a64822849923dec5e1ac`。
- 新建独立工作树：`/workspace/work/coast-income-implementation-20261204/site/../site`。
- 当前分支：`feature/coast-income-timeline-20261204`；HEAD 仍为上述生产基线，没有创建新 Commit。
- 新分支未设置生产分支为推送上游。原信用卡工作树仍在 `feature/credit-minimum-comparison-20261203`，HEAD 为 `afbb6973e490fbe7c783d61c227c400c5b26f006`，未改动。
- 本轮仅只读 fetch/核对远程，没有推送或改动 Cloudflare；历史工作区和报告均保留。

## 3. 公式和金额边界

这是有限规划期的现金流资金需求，区别于经典的“年度预算 ÷ 提款率”。没有收入时也不强求两个模型返回相同金额。

月份使用严格 YYYY-MM 和整数月索引，不依赖本地时区或自动变化的当前日期。计划月为 0，退休开始为 R，结束前为 T；支出发生于 R 至 T−1。开始月收入包含，停止月排除。积累投入在月末，退休提款在月初，提款后的余额再增长。

实际月增长因子为 `((1+名义年回报)/(1+年通胀))^(1/12)`；退休前后分别使用各自输入。预算、资产、储备和输出统一为计划开始月的 USD 购买力。每笔收入先按其输入币值和通胀选择换算，再只在活跃月份抵扣预算；超出当月预算的收入不自动投资，也不预付未来支出。

退休月提款需求 `W_t=max(0,月预算−活跃收入)`，末期所需资产 `Q_T=末期储备`，反向计算 `Q_t=W_t+Q_(t+1)/退休实际月增长`。今日所需资产为 `Q_R/退休前实际月增长^R`。仅在首次整月达到门槛后停止投入，不在未达到时虚构未来 Coast 日期。

实际退休路径从真实积累余额开始；资金不足时记录未满足支出，不允许负组合余额继续增长。零资产需求不除零计算进度。已达标、未达标、仅退休时达标、规划末储备不足分别处理；差一分钱不能四舍五入成已达标。

## 4. 已实现的输入和界面

共 27 个状态字段：13 个计划/资产/预算/假设字段，以及两笔收入各 7 个字段。两笔收入初始均关闭，金额为 0，不替用户假定福利资格或给出通用 SS 数字。夫妻采用一个共同退休月份和预算，可分别输入资产、月投入和两笔收入时点。

主站和嵌入共享 `coastIncomeFieldVisible`；关闭收入或隐藏伴侣输入只停止验证/计算，不销毁原始草稿。正式分享解析器保存所有声明字段，计划日期不会在重新打开链接时自动漂移。主站和嵌入切换模式均保留各自草稿，reset 仍遵循原有默认恢复方式。

新模式有独立的年月图表、退休/收入事件、积累表、退休提款表和结果范围说明。保留现有样式，未修改 CSS。原 A/B 仅用于经典模式，避免把经典指标套在新模型上。新增两条静态可抓取工作示例；原四条示例的标题、数值、expected、顺序和原文均保留。

## 5. 实际修改文件

- `scripts/build-embeds.mts`
- `src/components/CalculatorClient.tsx`
- `src/embed/index.ts`
- `src/lib/calculate-mode.ts`
- `src/lib/calculator-scope.ts`
- `src/lib/calculators/coast-fire.ts`
- `src/lib/coast-fire-content.json`
- `src/lib/embed-context.ts`
- `src/lib/result-trend.ts`
- `src/lib/seo.ts`
- `src/lib/share-formats.ts`
- `src/lib/summary-png.ts`
- `src/lib/types.ts`
- `src/lib/workspace-layout.ts`
- `tests/seo.test.ts`
- `tests/workspace-layout.test.ts`
- `src/components/CoastIncomePlan.tsx`（新增）
- `src/lib/calculators/coast-income.ts`（新增）
- `src/lib/coast-income-inputs.ts`（新增）
- `tests/coast-income.test.ts`（新增）
- `tests/fixtures/coast-income-reference.json`（新增）

另新增本实施报告 `COAST_FIRE_INCOME_IMPLEMENTATION_REPORT.md`，共 16 个已跟踪修改、5 个新增实现/测试文件，加报告合计 22 个待审核文件。

最小公共支持的必要性：Field.type 增加 month 及严格验证；`calculator-scope.ts` 区分新旧资金目标；`summary-png.ts` 为新模式避免旧 Coast 的年龄/提款率摘要；`share-formats.ts` 仅给新模型表格增加币值与时点前言。对所有旧模式，CSV、TSV、Markdown 和 PNG 摘要数据均做精确前后比较，没有变化。

`seo.ts` 仅使用既有 `recordWordingUpdate` 记录 Coast 页面本次真实更新日期，不修改通用 Sitemap 算法；`tests/seo.test.ts` 同步这一日期，保留全部断言。全站图表测试增加新模式列名和第 81 条曲线的预期，仍检查端点精确一致及既有采样上限，没有跳过或删除原测试。

## 6. 计算结果独立验证

使用规格阶段已保存的 70 位 Decimal 算例，而非拿本次实现重新生成 expected。逐项比较 24 个场景的完整输入、指标、首次达标/月缺口状态及所有积累/退休行；同时检查独立折现求和与正向资金守恒。

| 场景 | 退休起始资产需求 | 今日所需资产 | 首次停止投入的月偏移 | 核验 |
| --- | --- | --- | --- | --- |
| C01_no_income_zero_real | $1,750,000.00 | $1,750,000.00 | 未达到 | 通过 |
| C02_delayed_ss_zero_real | $1,078,000.00 | $1,078,000.00 | 未达到 | 通过 |
| C03_ss_from_retirement | $910,000.00 | $910,000.00 | 未达到 | 通过 |
| C04_pension_then_ss | $658,000.00 | $658,000.00 | 未达到 | 通过 |
| C05_temporary_income | $1,510,000.00 | $1,510,000.00 | 未达到 | 通过 |
| C06_unused_surplus | $0.00 | $0.00 | 0 | 通过 |
| C07_fixed_nominal_income | $873,210.31 | $298,277.88 | 212 | 通过 |
| C08_inflation_linked_income | $770,109.90 | $263,060.05 | 146 | 通过 |
| C09_start_nominal_income | $995,852.48 | $340,170.93 | 未达到 | 通过 |
| C10_terminal_reserve | $813,133.80 | $277,756.49 | 172 | 通过 |
| C11_negative_real_returns | $1,486,712.76 | $2,427,299.36 | 未达到 | 通过 |
| C12_already_funded | $770,109.90 | $263,060.05 | 0 | 通过 |
| C13_never_funded | $770,109.90 | $263,060.05 | 未达到 | 通过 |
| C14_only_at_retirement | $24,000.00 | $24,000.00 | 12 | 通过 |
| C15_month_boundary_start | $1,000.00 | $1,000.00 | 未达到 | 通过 |
| C16_month_boundary_stop | $11,000.00 | $11,000.00 | 未达到 | 通过 |
| C17_disabled_draft | $1,183,384.17 | $404,229.45 | 未达到 | 通过 |
| C18_already_receiving_today_basis | $965,716.04 | $329,876.70 | 290 | 通过 |
| C19_before_retirement_only | $1,183,384.17 | $404,229.45 | 未达到 | 通过 |
| C20_zero_amount_enabled | $1,183,384.17 | $404,229.45 | 未达到 | 通过 |
| C21_deflation | $499,994.52 | $71,655.69 | 0 | 通过 |
| C22_fully_covered_with_reserve | $8,604.78 | $2,939.29 | 0 | 通过 |
| C23_real_zero_nonzero_inflation | $1,078,000.00 | $1,078,000.00 | 未达到 | 通过 |
| C24_couple_combined_once_reference | $770,109.90 | $263,060.05 | 0 | 通过 |

总计检查 15,204 行。普通浮点实现相对独立高精度值的最大绝对金额误差为 **9.57399606705e-07 美元**，在规定的 1e-6 美元绝对或 1e-10 相对误差界内；这只用于新模型的数值交叉验证，不能用于掩盖旧模型变化。所有旧 Result 用严格深度比较。

可手算桥接：35 年、每年 $50,000，前 7 年无其他收入，之后每年 $24,000，零回报/通胀及末期储备，目标为 $350,000+$728,000=$1,078,000；若错误地从退休首月就扣收入会少计 $168,000。一个月边界案例为 $1,000，反向停止收入边界为 $11,000。

规格中的“两笔收入上限”由固定的两套声明字段保证，不新增第三笔动态表格；分享解析器不接受未声明字段作为计算输入。错误年月、先后顺序、负金额、超上限、未知选择、过去开始但填未来名义金额及极端数值精度场景均有拒绝/保护测试。

## 7. 全站和原功能保护

- **181 个原计算器、378 个原模式**：定义、字段、公式函数、默认值及默认完整 Result（或原有错误结果）严格一致。
- 经典 Coast 的 **12 组完整记录**：指标、rows、additionalTables、notes、趋势、格式化结果、分享链接及恢复值严格一致。
- 原四条 Coast 示例和三条情景预设保留；其他计算器聚合正文数据严格一致。
- 所有旧模式 CSV、TSV、Markdown 表格、结果导出数据及摘要 PNG 数据精确一致。
- 505 页静态 HTML：Title、Meta Description、H1、Canonical 和 JSON-LD 均与已发布基线一致；只 Coast 工具页正文及其新增预设链接发生变化。
- Guides CLS 修复、前几批内容和信用卡比较功能均位于保留的生产基线；未更改对应源码与数据。

## 8. Sitemap 和技术 SEO

505 个正式 URL 的集合和顺序完全一致；主 Sitemap 的四个子 Sitemap 引用、Robots、Cloudflare `_headers` 和重定向文件字节一致。只有以下 lastmod 改变：

| URL | 修改前 | 修改后 |
| --- | --- | --- |
| https://www.calculatorfree.io/coast-fire-calculator | 2026-12-03 | 2026-12-04 |

没有手改生成后的 XML，其他 lastmod 不变。SEO 构建检查通过 505 页、4 子 Sitemap、36,904 次站内链接、3,201 个计算状态链接和 212 条跳转规则；本地生产导出服务器的 505 个规范 URL 全部实际 HEAD 200。这是本地构建检查，不是 Cloudflare 已发布或 Google 已收录证明。

## 9. 浏览器和导出验收

主脚本真实从头跑到结尾，退出码 0，共 41 项：

- 320/390/768/1440 四宽度 × 经典、新无收入、延迟收入、固定名义支付、夫妻和未达标六类，共 **24 个视口场景**，完整指标/可见输入正确，无页面横向溢出。
- 关闭收入和隐藏伴侣的分享原始值保留、开关恢复、主站模式草稿回放；全部 **6 条静态示例预设**正常。
- 键盘模式切换、年月输入、Enter 提交、错误结果清除及错误区域聚焦。
- 直接下载退休表 CSV、分享面板 CSV、摘要 PNG、详细 PNG 均实际生成文件；CSV 包含计划月 USD、提款/投入时点和终止月范围。两种 PNG 已读取检查，没有经典年龄 NaN 或错误提款率说明。
- 经典 A/B 手机分页、两条独立恢复链接，以及桌面两方案同时可见正常。
- **6 个嵌入场景**：经典、新无收入、双收入、隐藏草稿、夫妻、无效年月及 reset；真实模型指标正确。
- 禁用 JavaScript 时仍可读取新增示例、$1,078,000 案例、公式范围及两条新预设链接。

另有 6 项补充检查通过：嵌入关闭/恢复收入并跨模式保留草稿，嵌入四个视口无页面溢出，以及主站手机/桌面截图检查。

主脚本记录 **34 次**预期 AdSense 加载器请求，均在 Playwright 中 abort。精确 URL 为 `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145325695425659`，与生产源码 publisher 一致；未放行任何外部请求。异常外部请求 0、本地请求失败 0、pageerror 0。AdSense 构建检查另核对 596 份 HTML、88 个无广告嵌入页及错误页广告范围。

## 10. 完整测试结果与过程

| 检查 | 最终结果 | 日志 |
| --- | --- | --- |
| npm test | 4,081/4,081，0 失败/跳过 | npm-test.log |
| npm run typecheck | 退出码 0 | typecheck.log |
| 完整生产 build | 退出码 0，88 embed，静态域名检查通过 | build.log |
| SEO build check | 通过 | seo-check.log |
| AdSense build check | 通过 | adsense-check.log |
| 原 181 模型/378 模式、旧导出保护 | 严格一致 | protection-result.json |
| 新 24 场景/15,204 行 | 通过独立交叉验证 | full-oracle-result.json |
| 主浏览器 QA | 41 项，退出码 0 | browser-qa.json |
| 补充嵌入/视口检查 | 6 项，退出码 0 | browser-supplement.json |
| 本地 505 URL HTTP | 全部 200 | http-505.json |
| 全站静态/日期差异 | 仅批准范围 | static-impact.json |
| git diff --check | 退出码 0 | git-diff-check.log |

构建位于仓库外 `/workspace/work/coast-income-implementation-20261204/site/../build/site`，使用正式域名、SITE_INDEXABLE=true 和关闭遥测。构建后置脚本没有写开发工作树。首次隔离构建因 node_modules 链接超出 Turbopack 项目根而失败，改成隔离副本内的真实依赖目录后按原命令构建通过，未修改 Next/部署配置。

早期测试发现的日期登记和新图表识别已按真实新增内容修正；新图表继续使用原采样逻辑。浏览器脚本编写中修复了等待 React 状态、唯一错误定位及手机/桌面 A/B 布局定位，最终从头完整执行，未跳过失败步骤。失败记录保留在证据中，不把部分通过当最终通过。

## 11. 未解决问题和范围限制

没有已知阻断本次开发验收的失败，但以下功能本就未实现：自动 SSA 福利/税务估算、配偶/遗属规则、双人独立退休时点、投资随机/历史风险、跨国养老金及新模式 A/B。这些不能从现有确定性结果推断。

恒定回报与通胀、收入精确按输入生效、月初提款都是模型假设；终止月份不是寿命预测。用户必须核对福利币值、到账日期和收支税费范围。数值极端场景会拒绝超出支持精度的输入。

未部署到 Cloudflare，未进行新模式生产站实测。此前环境 Chromium 直接访问生产站的证书信任限制没有在本轮修复，也未绕过 TLS。本次本地浏览器/构建结果不等于 Google CrUX、Google 收录、排名或全站 Core Web Vitals 结论。

## 12. Git diff 与停止状态

```text
 scripts/build-embeds.mts            |  2 +-
 src/components/CalculatorClient.tsx | 34 +++++++++-------
 src/embed/index.ts                  | 27 ++++++++++---
 src/lib/calculate-mode.ts           |  6 +++
 src/lib/calculator-scope.ts         |  2 +
 src/lib/calculators/coast-fire.ts   |  3 +-
 src/lib/coast-fire-content.json     | 78 ++++++++++++++++++++++++++++++++++++-
 src/lib/embed-context.ts            |  2 +
 src/lib/result-trend.ts             | 10 ++++-
 src/lib/seo.ts                      |  3 ++
 src/lib/share-formats.ts            |  8 ++--
 src/lib/summary-png.ts              |  9 +++++
 src/lib/types.ts                    |  2 +-
 src/lib/workspace-layout.ts         |  1 +
 tests/seo.test.ts                   |  3 ++
 tests/workspace-layout.test.ts      |  4 +-
 16 files changed, 163 insertions(+), 31 deletions(-)
```

以上 git diff --stat 只含已跟踪修改；新增的模型、组件、辅助函数、测试、fixture 和本报告另列在第 5 节。下载包包含已跟踪 patch 和新文件副本，以便完整审核。

当前 HEAD 仍为 `4f491aabc639d3749459a64822849923dec5e1ac`，暂存区为空。所有更改保留为未提交状态。未执行 Git add、commit、push、merge 或部署。完成后暂停，等待人工审核；不会自动推进下一功能或发布。
