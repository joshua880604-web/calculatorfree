# CalculatorFree 信用卡最低还款比较实施报告

2026-12-03（北京时间）。状态：实现与本地生产构建验证完成，待人工审核；未提交、推送、合并或部署。

## 1. 完成的功能

F0：在原 Minimum Payment & Payoff Cost 结果中加入 Explore this fixed monthly payment，携带当前余额、APR和完整精度首付款进入现有固定月付工具。编辑输入后旧结果与链接立即失效。

F1：新增 Compare Payment Strategies 独立模式，在当前输入下比较 Minimum only、Minimum plus extra、Fixed monthly payment。原 minimum 仍是第一及默认模式，六个默认值、原计算函数和四个工作示例均不变。

新增模式默认 Match first payment，匹配最低额加extra的首期实际付款；也可手动输入固定总月付。隐藏的手动金额在分享和模式切换后保留。固定extra不等于固定总月付，不宣传全程同预算或保证节省。

这是静态网站功能：生产构建仍为Next.js静态导出out，计算在浏览器通过既有延迟加载模块完成，没有新增后台、数据库、外部计算API或页面URL。

## 2. 分支与基线

只读确认GitHub生产分支仍为a0152cff33999fbbfe4864aad2c29d89f3b96a34，从该提交创建独立工作树：

- 目录：`/workspace/work/credit-minimum-comparison-implementation-20261203/site/../site`
- 分支：`feature/credit-minimum-comparison-20261203`
- HEAD：`a0152cff33999fbbfe4864aad2c29d89f3b96a34`，本轮未创建提交。
- 与此前39a06a6b300c5fc2586758aa786890dae67ba93e的源码树一致。
- 原Investment Fee开发工作区仍干净，1752个文件与保存的原始哈希一致。

## 3. 文件修改范围

| 文件 | 处理 |
| --- | --- |
| `scripts/browser-credit-minimum-comparison-qa.mjs` | 新增 |
| `src/components/CalculatorClient.tsx` | 修改 |
| `src/components/CreditMinimumComparison.tsx` | 新增 |
| `src/embed/index.ts` | 修改 |
| `src/lib/calculators/credit-card-minimum-payment.ts` | 修改 |
| `src/lib/credit-minimum-comparison-contract.ts` | 新增 |
| `src/lib/credit-minimum-comparison-inputs.ts` | 新增 |
| `src/lib/credit-minimum-comparison.ts` | 新增 |
| `src/lib/credit-minimum-handoff.ts` | 新增 |
| `src/lib/expansion-field-visibility.ts` | 修改 |
| `src/lib/mode-navigation.ts` | 修改 |
| `src/lib/result-context.ts` | 修改 |
| `tests/credit-minimum-comparison.test.ts` | 新增 |
| `tests/priority-two.test.ts` | 修改 |

共14个源码/测试文件：7个已有文件修改，7个新文件；另新增本实施报告。完整可审查补丁在ZIP的evidence/source-changes.patch，包含尚未暂存的新文件内容。

唯一超出开发规格文件表的文件是tests/priority-two.test.ts。原因：旧测试要求该工具的所有模式均有annualRows和曲线，新三行策略摘要按规格不应生成它们。原minimum的年表和曲线断言完整保留；新模式单独增加三行摘要、无annualRows、无错误趋势图断言。此前已在执行中说明该测试维护，不涉及额外生产文件。

没有修改共享CSS、其他计算器模型、公式、默认值、预期结果、JSON内容、URL或SEO配置。所有355个已有跟踪JSON文件字节级不变。

## 4. 计算与错误状态

三条路径直接复用既有minimumPaymentPlan及固定月付duration/loanResult。固定模型保留APR/100/12的真实运算顺序，最低额模型保留余额×APR/1200，保留内部小数精度及原始累计顺序，不为凑整而重算原结果。

| 场景 | Minimum only | Minimum plus extra | Fixed monthly payment |
| --- | --- | --- | --- |
| 5000美元、APR24%、最低2%另加利息、底额25、extra0 | 138月；利息4625.069128731746 | 同左 | 首付200；36月；利息2000.5632814214787 |
| 同上extra50，匹配首期250 | 138月；利息4625.069128731746 | 53月；利息2273.9414443917904 | 26月；利息1449.3641423448164 |
| 1200美元、APR0%、底额25、extra25 | 48月；0利息 | 24月；0利息 | 24月；0利息 |
| 首期最低200、手动固定199.99 | 正常 | 正常 | 标明低于模型最低额，不编造可用结果 |
| 5000美元、APR24%、最低1%不另加利息、extra60 | 不降低本金 | 171月 | 匹配110；122月 |
| 余额10、APR24%、手动固定250 | 一期实际10.2 | 一期实际10.2 | 一期实际10.2，不当作实际支付250 |
| 零余额 | 0付款、0利息 | 0付款、0利息 | 仅新模式明确为0；旧fixed零余额报错保持不变 |
| 零APR、5000余额、底额1、固定1 | 超1200月 | 超1200月 | 新比较也标超限；原fixed仍可计算5000期 |

