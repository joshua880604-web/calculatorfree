# Investment Fee Named Comparison Implementation Report

日期：2026-12-04（北京时间）。本报告记录发布前最终实施和验收结果；本轮已获用户“发布”授权，实际 GitHub 合并 SHA、Cloudflare 部署和上线核验另存仓库外 release-20261204 证据，避免把本地构建等同于生产发布。

## 1 范围与基线

- 分支：feature/investment-fee-named-comparison-20261204。
- 基线生产分支：static-preview-20261021。
- 基线 SHA：b0fae313bfdf80527b57d4702e9c44628feb1a4d。
- 页面：https://www.calculatorfree.io/investment-fee-calculator。
- 依据：已交付的 Investment Fee 具名竞品研究及 proposed-investment-fee-notes.json，候选对象与实际修改深度一致。

## 2 实际修改

生产文件只有两份：

1. src/lib/calculator-comparison-notes.json：只修改 investment-fee 对象。增加六行具名对比，说明 CalculatorFree、NerdWallet 和 Dinkytown 美国版的适用任务、参数、收费顺序与证据边界；保留原有收益口径、费用影响和模型限制的含义，整理到方法说明中。
2. src/lib/seo.ts：只为 /investment-fee-calculator.html 记录 2026-12-04 正文更新时间。

测试维护：

3. tests/seo.test.ts：同步该页面日期预期，保留所有其他日期断言。
4. tests/coast-named-comparison.test.ts：原来强制 Investment Fee 只能渲染段落的旧断言已不符合获批功能；移至新测试严格验证具名表格、证据、来源及模型边界。未知工具不渲染模块的原断言保留为独立测试；Coast 的其余断言不变。
5. tests/investment-named-comparison.test.ts：三项新测试验证证据边界与精确来源、静态可访问表格与链接、收益口径开关和现有费用模型约束。
6. 本实施报告。

没有修改共享 React 组件、CSS、计算器、默认值、公式、示例数据、AdSense、Canonical、重定向或 Sitemap 生成算法。

## 3 修改前完整对象

```json
{
  "heading": "How to compare investment-fee calculators",
  "paragraphs": [
    "Fee Impact and Compare Fees use annual, year-end contributions and percentage-based fund and advisor fees. Choose Before fund fees for a gross return, or After fund fees when the entered return already includes fund expenses; those fund expenses are then not deducted again. Flexible Fee Plan uses a before-fee return and the contribution frequency and timing you select.",
    "Fees paid and the ending-balance reduction are different measures: the reduction also includes the growth those deducted fees could have earned. Do not add the two amounts together.",
    "Flexible Fee Plan adds flat annual advisor fees and up to three marginal AUM tiers. NerdWallet also describes percentage, tiered and flat annual advisor fees. Match the fee base, contribution timing and payment order before comparing results. These models exclude taxes, sales loads and trading costs. A lower modeled cost alone does not establish which investment or advisory service is better."
  ],
  "sources": [
    {
      "href": "https://www.nerdwallet.com/financial-advisors/calculators/financial-advisor-fee-calculator",
      "label": "NerdWallet: advisor fee types and calculator"
    }
  ]
}
```

## 4 修改后完整对象

