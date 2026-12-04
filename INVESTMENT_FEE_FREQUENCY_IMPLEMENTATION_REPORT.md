# Investment Fee Contribution Frequency Implementation Report

日期：2026-12-04（北京时间）。本报告记录最终实现与发布前验收；本轮已获用户“发布”授权。实际生产合并SHA、Cloudflare部署及正常TLS上线核验另存仓库外release-20261204，并加入交付ZIP。

## 1 基线与实际功能

功能分支：feature/investment-fee-frequency-20261204。

基线生产分支：static-preview-20261021；SHA df9169e557d8b268c00dd6c88103fd91760e4543。

Flexible Fee Plan新增Weekly（52等长期间/年）、Every other week（26）和Quarterly（4）。Monthly和Annually值及顺序保留，默认仍为Monthly。没有新模式、API或后端，继续支持静态部署。每期USD投入不随频率切换而缩放，两个方案仍共享同一投入和收益假设。

## 2 生产修改范围

1. src/lib/investment-fee-planning-inputs.ts：五个精确频率选项及投入提示；27个字段键和默认值不变。
2. src/lib/investment-fee-planning.ts：新增52/26/4映射、有效年收益的期间换算、年度汇总和新频率说明；旧月/年完整Result保持不变。
3. src/lib/calculator-scope.ts：只更新Investment Fee planning的适用范围。
4. src/lib/investment-fee-planning-content.json：原三条planning案例保留，追加三个案例；全页原八例顺序不变，共11例。
5. src/lib/calculator-comparison-notes.json：只更新本站频率能力及等年度预算提醒；同行列与其他工具对象不变。
6. src/lib/share-formats.ts：只对新频率且精确匹配费用规划列结构的表添加context；不重算金额，旧导出保持不变。
7. src/components/CalculatorClient.tsx：经用户单独批准，仅对Investment Fee planning的快捷下载复用对应表的context；旧频率及其他工具仍走旧路径，未改UI或CSS。

其他变更为本工具规格文档、两个既有测试的准确选项/数量断言、旧浏览器脚本的示例数量定位，以及新增Decimal生成器、参考fixture、单元与浏览器测试。本报告随功能提交。

未改URL、Title、Description、H1、Canonical、Schema、AdSense、Sitemap生成器、共享分享解析器、贷款汇总、图表或嵌入入口。

## 3 金融口径与兼容

新期间因子为exp(log1p(r)/p)，使用费用前有效年收益，不是APR/p。原月度Math.exp(Math.log1p(r)/12)、年度1+r及原操作路径保留。

年末先增长，再基金费，再顾问费，最后加入当期末投入。年费不会变为每周或季度收费，未来投入不能用于支付当前不足的固定年费。边际分层和B−A差额保持原定义。52/26为等长模型年期间，不模拟日期、闰年、假日或53次工资。

比较频率须匹配年度预算，不能直接把同为每期100美元的周、双周、季度当成同预算。期初投入也不保证所有收费情况下余额更高；0%收益、10%教学年费的周案例，期末投入余额5590，期初投入5580，差异来自收费基数。

## 4 旧结果保护

181个模型、379个模式的旧默认结果与旧模块原始对象直接深比较，同时核对冻结JSON；636个旧例、23,287行主明细、所有旧expected/tolerance、notes、年度汇总、附表、顺序和链接不变。17组额外费用研究Result也精确相同。

原始模块比较同时保留undefined与IEEE零的语义，不以JSON丢字段掩盖变化。其他180模型和费用工具两个旧模式定义保持不变。1,345张旧导出表的CSV、TSV及Markdown字节一致。快捷CSV还实际回放impact、compare、Monthly和Annually四个旧场景。

## 5 最终测试

- npm test：4160/4160通过，0失败、0跳过。
- typecheck：通过。
- 隔离生产构建：通过，SITE_URL=https://www.calculatorfree.io、SITE_INDEXABLE=true。
- Decimal：26单方案、27个A/B和3个资产不足错误，逐指标、每期行、年度汇总和收费事件核验。
- 原完整浏览器QA：241项通过，保留原断言，追加三个示例回放。
- 新频率浏览器QA：54项通过，包括三个频率的24个主站/嵌入视口场景。
- SEO：505页、4子Sitemap、36910次内部链接、3204个状态链接、212条跳转通过。
- AdSense：596份HTML通过；publisher、嵌入及错误页广告规则不变。
- 品牌构建检查通过；没有新增白名单例外。
- 本地505个正式网址HTTP 200；git diff --check通过。

两个最终浏览器流程的pageerror、意外外部请求、本地失败均为0；外部网络请求全部拦截，只有精确正式AdSense加载器被分类为预期请求。

新频率浏览器分类：

~~~json
{
  "main-viewport": 12,
  "new-frequency-shortcut-csv": 9,
  "new-frequency-csv": 9,
  "weekly-detailed-png": 1,
  "weekly-print-context": 1,
  "legacy-shortcut-csv-unchanged": 4,
  "new-frequency-does-not-rescale-contribution": 1,
  "new-frequency-unaffordable-fee": 3,
  "weekly-100-year-5200-row-browser-stress": 1,
  "weekly-100-year-complete-csv": 1,
  "embed-viewport": 12
}
~~~