本轮发现并修复新组合模型的期限边界：极小额付款下，既有引擎可能在解析期限1200.01月时按其原余额阈值终止于1200行。比较上限改为按实际明细行数判断，并保持原引擎12000期内部边界不变；单元及主站/embed专项浏览器均验证完整原始结果一致。

每条路径独立标识ready、zero-balance、non-amortizing、below-minimum、limit-exceeded。失败不用0替代结果，没有虚构清偿日期或节省。固定付款逐期核对模型最低额，浮点比较保护不能接受真实一美分不足。

极大金额保留原引擎浮点尾款：1e9余额、100%APR/最低比例、匹配首付款1083333333.3333333时，原函数实际返回两期；没有把它改为纸面推导的一期。新本金边界为0或至少0.01美元，仅作用于新模式。

## 5. 旧功能保护

- 181个旧计算器、377个旧模式的字段、默认值、公式、说明和计算函数文本逐项一致。
- 377个模式各自默认输入下的完整Result全部深度相同，包括metrics、完整rows、annualRows、additionalTables、chart、notes及displayValue等实际存在字段。
- 15个保存的信用卡旧结果/错误状态精确一致，包含四个原工作示例、零余额、零利率、不可摊还、固定月付和期限反推。
- 新最低额路径sourceMinimum与生产helper完整对象一致；固定路径sourceResult与生产payment模式完整Result一致，非仅比较两位小数。
- 前三批内容、Guides CLS、Down Payment及已发布Investment Fee源码通过文件哈希保护保留。

证据：model-protection.json、all-old-default-results.json、source-tree-baseline.json和final-protection.json。不能把377个默认场景等同于穷举所有可能输入。

## 6. 全站与技术SEO保护

505个正式URL数量、集合及顺序不变。五份Sitemap、robots.txt、_headers、_redirects与此前生产导出逐字节相同。全部505页的Title、Meta Description、H1、Canonical、Meta Robots和JSON-LD对象均不变；旧内部链接无删除。仅目标工具正文新增模式入口及当前场景跳转，其余504页正文文本一致。

原四个工作示例及其四个预设链接在禁用JavaScript的HTML中仍可读取。原四行静态策略示例表与数据文件不变。新动态结果由浏览器计算，没有假称其为无需JS即可计算或已被Google收录的内容。

新摘要表不被误当时间序列；没有为三行策略生成annualRows或错误曲线，原模式的曲线、年表、CSV继续保留。手机横向滚动只发生在表格容器内，并提供提示。

## 7. 最终测试结果

| 检查 | 结果 | 退出码 |
| --- | --- | --- |
| npm test | 4047/4047通过；0失败、0跳过 | 0 |
| npm run typecheck | 通过 | 0 |
| 隔离副本完整生产npm run build | 通过；静态导出及后置脚本完成 | 0 |
| scripts/check-seo-build.py | 505页、4子Sitemap、36902次站内链接、3199个状态片段、212条跳转检查通过 | 0 |
| scripts/check-adsense-build.mjs | 正式publisher、加载器、88嵌入页及错误页广告门控通过 | 0 |
| browser-credit-minimum-comparison-qa.mjs | 完整执行到最终断言；180项记录全部通过 | 0 |
| 181计算器/377旧模式保护 | 完整定义及Result精确一致；15旧信用卡案例一致 | 0 |
| 505页静态输出与配置对照 | 元信息/Schema无差异、其他504页正文不变 | 0 |
| git diff --check | 通过 | 0 |

隔离生产构建目录：`/workspace/work/credit-minimum-comparison-implementation-20261203/site/../build/site`。使用SITE_URL=https://www.calculatorfree.io、SITE_INDEXABLE=true、NEXT_TELEMETRY_DISABLED=1；未修改Cloudflare环境变量。构建后置输出留在隔离副本，没有回写开发工作区。

### 浏览器完整明细