```json
{
  "heading": "Compare investment-fee calculators by the costs you need to model",
  "paragraphs": [
    "Compare fund expenses and advisor fees together, see how fee quotes change your projected balance, and inspect the payment details. Flexible Fee Plan supports two options with percentage, flat annual or marginal tiered advisor fees."
  ],
  "comparison": {
    "introduction": "Choose a tool that matches your fee structure and contribution schedule. The comparison below distinguishes documented capabilities from features we could not verify.",
    "caption": "Investment-fee calculator features and assumptions reviewed December 4, 2026",
    "headers": [
      "Question or feature",
      "CalculatorFree",
      "NerdWallet advisor-fee page",
      "Dinkytown US fee-comparison page"
    ],
    "rows": [
      [
        "Fee types",
        "Percentage, flat annual, or two/three marginal advisor tiers; a separate fund expense ratio",
        "Docs: percentage, blended tiers, flat annual",
        "Docs: annual percentage fees"
      ],
      [
        "Options compared in one calculation",
        "Up to two",
        "Unverified",
        "Docs: three"
      ],
      [
        "Contribution choices",
        "Flexible Fee Plan: monthly or annual; beginning or end",
        "Docs: annual; timing unverified",
        "Docs: weekly, biweekly, monthly, quarterly, annual; beginning or end"
      ],
      [
        "Return already includes fund expenses",
        "After fund fees in Fee Impact and Compare Fees; Flexible Fee Plan requires a before-fee return",
        "Unverified",
        "Docs: before-fee return"
      ],
      [
        "Fee payment order",
        "At year end: growth, fund fee, advisor fee, then any end-of-period deposit due then",
        "Exact order unverified",
        "Exact order unverified"
      ],
      [
        "Cost explanation",
        "Flexible Fee Plan separates fund/advisor charges, balance reduction and growth effects",
        "Docs: gross/net balances, fees paid, total cost including lost growth",
        "Detailed output not verified"
      ]
    ],
    "evidenceNote": "Docs means the provider describes that capability. Unverified does not mean unavailable. Peer results were not benchmarked with matched inputs; this comparison does not rank numerical accuracy.",
    "reference": {
      "heading": "When you need information about an actual fund",
      "href": "https://www.investor.gov/financial-tools-calculators/financial-tools/mutual-fund-analyzer",
      "label": "Investor.gov’s Fund Analyzer reference",
      "text": "points to FINRA’s tool for researching fund fees and discounts. CalculatorFree uses the amounts and rates you enter; it does not look up fund disclosures."
    },
    "sections": [
      {
        "heading": "Where CalculatorFree may fit your comparison",
        "text": "Use Flexible Fee Plan to compare two fee quotes under the same effective annual return assumption. Enter fund expenses separately from advisor charges, choose monthly or annual deposits, and review the period schedule and annual advisor fee base. Two or three marginal tiers apply each rate only to its asset slice.",
        "link": {
          "href": "#worked-examples",
          "label": "See flat-fee and marginal-tier worked examples"
        }
      },
      {
        "heading": "Match the return basis before comparing results",
        "text": "Fee Impact and Compare Fees can accept a return already reduced by fund expenses: select After fund fees so the fund fee is not deducted again. Reported fees then exclude fund expenses already embedded in that return. Flexible Fee Plan instead requires a before-fee effective annual return and converts it to monthly growth as (1 + annual return)^(1/12), not annual return divided by twelve."
      },
      {
        "heading": "Understand the cost and the limits",
        "text": "Fees paid and ending-balance reduction are different measures; do not add them together. Flexible Fee Plan charges fund fees and then advisor fees once a year, before any year-end end-of-period deposit. It does not reproduce daily fund accrual, quarterly advisory bills, sales loads, taxes or inflation. A flat fee must be payable from the portfolio. A lower modeled cost does not establish better investment performance or advisory value."
      }
    ]
  },
  "sources": [
    {
      "href": "https://www.nerdwallet.com/financial-advisors/calculators/financial-advisor-fee-calculator",
      "label": "NerdWallet: advisor-fee models and calculator"
    },
    {
      "href": "https://www.dinkytown.net/java/compare-investment-fees.html",
      "label": "Dinkytown: US investment-fee comparison definitions"
    }
  ]
}
```

## 5 客观性及金融口径

优势为联合比较基金费和顾问费、展示收费基数及计算明细、区分扣费与余额影响；不是对同行数值准确度排名。固定年费与分层收费并非本站独有。Dinkytown 的三方案及更多投入频率按其官方说明如实列出。Unverified 不是“不支持”。未增加未经实测的同行缺失功能判断。

After fund fees 仅适用于 Fee Impact 与 Compare Fees。Flexible Fee Plan 继续要求费用前有效年收益；月增长为 (1+r)^(1/12)。季度账单、每日基金费用、销售费、税务、通胀和真实基金查询仍不在模型内。费用低不表示服务价值或投资表现更好。

两条同行官方编辑引用及 Investor.gov 研究入口使用普通描述性链接。无联盟或付费关系声明；引用不代表对方背书。

## 6 计算数据与全站保护

- 181 个模型、379 个模式定义与默认值逐一一致；默认完整 Result 或原始错误一致。
- 636 个现有示例、23,287 行主明细，完整 Result 深度一致；全部 guide 数据和分享恢复保持不变。
- 研究阶段额外保存的17组 Investment Fee 完整 Result、135行明细与本次实际模型精确一致。
- 其他 comparison notes 对象深度一致，原信用卡和 Coast 比较完整保留。
- 基线1771个跟踪文件只允许上述四个既有文件变化；新增测试及本报告单独列出。

## 7 构建与测试结果