原浏览器分类：

~~~json
{
  "viewport": 56,
  "legacy-replay": 16,
  "worked-example-replay": 11,
  "hidden-values-share-and-reactivation": 1,
  "frequency-no-rescale-and-beginning-timing": 1,
  "validation-error": 3,
  "negative-growth-effect-not-a-refund": 1,
  "keyboard-mode-tabs": 1,
  "csv-export": 3,
  "detailed-png-export": 1,
  "print-pdf-headless-output": 1,
  "no-javascript-all-static-examples": 1,
  "embed-viewport": 56,
  "embed-inactive-inputs-retain-raw-values": 1,
  "embed-default-regression": 88
}
~~~

## 6 明细与导出

320/390/768/1440px检查输入、指标、隐藏字段、键盘、期间/年度切换及无页面横向溢出。截图已查看。窄输入列的原生下拉框可能裁切已选长文本；展开选项及可访问名称完整，没有为此修改CSS。

100年周模式5200行明细、100行年度汇总，实际展开、切换和完整5200行CSV下载通过。既有图表采样保留首末点，不截断计算和导出。压力测试耗时只作为本地单次观察，不是CrUX或性能评分。

三种新频率的主表、年度表和顾问费表，从Share/Export和页面快捷入口下载均与生产格式器字节一致，包含USD、频率、时点和年费说明。PNG及打印报告包含周频率口径。打印验证针对headless报告及PDF，不声称操作系统保存窗口。

无JavaScript时11个静态案例及链接可读，折叠和键盘操作正常。

## 7 静态输出保护

505个URL集合、顺序和所有lastmod保持不变；五份Sitemap、robots.txt、_headers和_redirects字节相同。本页原lastmod已为2026-12-04，同日功能更新不制造虚假日期。

全部505页Title、Description、H1、Canonical、Schema相同；只有Investment Fee正文和链接改变。其他87个嵌入配置及初始结果不变，目标嵌入的旧初始模式Result相同，只扩展planning选项与提示。共享运行包hash变化与其他工具公式变化分开验证。

## 8 新增案例原值

### Weekly deposits at zero return

~~~json
{
  "values": {
    "balance": "1000",
    "years": "1",
    "rate": "0",
    "contribution": "100",
    "frequency": "Weekly",
    "timing": "End of period",
    "compare_options": "No",
    "plan_fund_a": "0",
    "plan_advisor_type_a": "Percentage of assets",
    "plan_advisor_rate_a": "0",
    "plan_advisor_flat_a": "0",
    "plan_tier_count_a": "2",
    "plan_tier1_limit_a": "500000",
    "plan_tier1_rate_a": "1",
    "plan_tier2_limit_a": "1000000",
    "plan_tier2_rate_a": "0.75",
    "plan_tail_rate_a": "0.5",
    "plan_fund_b": "0.05",
    "plan_advisor_type_b": "Percentage of assets",
    "plan_advisor_rate_b": "0",
    "plan_advisor_flat_b": "0",
    "plan_tier_count_b": "2",
    "plan_tier1_limit_b": "500000",
    "plan_tier1_rate_b": "1",
    "plan_tier2_limit_b": "1000000",
    "plan_tier2_rate_b": "0.75",
    "plan_tail_rate_b": "0.5"
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 6200,
    "tolerance": 1e-06
  },
  "metrics": [
    {
      "label": "Ending balance after modeled fees",
      "value": 6200,
      "format": "money"
    },
    {
      "label": "Modeled fees paid",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Ending balance without modeled fees",
      "value": 6200,
      "format": "money"
    },
    {
      "label": "Balance reduction including growth effects",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Growth effect beyond fees",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Total contributions",
      "value": 5200,
      "format": "money"
    },
    {
      "label": "Modeled fund fees",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Modeled advisor fees",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Investment years",
      "value": 1,
      "format": "number"
    }
  ]
}
~~~

### Every-other-week deposits with annual fees

