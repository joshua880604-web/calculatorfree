# Coast FIRE 具名竞品对比实施报告

日期：2026-12-04，北京时间。状态：本地实施与验收完成，未提交、推送、合并或部署。

## 1. 修改结果

在 Coast FIRE 工具的 Worked examples 后、Common questions 前增加具名对比表，保留 calculator-comparison-notes-heading 锚点。表格含 8 个问题维度，比较 CalculatorFree、WalletBurst 免费网页工具和 Coastyear。NerdWallet 作为参考单列，未对其尚未核实的动态字段作不支持判断。

对比覆盖目标定义、投入时点、通胀处理、延迟收入、夫妻时间线、税费、历史/Monte Carlo 检查、分享与导出。明确说明：Docs 表示同行公开方法文档；Unverified 表示尚未确认，不等于没有该功能。本轮没有对三家同行执行同参数数值排名，也没有声称本站独有、更准确或投资结果更安全。

## 2. 修改文件与范围

| 文件 | 修改范围 |
| --- | --- |
| src/lib/calculator-comparison-notes.json | 仅 coast-fire 对象；保留经典通胀与月末投入解释，明确经典模式范围，替换旧范围句，增加具名表、来源、证据边界、适用场景与限制 |
| src/lib/calculation-page-refresh.json | 仅 coast-fire.questions[0].answer；澄清经典模式与新收入模式的不同能力；问题标题、第二个问答、checkedOn 均不变 |
| src/components/CalculatorComparisonNotes.tsx | 最小可选 comparison 渲染分支；其他两工具保留原有段落路径；表格和说明直接服务端渲染 |
| tests/coast-named-comparison.test.ts | 新增 4 项测试，验证证据边界、表格可访问性、旧工具渲染保护及 FAQ 范围 |
| COAST_FIRE_NAMED_COMPARISON_IMPLEMENTATION_REPORT.md | 本报告 |

共享 CSS 文件未修改。表格局部内联布局允许单元格换行、窄屏横向滚动，并取消继承的纵向限高；未改变其他表格。手机端有明确滚动提示。表格具有 caption、列标题、行标题、可聚焦滚动区域和证据说明关联。

## 3. 两处旧说明修正

旧对比段落泛称整个工具不模拟 benefits；现在明确经典 Coast 目标不含福利现金流，而 Retirement Income Timeline 另行模拟两笔手动输入收入与月度提款。两种模式均不估算福利资格/金额，不计算税务与账户领取规则，不模拟市场波动，也不保证提款可持续。

旧 FAQ 开头称整个工具没有 benefit-start-date；新答案明确只对经典模式适用，在新收入模式填写可用于支出的年金额、币值口径和开始月份。停止月份不计入；留空继续至计划结束。福利金额与税务仍不自动估算，收入与支出的扣款不能重复计算。

首段还把 “This calculator expresses” 限定为 “Classic Coast FIRE Projection expresses”，避免把经典模式的 today’s USD 说明误套到新模式可选择的未来名义金额。

## 4. 公开来源与功能缺口

- WalletBurst guide：https://walletburst.com/tools/coast-fire-calc/
- WalletBurst 免费工具：https://tools.walletburst.com/tools/coast-fire-calc/
- Coastyear methodology：https://coastyear.com/methodology
- NerdWallet Coast FIRE：https://www.nerdwallet.com/investing/calculators/coast-fire-calculator

来源核验沿用当日已审核方案中的官方页面；没有把别家的评价作为同行功能证据，没有把付费表格与免费网页工具混比。同行公式与功能表述的范围见原方案来源台账；公开文案没有把未复现的文档能力称为已实测。

本站的边界同样公开：共同退休时间线、最多两笔收入，没有该 Coast 工具内的历史/Monte Carlo 分析、独立伴侣退休日期、福利资格/金额和自动税务计算。本轮只实施文案与展示，不开发这些新能力。

## 5. 计算与共享文件保护

