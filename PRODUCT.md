# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

访问 `https://developer.taptap.cn/` 的游戏开发者。他们在这一页了解 TapTap 的发行服务，并决定是否进入控制台、文档或其他站外页面。已登录时顶栏会显示用户信息；这个状态来自现有接口，不是新的用户类型。

## Product Purpose

这是 TapTap 开发者中心的公开首页，一个独立单页。页面自己的主张是「为全球开发者提供专业的游戏发行服务」。成功标准是开发者能看懂如何上架、有哪些生态和流量，并离开这一页去办理下一步。

这一版按发布、游戏服务、商业化、运营增长、合作案例、开发者资源重新组织。文档站不在本次范围内。

## Positioning

页面把发布、游戏服务、商业化、运营增长和合作案例放在同一页里讲完。具体功能不在本仓库实现，只从这里链出去。

## Operating Context

生产环境是 `https://developer.taptap.cn/`。本地用 `pnpm dev`。构建可以预渲染；预渲染会把当时算出来的 URL 固化进产物，所以链接必须使用 `src/config/links.ts` 里的常量。

## Capabilities and Constraints

- 仓库只有这一页。`src/main.ts` 挂载 `App`，没有站内路由。区块之间用页内锚点。
- 所有跳转都是整页 `<a href>`。地址只从 `src/config/links.ts` 取，不读取 `location` 来拼接。
- 新代码保持 Chrome 71 可运行。不要因为设计工具建议就引入更新的 CSS。
- 首页视觉以 v5 页面为准。不要改回更早的紫青页面。

## Brand Commitments

名称是 TapTap 开发者中心。正文语言是中文。标志和图片在 `src/assets/`。当前视觉以 v5 首页为准。标志在页面 media 目录。

## Evidence on Hand

- 页面结构：src/pages/DeveloperHome/index.vue。区块清单见设计 skill 的 surfaces.md。
- 设计变量：src/pages/DeveloperHome/styles/tokens.css。样式：src/pages/DeveloperHome/styles.css。
- 案例数据在 src/pages/DeveloperHome/content.ts。不要编造下载量、客户或功能。

## Product Principles

- 这一页先讲清楚发行服务，再把人送到控制台、文档或其他产品。
- 没有来源的数据、承诺都不补写。
- 登录态顶栏、页内锚点和预渲染链接保持可用。未登录时头像入口走登录。

## Accessibility & Inclusion

页面有键盘焦点环，以及 `prefers-reduced-motion` 处理。没有「跳到主要内容」入口。没有另定无障碍达标等级。后续阶段保留键盘焦点环和减弱动效，不要为了视觉效果拿掉。
