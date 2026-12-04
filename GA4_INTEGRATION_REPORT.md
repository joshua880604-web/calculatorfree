# CalculatorFree.io GA4 接入检查

- 日期：2026-12-04（北京时间）。
- 衡量 ID：`G-9C278VQDXP`（用户提供的公开网站数据流 ID）。
- 独立分支：`feature/ga4-20261204`。
- 起点及当前 HEAD：`28c92f50703e6ec02fd68aa50874c20fb29a0e02`。
- 状态：接入代码完成；未提交、未推送、未合并、未部署，未修改 Cloudflare 环境变量。

## 实现

1. `src/lib/analytics.ts`：生成 GA4 初始化脚本；不增加依赖、服务端或 Measurement Protocol 密钥。
2. `src/app/layout.tsx`：生产可索引构建中加入初始化脚本；等 DOM 解析完成后异步加载官方 gtag.js。
3. `src/app/[slug]/page.tsx`：仅隐私页新增 Website analytics 说明及两个 Google 官方说明链接。
4. `tests/analytics.test.ts`：6 项专项测试。

正式加载地址：

`https://www.googletagmanager.com/gtag/js?id=G-9C278VQDXP`

### 访问及参数处理

- 仅在 `https://www.calculatorfree.io` 上初始化；本地地址、`*.pages.dev`、非规范主机不初始化。
- 构建时要求 `SITE_INDEXABLE=true` 且规范 origin 为上述正式地址；使用现有 `siteConfig()` 的 www 规范化逻辑。
- 等待 DOMContentLoaded 后核对 robots 和 Canonical；noindex、没有有效正式 Canonical、embed 和 data 路径不初始化。
- 使用 Canonical 作为 page_location；不把查询参数、`#calc` 分享状态或计算输入添加到页面访问事件。
- page_referrer 只保留来源站点 origin；外部脚本使用 origin Referrer Policy。
- `send_page_view=false` 后显式发出一次 page_view；每文档有重复初始化保护。站点原有静态整页导航不增加 SPA/history 监听。
- 关闭 Google signals 与广告个性化信号。现有 AdSense 加载器及配置不变。
- 尊重 `ga-disable-G-9C278VQDXP`、Do Not Track 和 Global Privacy Control；这些用户不会被本站代码初始化 GA4。
- 没有新增计算器输入、计算结果、电子邮件、姓名等自定义事件；没有修改公式、默认值、分享功能或计算 UI。

## 已执行验证

| 检查 | 结果 |
| --- | --- |
| `npm test` | 4,166/4,166 通过，0 失败、0 跳过 |
| `npm run typecheck` | 通过 |
| 正式配置隔离生产构建 | 通过 |
| `scripts/check-seo-build.py` | 通过；505 页面、4 子 Sitemap、36,910 次站内链接检查 |
| `scripts/check-adsense-build.mjs` | 通过；原有 publisher 保持不变 |
| GA4 专项浏览器检查 | 16 场景通过；8 次符合预期的加载器请求均被拦截；0 pageerror、0 本地请求失败 |
| 静态输出对比 | 505 页 SEO 元信息、Canonical、H1、JSON-LD 与基线一致；仅隐私页 main 内容改变 |
| Sitemap / robots / headers / redirects | 五份 Sitemap、robots.txt、_headers、_redirects 与基线字节一致 |
| 嵌入页隔离 | 88 个嵌入页 HTML 无 GA4 ID 或加载器 |
| 现有 Investment Fee 频率浏览器回归 | 54 项通过，0 pageerror、0 异常外部请求、0 本地请求失败 |

生产构建在仓库外执行：

`/workspace/work/ga4-integration-20261204/build/site`

构建命令：

```sh
SITE_URL=https://www.calculatorfree.io SITE_INDEXABLE=true NEXT_TELEMETRY_DISABLED=1 npm run build
```

浏览器场景包括：320 / 390 / 768 / 1440px 目录页、含查询及分享参数的 Investment Fee 计算器、Guides、Glossary、Privacy、Pages 预览、本地、404、嵌入页、DNT、GPC、显式 opt-out、禁用 JavaScript。390px 截图已查看，无新增可见 UI。计算器 Calculate 及更新 fragment 后没有新增本站 page_view。

浏览器使用生产构建产物、本地静态服务和拦截的虚拟正式主机；不是线上浏览器验收。所有测试 GA4/AdSense 外部请求均被拦截，未向正式 GA4 属性发送测试访问。最初测试夹具从 `/` 跟随到正式目录地址时遇到环境 TLS 错误；改为直接测试真实规范入口 `/financial-calculator`，未放宽证书校验。另修正测试夹具关闭上下文前未等待 favicon 路由完成的问题，生产代码无需更改。

证据和日志：

`/workspace/work/ga4-integration-20261204/evidence/`

- `npm-test.log`、`typecheck.log`、`build.log`
- `seo-check.log`、`adsense-check.log`
- `browser-ga4-qa.mjs`、`browser-ga4-qa.json`、`browser-ga4-qa.log`
- `ga4-home-390.png`
- `check-static.py`、`static-impact.json`
- `browser-calculator-regression.log`、`browser-calculator-regression/`

## GA4 后台及发布后的必要确认

1. 用户已确认关闭 Enhanced measurement（增强型衡量），随后提供的网站数据流截图也显示开关关闭、衡量 ID 为 `G-9C278VQDXP`。这是用户操作及截图证据，不是代理登录后台的验证。本实现不依赖自动表单、下载、出站链接或 history 追踪。`send_page_view=false` 本身不等于关闭后台配置的增强型衡量。截图的数据流名称为 CalculatorFree、数据流 ID 为 `16477593570`，地址为 `https://CalculatorFree.io`；域名大小写不影响 DNS，数据流展示地址本身不会改写站点 Canonical。代码仅在最终规范主机 `https://www.calculatorfree.io` 运行。
2. 未获得 GA4 后台访问权限，未更改数据流、地区/同意设置或数据保留设置；本次未增加同意管理平台，也未改变现有 AdSense 配置。
3. 未发布。用户截图顶部提示网站未启用数据收集，不能据此推断代码有误；此时正式站点尚未包含本次代码。目前线上站点不会因本地修改自动获得 GA4。发布后需要以正常浏览器访问正式页面，在 GA4 Realtime / DebugView 核对该数据流实际收数、页面维度及无重复计数。
4. GA4 基础自动事件（如 session_start / first_visit）与增强型衡量不同。本地验证只证明本站排队的事件及加载条件，未执行 Google 远程 SDK、未验证后台事件接收。
5. 没有测量或宣称 CrUX、Core Web Vitals 分数，也没有宣称搜索曝光或排名变化。

Google 官方参考：

- https://developers.google.com/analytics/devguides/collection/ga4/views
- https://developers.google.com/tag-platform/gtagjs/configure
- https://policies.google.com/technologies/partner-sites

最终 Git 核验：分支 `feature/ga4-20261204`，HEAD 保持 `28c92f50703e6ec02fd68aa50874c20fb29a0e02`；暂存区为空，`git diff --check` 通过。仅修改两个现有文件（layout、隐私页所在静态页面组件），新增 analytics.ts、专项测试及本报告；没有修改计算器数据、模型、UI 或其他既有报告。

等待发布指令；不自行提交、推送或部署。