1,766 个原跟踪文件逐个 SHA256 比较，只有上表中的 3 个生产文件变化。比较数据另两个对象逐项一致；问答数据除指定答案之外结构级完全一致。

181 个模型、379 个模式的完整定义（含计算函数文本）、字段、默认值及原始 typed Result 与基线严格深度相等。636 个原有案例重新计算，完整结果及 23,287 行原计算明细严格一致；原始预设链接和真实分享解析恢复结果一致。不依靠显示两位小数或容差判断相等。

全站指南数据只有指定的 Coast 养老金 FAQ 答案变化，其余指南和所有示例、数量、顺序均一致。原 CLS 修复、前三批内容、Investment Fee、Credit Minimum 和 Coast 收入功能保持；没有改变计算公式、默认值、expected、模式或计算器 JavaScript。

## 6. 测试结果

| 检查 | 本轮最终结果 |
| --- | --- |
| npm test | 4,085 / 4,085 通过，0 skipped，0 failed |
| npm run typecheck | 退出码 0 |
| 隔离生产构建 | 退出码 0；SITE_URL=https://www.calculatorfree.io，SITE_INDEXABLE=true，NEXT_TELEMETRY_DISABLED=1 |
| scripts/check-seo-build.py | 通过；505 页，4 子 Sitemap，36,905 个内链，3,201 个状态链接，212 条重定向 |
| scripts/check-adsense-build.mjs | 退出码 0 |
| 对比区专项浏览器 | 13 项通过；含四个视口、另两工具原渲染、禁用 JavaScript、键盘滚动与来源 |
| 完整 Coast 功能浏览器回归 | 41 项通过；含四视口、经典/新模式、全部原有示例、模式草稿、隐藏状态、分享/导出、嵌入版 |
| 505 URL HTTP | 本地生产导出全部返回 200 |
| 静态内容/SEO 与 Sitemap 比较 | 通过，详见下一节 |
| git diff --check | 退出码 0 |

视口宽度为 320、390、768、1440px。13 项对比区检查包含每种宽度的 Coast 表格与两个旧工具（共 12 场景），另加无 JavaScript 场景。完整 Coast 功能回归独立重新执行，未使用之前发布的结果代替。两套浏览器 pageerror 均为 0，本地失败请求为 0。

对比专项记录了 12 次预期 AdSense 加载器请求，均精确匹配生产 publisher ca-pub-5145325695425659 并被 abort；异常外部请求为 0。同行链接的功能信息来自已审核研究，浏览器不放行第三方请求。

已查看最终 390px 与 1440px 截图：文字换行正常，窄屏由表格自身横向滚动，页面不横向溢出；8 行内容不再受表格内部纵向限高遮挡。完整表格文字和来源在初始静态 HTML / 禁用 JavaScript 页面均可读。

### 测试过程中的已解决事项

首次隔离构建因依赖软链接超出 Turbopack 解析根停止；将依赖复制进隔离副本后完成标准生产构建，没有修改任何配置文件。一次构建日志的相对路径错误发生在命令启动前，随后在正确隔离目录执行。

缩小表格最小宽度后，768px 已能完整容纳表格，原临时检查仍强求该宽度必须滚动，因此失败。检查现依据真实 scrollWidth/clientWidth：内容溢出时严格验证键盘可滚动，内容容纳时严格验证滚动为 0。保留失败记录 browser-comparison-initial-failure.json，并完整重跑 13 项通过；未删除生产字段或放宽内容、结果和溢出断言。

## 7. 全站静态输出影响

505 个规范 URL 的集合、数量、顺序和 lastmod 全部不变；主 Sitemap 和四份子 Sitemap 字节一致。Coast 的原 lastmod 已是 2026-12-04，本轮没有虚构新日期或修改 Sitemap 生成器。

505 页 Title、Meta Description、Meta Robots、H1、Canonical 均与基线一致，使用正式 www 规范域名。全部 JSON-LD 实际输出字节/结构比对没有变化；当前 FAQ 正文更新未产生 JSON-LD 差异，没有新增 Review、AggregateRating 或排名 Schema。

