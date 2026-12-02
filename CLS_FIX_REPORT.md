# CalculatorFree.io Guides CLS 专项修复报告

- 日期：2026-11-30，北京时间。
- 工作分支：`seo-optimization-v2`。
- 基线及当前 HEAD：`133ccd2ea208ac32d4786e3508a5e171a003e821`。
- 范围：只修复审计 P2-01，页面为 `https://www.calculatorfree.io/guides/`。
- 状态：修复、测试和报告已完成，尚未提交、推送或部署；等待用户审核。

## 1. 原始问题及原因

`src/components/GuideDirectoryControls.tsx` 的搜索容器在服务端输出时带 `hidden`。`src/app/guides/guides.css:18` 的 `[hidden]{display:none!important;}` 使其初始不占布局空间。原组件第 7 行的 `useEffect` 在水合后设置 `controls.hidden=false`，搜索框、标签和结果数量才进入正常布局，把主题导航和目录内容推开。

原审计在生产域名的三次复测均为 0.10513415881528682。本次重新构建未修改版本后，在本地同条件对照中也三次重现同一数值；布局偏移条目的来源均包含 `.guide-directory`。这确认了初始化时改变显示状态的原因，而不是根据静态代码推测。

开始时 Git 分支正确，工作区仅有未跟踪的 `SEO_AUDIT_REPORT.md`，没有已修改或已暂存的网站源码。既有报告保持原样，SHA-256 仍为 `0df50ab7e6940ffc14b6005b8aa69c2a259765c8870ecf42200fac081a5be188`。

## 2. 修改的文件与范围

| 文件 | 变更 |
|---|---|
| `src/components/GuideDirectoryControls.tsx` | 去掉搜索容器的初始 `hidden`；删除负责取消隐藏的 `useEffect`；移除不再使用的 `useEffect` 导入 |
| `CLS_FIX_REPORT.md` | 新增本专项报告 |

唯一网站源码修改为上述组件：2 行新增、3 行删除。入口 `src/app/guides/page.tsx`、`src/app/guides/guides.css`、过滤函数及全部目录数据未修改。没有新增占位元素、固定高度或全局 CSS：搜索区自身从首次 HTML 就以现有样式占据正常高度，不需要额外预留尺寸。

构建、自动化脚本、日志、截图和对照导出均保存在仓库外：`/workspace/work/guides-cls-fix-20261130/`。在隔离的 before/after 源码副本运行生产构建，避免构建后置脚本改写当前 Git 工作区的生成记录。隔离副本使用现有安装依赖，没有更新依赖。

## 3. 修改前后的代码逻辑

修改前：

```tsx
import {useEffect,useRef,type ReactNode} from 'react';
// 搜索容器首次没有布局尺寸，水合后才显示。
useEffect(()=>{const controls=root.current?.querySelector<HTMLElement>('[data-guide-search-controls]');if(controls)controls.hidden=false;},[]);
<div className="guide-directory-search" data-guide-search-controls hidden>
```

修改后（当前组件第 2、34 行）：

```tsx
import {useRef,type ReactNode} from 'react';
// 不再通过 effect 切换搜索区的显示状态。
<div className="guide-directory-search" data-guide-search-controls>
```

`filter()`、搜索输入事件、Clear、Escape、主题锚点清空、分组计数、详情展开状态保存/恢复、状态播报、无结果提示，以及子目录渲染保持原代码。Clear 按钮、无结果提示及过滤条目自身的 `hidden` 逻辑仍保留；本次只移除了搜索区外层的初始化隐藏。

## 4. 修改前后三次 CLS 测试

### 实验条件和比较边界

- Chromium，视口 390 × 844，`isMobile=true`。
- CPU slowdown=4；下载 200,000 bytes/s；上传 93,750 bytes/s；网络延迟 150ms。
- 每轮新建浏览器上下文，CDP 禁用缓存；广告加载器返回空响应，无实际广告展示或点击。
- 两版都通过同一个静态 HTTP 服务、同一个 `http://127.0.0.1:4317/guides/` 地址加载独立的生产导出，未访问开发服务器。
- 主观察时长为 `load` 后 1,600ms，与原三次复测脚本 `cls-recheck.mjs` 一致；同时保存 `load` 后 1,200ms 的结果，以对应原单次性能实验。两种窗口结果一致。
- 使用与原审计一致的 PerformanceObserver 记录方法：累计没有近期用户输入的 layout-shift，并保存来源节点和位移矩形；测试中没有用户交互。
- 原审计请求公开 CDN；本次在本地静态导出上进行前后对照，未模拟 CDN 的压缩、TLS、真实地区网络或 Cloudflare 私有配置。限速参数、内容、观察窗口和前后服务条件一致；两版均无资源请求失败或页面异常。该差别已明确记录，不把本地修复结果冒充已发布生产实测。