| 检查 | 本轮实际结果 |
| --- | --- |
| npm test | 4096/4096 通过，0失败、0跳过 |
| npm run typecheck | 通过，退出码0 |
| 隔离生产构建 | 通过；SITE_URL=https://www.calculatorfree.io，SITE_INDEXABLE=true，NEXT_TELEMETRY_DISABLED=1 |
| SEO build check | 505页、4子 Sitemap、36907次站内链接、3201个状态链接、212条跳转，全部通过 |
| AdSense build check | 596份HTML通过；publisher ca-pub-5145325695425659；嵌入及错误页仍无广告 |
| Public brand build gate | 2746个文本产物通过；没有新增域名白名单例外 |
| 完整 Investment Fee 浏览器 QA | 238项全部通过，退出码0 |
| 比较模块浏览器 QA | 13项全部通过；三页×四屏宽，加Investment Fee禁用JS |
| 本地正式URL HTTP检查 | 505/505返回200 |
| git diff --check | 通过 |

完整浏览器流程分类：

```json
{
  "viewport": 56,
  "legacy-replay": 16,
  "worked-example-replay": 8,
  "hidden-values-share-and-reactivation": 1,
  "frequency-no-rescale-and-beginning-timing": 1,
  "validation-error": 3,
  "negative-growth-effect-not-a-refund": 1,
  "keyboard-mode-tabs": 1,
  "csv-export": 3,
  "detailed-png-export": 1,
  "print-pdf-headless-output": 1,
  "no-javascript-eight-static-examples": 1,
  "embed-viewport": 56,
  "embed-inactive-inputs-retain-raw-values": 1,
  "embed-default-regression": 88
}
```

浏览器测试涵盖原有两个模式、全部旧预设、八个示例、27个隐藏及可见设置、A/B收费类型组合、输入频率不自动换算、错误状态、负收益符号、键盘模式切换、CSV、PNG、打印报告、无JS内容、嵌入模式与所有嵌入默认结果。所有外部请求拦截，只有生产精确AdSense加载器被分类为预期请求；异常外部请求、本地请求失败、pageerror均为0。

## 8 移动端与可访问性

比较表在320、390、768、1440px逐一检查，无页面横向溢出；表格内部横向滚动、键盘焦点及ArrowRight操作正常；四列标题和六个行标题均存在。390及1440px截图已实际查看，文字正常换行。表格较窄时需要水平滚动，沿用现有提示与样式。禁用JavaScript时，全部比较内容、来源和八个示例仍可从静态HTML读取。

功能浏览器回归运行在本地生产导出。上线后再用正常TLS HTTP核对真实产物；未将本地浏览器结果称作Google抓取或CrUX真实用户成绩。

## 9 Sitemap及SEO保护

505个正式URL的集合与顺序完全一致。全部Title、Description、H1、Canonical、Schema相同；其他504页正文和链接序列相同。只有Investment Fee页面正文和链接发生预期变化。

唯一lastmod变化：https://www.calculatorfree.io/investment-fee-calculator，2026-12-03 → 2026-12-04。sitemap.xml、sitemap-guides.xml、sitemap-glossary.xml、sitemap-pages.xml、robots.txt、_headers及_redirects字节不变。Investment Fee、信用卡与Coast嵌入HTML字节不变。

## 10 构建过程说明与限制

初次隔离构建因node_modules符号链接指向工作空间根以外而被Turbopack拒绝解析Next包。仅在仓库外构建副本中改用已安装依赖的本地硬链接副本，未修改生产配置或依赖版本；重新执行原构建命令通过。初始失败日志保留。

生产源文件和测试与已构建副本逐字节一致；只有隔离副本中由构建器生成的 docs/financial-clone/evidence/public-brand-scan.json 更新，未复制回源码或纳入提交。

同行动态表单及同条件数值结果没有实际回放，明确保持未验证。没有新增投入频率、第三方案、销售费模型或真实基金数据库。本轮没有收录、排名或Core Web Vitals改善承诺。

## 11 完整日志与证据

仓库外目录：/workspace/work/investment-fee-named-comparison-implementation-20261204/evidence。

- npm-test.log、typecheck.log、build.log、build-initial-dependency-resolution-failure.log。
- seo-check.log、adsense-check.log、protection.json、source-build-match.json。
- static-impact.json、http-505.json。
- browser-comparison.json、四份比较截图。
- browser-regression/browser-results.json、完整功能截图与导出文件。
- tracked-diff.patch 保存最终跟踪文件diff；发布SHA及正常TLS上线核验保存于同级release-20261204。