仅 Coast FIRE 正文与链接集合变化，其他 504 页正文及内链保持；Robots、_headers、_redirects 不变。Coast 嵌入 HTML 字节一致。此次只做本地构建验收，不代表 Cloudflare 已上线，也不代表 Google 收录、排名或 CrUX 已改善。

## 8. Git 与停止状态

分支：feature/coast-named-comparison-20261204。
基线和当前 HEAD：6e419bedf217fb42bfa66696e0275fa84e10eb83。

本次从已发布功能的干净本地树建立独立工作分支；没有切换或修改生产分支。暂存区为空。已有其他工作树和报告保留。未执行 Git add、commit、push、merge 或 Cloudflare 部署。

最终工作区：3 个原跟踪文件修改，新增专项测试和本报告，合计 5 个交付文件。隔离构建与证据位于仓库外 ../build/site 和 ../evidence。

## 9. 未解决项与下一步

- 等待审核后再独立提交、推送和发布；目前线上仍是发布前内容。
- NerdWallet 的完整动态控件、部分同行功能仍未确认；公开文案如实标注，不推断不存在。
- 未执行同行同参数数值精度比较，不对准确性排名。
- 此后功能变更应重新核验对比文案；不要通过自动改日期制造更新。
- 共同退休时间线、两笔收入上限和风险分析属于后续独立功能议题，不在本轮自动扩展。

## 10. 完整修改差异

以下为三个生产文件的实际 git diff。新增专项测试另随下载包提供。