| 轮次 | 修复前 CLS（1,600ms） | 修复后 CLS（1,600ms） | 修复前 CLS（1,200ms） | 修复后 CLS（1,200ms） |
|---|---:|---:|---:|---:|
| 1 | 0.105134158815 | 0.000000000000 | 0.105134158815 | 0.000000000000 |
| 2 | 0.105134158815 | 0.000000000000 | 0.105134158815 | 0.000000000000 |
| 3 | 0.105134158815 | 0.000000000000 | 0.105134158815 | 0.000000000000 |

修复前每轮均记录一次 `.guide-directory` 相关位移；修复后三轮均没有记录到非近期输入的布局偏移。原历史生产域名三次测量同样都是 0.10513415881528682，与本次未修改版本一致。

这证明了本次受控窗口中搜索区初始化位移被消除；不等于 Google CrUX 真实用户数据，也不代表全站 Core Web Vitals 已通过。

证据：`before-cls.json`、`after-cls.json`、`measure-cls.mjs`；浏览器版本详见两个 JSON。

## 5. 搜索功能及可访问性回归

使用生产导出执行浏览器交互测试，全部通过：

| 搜索内容 | 匹配指南数 | 结果 |
|---|---:|---|
| `PMI` | 2 | 通过 |
| `Coast FIRE` | 3 | 通过 |
| `loan payments` | 21 | 通过 |
| `COAST---FIRE` | 3 | 通过 |
| `credit card` | 7 | 通过 |
| `zzzxqv-no-matching-guide` | 0 | 通过 |

检查内容：

- 匹配行、可见分组、各组数量、结果状态文字和无结果提示正确；活动搜索时隐藏精选区域、打开有匹配内容的详情，保持原逻辑。
- Clear 点击后恢复全部 167 条、7 个分组、精选内容及搜索前手动设置的 details 展开状态；焦点回到输入框。
- 手动删除所有查询字符同样恢复完整目录及原展开状态。
- Escape 清空；Tab 可从有内容的输入框到达 Clear；Enter 激活 Clear，焦点恢复且有可见 focus outline。
- `label[for="guide-search"]`、输入框 `type="search"`、`role="status"` 和 `aria-live="polite"` 保留。
- 搜索后点击主题入口，会先清空查询并恢复目录，再到达原有分类锚点；抽样指南文章链接返回 200。
- 禁用 JavaScript 时，搜索区在初始 HTML 中已经显示，并有与启用 JS 后相同的搜索区和主题导航几何位置；原生 details 仍可展开；167 个不同指南链接和 7 个分组仍存在。搜索过滤本身仍需要 JavaScript，这一功能前提未改变。

本次为键盘、标签、焦点和状态播报标记的专项检查，不宣称完成全站辅助技术或 WCAG 认证。

证据：`browser-regression.mjs`、`browser-regression.json`、`browser-regression.log`。

## 6. 移动端和视觉检查

| 视口 | 页面横向溢出 | 修复前后水合后的布局/样式快照 | 结果 |
|---|---|---|---|
| 320 × 844 | 无 | 一致 | 通过 |
| 390 × 844 | 无 | 一致 | 通过 |
| 768 × 844 | 无 | 一致 | 通过 |
| 1440 × 844 | 无 | 一致 | 通过 |

快照逐项比较搜索区、输入框、主题导航和目录网格的位置、尺寸、字体与颜色，并比较目录和 SEO 数据；每个视口都通过完整相等断言。人工查看了 320px、390px 和 1440px 截图，现有响应式样式保留。截图文件存在少量边缘像素差异（各视口 42–65 像素），没有把截图描述为逐像素完全相同；不涉及源码 CSS 或元素几何位置变化。

这属于 Chromium 的移动视口模拟，不是真实 iOS/Android 设备验证。截图位于证据目录中的 `before-viewport-*.png`、`after-viewport-*.png` 和 `after-no-js-390.png`。

## 7. 对其他页面与 SEO 的影响

- 对初始 Git 跟踪文件做 SHA-256 对照，唯一改变的源码是 `src/components/GuideDirectoryControls.tsx`，且该组件仅由 Guides 目录页使用。没有修改计算器组件、公式、数据或计算逻辑，也没有修改其他 SEO 项目。
- 两次生产导出的 505 个正式页面逐页对照：meta 标签、Canonical、JSON-LD、正文文本及所有锚点链接前后一致。
- Guides 初始 HTML 的 167 篇指南行及 7 个主题入口仍存在；客户端过滤没有替代服务端目录输出。
- 总 Sitemap、4 个子 Sitemap、Robots、`_redirects`、`_headers` 和 `ads.txt` 的文件字节完全一致；所有导出 CSS 路径及内容哈希一致。
- 构建会自然更新 JavaScript 产物哈希及相应 HTML 资源引用；这不等于修改其他计算器逻辑。没有手工修改任何构建产物。
- 原始 `SEO_AUDIT_REPORT.md` 未修改。

验证结果：