~~~json
{
  "values": {
    "balance": "10000",
    "years": "2",
    "rate": "8",
    "contribution": "100",
    "frequency": "Every other week",
    "timing": "End of period",
    "compare_options": "No",
    "plan_fund_a": "0.2",
    "plan_advisor_type_a": "Flat annual amount",
    "plan_advisor_rate_a": "0",
    "plan_advisor_flat_a": "100",
    "plan_tier_count_a": "2",
    "plan_tier1_limit_a": "500000",
    "plan_tier1_rate_a": "1",
    "plan_tier2_limit_a": "1000000",
    "plan_tier2_rate_a": "0.75",
    "plan_tail_rate_a": "0.5",
    "plan_fund_b": "0.05",
    "plan_advisor_type_b": "Percentage of assets",
    "plan_advisor_rate_b": "0",
    "plan_advisor_flat_b": "0",
    "plan_tier_count_b": "2",
    "plan_tier1_limit_b": "500000",
    "plan_tier1_rate_b": "1",
    "plan_tier2_limit_b": "1000000",
    "plan_tier2_rate_b": "0.75",
    "plan_tail_rate_b": "0.5"
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 17006.207976157293,
    "tolerance": 1e-06
  },
  "metrics": [
    {
      "label": "Ending balance after modeled fees",
      "value": 17006.2079761573,
      "format": "money"
    },
    {
      "label": "Modeled fees paid",
      "value": 260.87791333382506,
      "format": "money"
    },
    {
      "label": "Ending balance without modeled fees",
      "value": 17277.229676389306,
      "format": "money"
    },
    {
      "label": "Balance reduction including growth effects",
      "value": 271.02170023200597,
      "format": "money"
    },
    {
      "label": "Growth effect beyond fees",
      "value": 10.143786898180906,
      "format": "money"
    },
    {
      "label": "Total contributions",
      "value": 5200,
      "format": "money"
    },
    {
      "label": "Modeled fund fees",
      "value": 60.87791333382506,
      "format": "money"
    },
    {
      "label": "Modeled advisor fees",
      "value": 200,
      "format": "money"
    },
    {
      "label": "Investment years",
      "value": 2,
      "format": "number"
    }
  ]
}
~~~

### Quarterly deposits before an annual fee

~~~json
{
  "values": {
    "balance": "1000",
    "years": "1",
    "rate": "0",
    "contribution": "100",
    "frequency": "Quarterly",
    "timing": "End of period",
    "compare_options": "No",
    "plan_fund_a": "0",
    "plan_advisor_type_a": "Percentage of assets",
    "plan_advisor_rate_a": "10",
    "plan_advisor_flat_a": "0",
    "plan_tier_count_a": "2",
    "plan_tier1_limit_a": "500000",
    "plan_tier1_rate_a": "1",
    "plan_tier2_limit_a": "1000000",
    "plan_tier2_rate_a": "0.75",
    "plan_tail_rate_a": "0.5",
    "plan_fund_b": "0.05",
    "plan_advisor_type_b": "Percentage of assets",
    "plan_advisor_rate_b": "0",
    "plan_advisor_flat_b": "0",
    "plan_tier_count_b": "2",
    "plan_tier1_limit_b": "500000",
    "plan_tier1_rate_b": "1",
    "plan_tier2_limit_b": "1000000",
    "plan_tier2_rate_b": "0.75",
    "plan_tail_rate_b": "0.5"
  },
  "expected": {
    "label": "Ending balance after modeled fees",
    "value": 1270,
    "tolerance": 1e-06
  },
  "metrics": [
    {
      "label": "Ending balance after modeled fees",
      "value": 1270,
      "format": "money"
    },
    {
      "label": "Modeled fees paid",
      "value": 130,
      "format": "money"
    },
    {
      "label": "Ending balance without modeled fees",
      "value": 1400,
      "format": "money"
    },
    {
      "label": "Balance reduction including growth effects",
      "value": 130,
      "format": "money"
    },
    {
      "label": "Growth effect beyond fees",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Total contributions",
      "value": 400,
      "format": "money"
    },
    {
      "label": "Modeled fund fees",
      "value": 0,
      "format": "money"
    },
    {
      "label": "Modeled advisor fees",
      "value": 130,
      "format": "money"
    },
    {
      "label": "Investment years",
      "value": 1,
      "format": "number"
    }
  ]
}
~~~

第二例原始余额为17006.2079761573，与80位Decimal参考存在正常浮点尾差。新增频率采用既定绝对/相对精度阈值；旧结果全部使用严格深比较，未以两位小数或容差掩盖变化。

## 9 过程与限制

初次新增测试把等额A/B对调的零写为-0，修正为零对应零；未改生产计算。测试输入补充Values类型。冻结JSON不保存undefined，因此增加旧模块原始对象直接比较。浏览器下载定位限定Share对话框，Promise.all保证失败时完整保留错误；没有删除下载断言。初始日志均保留。

用户批准快捷CSV扩展后重新完成npm test、typecheck、生产构建、两套完整浏览器QA及静态/SEO/AdSense核验。最终追加一个两档费率和期初/期末反例的纯测试后，再次完成npm test及typecheck；生产源码与已构建版本相同。

没有第三方案、销售费、税务、通胀、真实基金报价或日历工资模型。没有同行数值准确度排名、投资保证或Google收录与Core Web Vitals承诺。功能浏览器QA针对本地生产导出，发布后另以正常TLS HTTP和实际产物匹配核验。

## 10 证据

仓库外evidence目录保留npm-test-final.log、typecheck.log、build.log、protection.json、source-build-match.json、static-impact.json、new-example-results.json、SEO/AdSense日志、http-505.json和两套browser-results.json及下载文件。

GitHub合并、Cloudflare生产部署、505个真实URL、静态资源、重定向核验在同级release-20261204记录，并附入交付ZIP。
