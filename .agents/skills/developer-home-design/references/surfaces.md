# 页面与阶段

线上只有一个页面。src/main.ts 把 src/App.vue 挂到 #app，App.vue 只渲染 src/pages/DeveloperHome/index.vue。

2026-11-17 整页改为发行台。旧版在标签 homepage-before-redesign。

| 区块            | 锚点      | 源文件                            |
| --------------- | --------- | --------------------------------- |
| 顶栏            | 无        | src/pages/DeveloperHome/index.vue |
| 首屏            | #start    | 同上                              |
| 布局 1 指令平台 | #skill    | 同上，只在布局 1                  |
| 发布            | #publish  | 同上                              |
| 游戏服务        | #services | 同上                              |
| 商业化          | #monetize | 同上                              |
| 运营增长        | #operate  | 同上                              |
| 合作案例        | #showcase | 同上                              |
| 开发者资源      | #docs     | 同上                              |
| 收束            | 无        | 同上                              |
| 页脚            | 无        | 同上                              |

文档站不在本仓库。首页跳转仍用 src/config/links.ts。