| 验证 | 结果 |
|---|---|
| `npm test` | 3,996 通过，0 失败、0 跳过 |
| `npm run typecheck` | 通过 |
| 未修改版 `npm run build` | 通过，完成静态导出、嵌入页和广告覆盖检查 |
| 修复版 `npm run build` | 通过，完成静态导出、嵌入页和广告覆盖检查 |
| `python scripts/check-seo-build.py https://www.calculatorfree.io` | 通过：505 正式页、4 子 Sitemap、36,898 次站内链接、3,195 个状态 fragment、212 条跳转 |
| `node scripts/check-adsense-build.mjs` | 通过 |
| 逐页前后比较 | 505 页通过；元信息、正文、Schema、链接一致 |
| `git diff --check` | 通过 |

上述测试/构建在与工作区修改相同的隔离源码副本执行；输出保留在 `tests.log`、`typecheck.log`、`before-build.log`、`after-build.log`、`seo-build-check.log`、`adsense-check.log`、`static-comparison.json`。

## 8. Git diff 修改清单与最终状态

跟踪文件的实际 diff：

```diff
diff --git a/src/components/GuideDirectoryControls.tsx b/src/components/GuideDirectoryControls.tsx
index 6e06f0b..d7b9233 100644
--- a/src/components/GuideDirectoryControls.tsx
+++ b/src/components/GuideDirectoryControls.tsx
@@ -1,10 +1,9 @@
 'use client';
-import {useEffect,useRef,type ReactNode} from 'react';
+import {useRef,type ReactNode} from 'react';
 const normalize=(text:string)=>text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 export default function GuideDirectoryControls({children,total}:{children:ReactNode;total:number}) {
  const root=useRef<HTMLDivElement>(null),input=useRef<HTMLInputElement>(null);
  const savedOpen=useRef<Map<HTMLDetailsElement,boolean>|null>(null);
- useEffect(()=>{const controls=root.current?.querySelector<HTMLElement>('[data-guide-search-controls]');if(controls)controls.hidden=false;},[]);
  function filter(value:string) {
   const el=root.current;if(!el)return;
   const tokens=normalize(value).split(/\s+/).filter(Boolean),active=tokens.length>0;
@@ -32,7 +31,7 @@ export default function GuideDirectoryControls({children,total}:{children:ReactN
   const clear=el.querySelector<HTMLButtonElement>('[data-guide-clear]');if(clear)clear.hidden=!value;
  }
  return <div className="guide-directory" ref={root} onClick={event=>{if((event.target as HTMLElement).closest('[data-guide-category]')&&input.current?.value){input.current.value='';filter('');}}}>
-  <div className="guide-directory-search" data-guide-search-controls hidden><label htmlFor="guide-search">Find a guide</label><div className="guide-search-field"><input ref={input} id="guide-search" type="search" placeholder="Try Coast FIRE, PMI or loan payments" onChange={event=>filter(event.target.value)} onKeyDown={event=>{if(event.key==='Escape'&&input.current){input.current.value='';filter('');}}}/><button type="button" data-guide-clear hidden onClick={()=>{if(input.current){input.current.value='';filter('');input.current.focus();}}}>Clear</button></div><p className="guide-directory-status" data-guide-status role="status" aria-live="polite">{total} guides across 7 topics</p></div>
+  <div className="guide-directory-search" data-guide-search-controls><label htmlFor="guide-search">Find a guide</label><div className="guide-search-field"><input ref={input} id="guide-search" type="search" placeholder="Try Coast FIRE, PMI or loan payments" onChange={event=>filter(event.target.value)} onKeyDown={event=>{if(event.key==='Escape'&&input.current){input.current.value='';filter('');}}}/><button type="button" data-guide-clear hidden onClick={()=>{if(input.current){input.current.value='';filter('');input.current.focus();}}}>Clear</button></div><p className="guide-directory-status" data-guide-status role="status" aria-live="polite">{total} guides across 7 topics</p></div>
   {children}<p data-guide-empty hidden>No matching guides. Try a broader term, such as retirement, mortgage or tax.</p>
  </div>;
 }
```

`git diff --stat` 只显示这个组件：`1 file changed, 2 insertions(+), 3 deletions(-)`。新报告未暂存，因此不会出现在默认 `git diff` 中。原先未跟踪的审计报告也没有被暂存或覆盖。

最终检查结果：

```text
 M src/components/GuideDirectoryControls.tsx
?? CLS_FIX_REPORT.md
?? SEO_AUDIT_REPORT.md
```

当前仍在 `seo-optimization-v2`；HEAD 与开始时相同。没有修改生产分支，没有 Git 提交、暂存、推送、部署或 GSC 提交。

## 9. 尚未解决的问题与停止位置

- 本专项范围内没有未通过的检查：本地三轮对照均消除了搜索区初始化位移，功能回归和构建通过。
- 尚未发布，所以生产域名仍运行原版；获准部署后才能检查真实 Cloudflare/CDN 响应和已发布页面。本次没有执行发布。
- 真实广告、CMP、长时间交互、跨地区网络和真实移动设备不在本次实验覆盖范围；CrUX/真实用户第 75 百分位未知。
- 未继续处理 P2-02、P2-03、P2-04 或其他审计建议。

**已暂停，等待用户审核；不会自行提交、推送或部署。**