| 检查类别 | 场景/记录数 | 结果 |
| --- | --- | --- |
| viewport | 72 | 通过 |
| original-worked-example | 4 | 通过 |
| fractional-tail-limit-boundary | 2 | 通过 |
| handoff-production-parser-complete-result-and-back | 1 | 通过 |
| edited-input-clears-stale-handoff | 1 | 通过 |
| hidden-draft-share-and-mode-draft-restoration | 1 | 通过 |
| keyboard-tabs-home-end-and-enter-submit | 1 | 通过 |
| full-three-schedules-and-keyboard-collapse | 1 | 通过 |
| csv | 4 | 通过 |
| png-export | 1 | 通过 |
| print-report-and-headless-pdf | 1 | 通过 |
| embed-hidden-and-mode-drafts | 1 | 通过 |
| existing-embed-default | 88 | 通过 |
| no-js-four-old-examples-and-links | 1 | 通过 |
| network-and-browser-errors | 1 | 通过 |

72个视口场景为四宽度320/390/768/1440 × 主站与embed × 九种旧/新/错误/零余额/最终封顶场景。另逐一回放全部88个原嵌入工具默认值及指标，不只检查新工具。

分享使用生产工厂和解析器，验证完整八字段、隐藏手动值、目标fixed原始三字段及完整Result。真实浏览器完成Back、修改后旧链接失效、Home/End模式键盘导航、Enter提交、详情折叠、四张CSV逐字节对照、PNG签名、生产打印报告及Chromium PDF。原生操作系统打印保存窗口未自动操作。

### 网络与广告检测

正式AdSense请求由实际layout.tsx读取：`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145325695425659`，publisher为`ca-pub-5145325695425659`。只有完全匹配该URL的GET script请求归入expectedAdsRequests；全部外部请求仍abort，没有整域名白名单或第三方放行。

- expectedAdsRequests：46次，全部拦截。
- unexpectedExternalRequests：0。
- blockedLocalFailures：0。
- pageerror：0。
- 禁用JS场景的预期脚本拦截：5次，单独保留完整日志。

只有javaScriptEnabled=false上下文、resourceType=script、浏览器原因严格等于csp、且URL精确存在于当前HTML的script src及as=script预加载URL集合时才归入最后一类。其他CSP/资源失败仍进入失败列表，普通JS访问没有放宽。

## 8. 中途失败与处理记录

首次npm test有1项旧“全部模式都有年表”断言失败，按第3节保留旧分支并增加新模式明确断言。新测试文件最初存在TypeScript对象联合类型推断问题，显式使用Values[]修正，没有改生产数值。

隔离构建准备遇到环境工具和依赖复制问题：rsync不存在；外部node_modules符号链接不被Turbopack根目录接受；首次解引用复制使.bin入口相对路径失效。最终使用标准文件复制及隔离本地依赖，恢复本地.bin链接后，原样npm run build通过；没有修改Next配置、依赖版本或生产构建命令来绕过问题。

首轮完整浏览器执行177项后在最后网络断言失败：禁用JS的5条CSP脚本请求被误记为本地故障。第二次完整执行177项后，仍在相同断言失败，因为其中4条是HTML中as=script预加载链接，不是script src。补齐当前HTML中这两类确切脚本URL后，第三轮进行到127项时，为纳入新发现的1200行边界修复并生成新构建，主动中止该轮；因此它不计为通过。最后一轮在新的固定构建上从头执行全部场景，180项通过，不复用首轮数字冒充新结果。前两轮失败JSON、截图、日志与最终日志全部保留。

## 9. 体验、限制与发布门槛

新增内容用普通英文明确APR、USD、首期匹配及后续付款差异；不复制竞品模板文，不贬低同行，也不宣称数值更准确。没有新增品牌预设、每日计息、促销APR、多余额分配、目标期限反推额外付款或三条曲线。

实际信用卡账单可能使用日计息、不同最低额、费用及美分舍入；本功能仍是用户自定义的单余额月度估算。图片卡片只展示输入和首期指标，完整三策略清偿结果及明细需打开保存链接或导出完整表格。

本轮浏览器验证是在隔离构建的本地镜像执行；没有关闭TLS验证，也没有把它称为生产域名的浏览器验收。此前正式域名在该环境Chromium中的证书信任问题仍未在本轮解决；部署后应在可正常验证证书的浏览器复核真实生产站、Cloudflare注入与实际广告体验。没有CrUX或收录、排名增长结论。

## 10. 最终Git状态与停止

分支`feature/credit-minimum-comparison-20261203`，HEAD仍`a0152cff33999fbbfe4864aad2c29d89f3b96a34`，暂存区为空。7个原有源码/测试文件修改、7个新源码/测试文件，另有本实施报告；没有其他跟踪文件变化。完整git status、diff和文件哈希位于证据包。附件包含最后一轮的全套截图及前两轮失败截图和日志；重复的早期成功截图保留在仓库外证据目录，不重复打包。

没有git add、commit、push、merge，没有Cloudflare部署，没有更改生产分支。保留原工作区和历史报告。现停止，等待人工审核；如需可再打开本地构建预览。