```diff
diff --git a/src/components/CalculatorComparisonNotes.tsx b/src/components/CalculatorComparisonNotes.tsx
index c772f76..630d47b 100644
--- a/src/components/CalculatorComparisonNotes.tsx
+++ b/src/components/CalculatorComparisonNotes.tsx
@@ -3,6 +3,7 @@ import notesByCalculator from '@/lib/calculator-comparison-notes.json';
 export default function CalculatorComparisonNotes({ id }: { id: string }) {
   const notes = notesByCalculator[id as keyof typeof notesByCalculator];
   if (!notes) return null;
+  const comparison = 'comparison' in notes ? notes.comparison : undefined;

   return (
     <section
@@ -11,9 +12,32 @@ export default function CalculatorComparisonNotes({ id }: { id: string }) {
     >
       <h2 id="calculator-comparison-notes-heading">{notes.heading}</h2>
       {notes.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
+      {comparison && <>
+        <p>{comparison.introduction}</p>
+        <p>On smaller screens, scroll the table horizontally to compare all columns.</p>
+        <div className="table-scroll" style={{ maxHeight: 'none' }} role="region" tabIndex={0} aria-labelledby="calculator-comparison-caption" aria-describedby="calculator-comparison-evidence">
+          <table style={{ whiteSpace: 'normal', tableLayout: 'fixed', minWidth: '42rem' }}>
+            <caption id="calculator-comparison-caption">{comparison.caption}</caption>
+            <thead><tr>{comparison.headers.map(header => <th scope="col" key={header} style={{ textAlign: 'left' }}>{header}</th>)}</tr></thead>
+            <tbody>{comparison.rows.map(([feature, ...cells]) => <tr key={feature}>
+              <th scope="row" style={{ textAlign: 'left', verticalAlign: 'top' }}>{feature}</th>
+              {cells.map((cell, index) => <td key={index} style={{ textAlign: 'left', verticalAlign: 'top' }}>{cell}</td>)}
+            </tr>)}</tbody>
+          </table>
+        </div>
+        <p id="calculator-comparison-evidence">{comparison.evidenceNote}</p>
+      </>}
       {notes.sources.map(source => (
         <p key={source.href}><a href={source.href}>{source.label}</a></p>
       ))}
+      {comparison && <>
+        <h3>{comparison.reference.heading}</h3>
+        <p><a href={comparison.reference.href}>{comparison.reference.label}</a> {comparison.reference.text}</p>
+        {comparison.sections.map(section => <section key={section.heading}>
+          <h3>{section.heading}</h3><p>{section.text}</p>
+          {'link' in section && section.link && <p><a href={section.link.href}>{section.link.label}</a></p>}
+        </section>)}
+      </>}
     </section>
   );
 }
diff --git a/src/lib/calculation-page-refresh.json b/src/lib/calculation-page-refresh.json
index 0bccd04..c5d0d3a 100644
--- a/src/lib/calculation-page-refresh.json
+++ b/src/lib/calculation-page-refresh.json
@@ -42,7 +42,7 @@
     "questions": [
       {
         "question": "How should I handle a pension that starts after my Coast FIRE retirement date?",
-        "answer": "The calculator has no benefit-start-date or pension engine. Subtracting delayed income from every retirement year would understate the earlier portfolio-funded gap. Review the years before and after benefits begin separately, including taxes and inflation. The linked planning guide provides a limited same-start-date budget worksheet, not a benefit estimate."
+        "answer": "Classic Coast FIRE Projection does not model pension or Social Security cash flows. In Retirement Income Timeline, enter the annual amount available for spending, its dollar basis, and the first month it becomes available. The model counts it only while active, preserving any gap before payments begin. A stop month is excluded; a blank stop month continues through the plan. Benefit eligibility, benefit amounts and taxes are not estimated. Match your income and spending treatment so the same deduction is not counted twice."
       },
       {
         "question": "Does a Coast FIRE plan for couples model two retirement ages?",
diff --git a/src/lib/calculator-comparison-notes.json b/src/lib/calculator-comparison-notes.json
index 318d622..9e25417 100644
--- a/src/lib/calculator-comparison-notes.json
+++ b/src/lib/calculator-comparison-notes.json
@@ -23,12 +23,110 @@
     "sources": []
   },
   "coast-fire": {
-    "heading": "Compare Coast FIRE assumptions before comparing numbers",
+    "heading": "Compare Coast FIRE calculators by the question you need to answer",
     "paragraphs": [
-      "This calculator expresses money in today’s USD and adjusts the assumed nominal return using (1 + return) / (1 + inflation) − 1. With a 7% nominal return and 2.5% inflation assumption, the real annual rate is about 4.39024%. Simple subtraction would give 4.5%, so the two methods need not produce the same target.",
+      "Classic Coast FIRE Projection expresses money in today’s USD and adjusts the assumed nominal return using (1 + return) / (1 + inflation) − 1. With a 7% nominal return and 2.5% inflation assumption, the real annual rate is about 4.39024%. Simple subtraction would give 4.5%, so the two methods need not produce the same target.",
       "Monthly investments arrive at month end and maintain their purchasing power. On the modeled path, they stop after the first whole month that reaches the Coast threshold. If you meet the threshold today, no future contributions are used; if you do not reach it by your target age, the result says so.",
-      "Reaching Coast FIRE does not fund living costs before retirement or establish that withdrawals are sustainable. This is a constant-return model; taxes, market volatility, account-access rules and benefits are not simulated."
+      "Reaching the classic Coast threshold does not fund living costs before retirement. Classic Coast FIRE Projection does not include benefit cash flows. Retirement Income Timeline separately models two manually entered income streams and monthly withdrawals through your chosen end month. Neither mode estimates benefit eligibility or amounts, calculates taxes or account-access rules, simulates market volatility, or guarantees sustainable retirement income."
     ],
-    "sources": []
+    "sources": [
+      {
+        "href": "https://walletburst.com/tools/coast-fire-calc/",
+        "label": "WalletBurst: Coast FIRE guide"
+      },
+      {
+        "href": "https://tools.walletburst.com/tools/coast-fire-calc/",
+        "label": "WalletBurst: free web calculator"
+      },
+      {
+        "href": "https://coastyear.com/methodology",
+        "label": "Coastyear: methodology"
+      }
+    ],
+    "comparison": {
+      "introduction": "Different calculators can use different retirement targets, return assumptions, and cash-flow timing. Match those choices before comparing a number. A lower target does not show that a plan is safer.",
+      "caption": "Coast FIRE calculator features and documented assumptions reviewed December 4, 2026",
+      "headers": [
+        "Question or feature",
+        "CalculatorFree",
+        "WalletBurst free web calculator",
+        "Coastyear"
+      ],
+      "rows": [
+        [
+          "What does the target represent?",
+          "Classic withdrawal-rate target, or a separate finite-horizon income model",
+          "Guide describes a spending/withdrawal-rate target",
+          "Docs: a different withdrawal-rate-calibrated target"
+        ],
+        [
+          "When are contributions modeled?",
+          "Month end; stop after the first modeled monthly crossing",
+          "Monthly input; stopping behavior unverified",
+          "Docs: year end"
+        ],
+        [
+          "How is inflation handled?",
+          "Exact nominal-to-real ratio",
+          "Guide describes subtracting inflation from return",
+          "Docs: exact conversion and real/nominal input switch"
+        ],
+        [
+          "Can income start later?",
+          "Income Timeline: two manually entered streams, with start/stop months",
+          "Unverified",
+          "Docs: income start/stop ages"
+        ],
+        [
+          "How are couples handled?",
+          "Separate assets and deposits; one shared retirement date",
+          "Unverified",
+          "Docs: separate partner ages"
+        ],
+        [
+          "Are taxes and fees calculated?",
+          "Enter after-fee returns; no automatic withdrawal-tax calculation",
+          "Unverified",
+          "Docs: fee and flat withdrawal-tax inputs"
+        ],
+        [
+          "Are historical or Monte Carlo checks included?",
+          "Not in this Coast FIRE tool",
+          "Unverified",
+          "Documented; results not reproduced in this review"
+        ],
+        [
+          "Can I keep or share the result?",
+          "Parameter links, CSV and PNG; classic-mode A/B comparison",
+          "Unverified",
+          "Share/Save controls visible; restore behavior unverified"
+        ]
+      ],
+      "evidenceNote": "Feature review: December 4, 2026. “Docs” identifies a published method; “Unverified” means we could not confirm that capability, not that it is unavailable. This review does not rank numerical accuracy.",
+      "reference": {
+        "heading": "NerdWallet reference",
+        "href": "https://www.nerdwallet.com/investing/calculators/coast-fire-calculator",
+        "label": "NerdWallet’s Coast FIRE page",
+        "text": "provides editorial guidance on spending and expected-return inputs. Its complete interactive field set was not verified here, so we have not assigned unsupported-feature labels to it."
+      },
+      "sections": [
+        {
+          "heading": "Where CalculatorFree may fit your plan",
+          "text": "Use Coast FIRE Projection for a classic withdrawal-rate target. Use Retirement Income Timeline when you want to enter when pension or Social Security cash becomes available, distinguish plan-start dollars from future nominal amounts, and inspect monthly funding gaps through a chosen end month. Income is entered by you; eligibility, benefit amounts and taxes are not estimated.",
+          "link": {
+            "href": "#worked-examples",
+            "label": "See the delayed-income worked example"
+          }
+        },
+        {
+          "heading": "Where this tool is limited",
+          "text": "Both modes use a shared household retirement timeline. The income mode accepts two streams and does not model different retirement dates, survivor benefits or market-risk probabilities. Its finite-period funding target differs from a classic withdrawal-rate target. For plans needing additional phases or risk checks, review other tools’ documented scope and assumptions before using their results."
+        },
+        {
+          "heading": "What to match before comparing results",
+          "text": "Match the currency and purchasing-power date, contribution amount and timing, inflation, return before/after fees, retirement horizon, income dates, and ending reserve. Check whether the target uses a withdrawal rate or discounted spending gaps. Do not compare our finite-horizon target directly with a differently defined target and call the smaller figure “better.”"
+        }
+      ]
+    }
   }
 }
```
