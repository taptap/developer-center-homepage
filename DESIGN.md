---
name: TapTap 开发者中心首页
description: 当前首页来自开发者中心 v5。颜色写在页面样式里，不单独维护第二套色板。
colors:
  ink: '#1c1915'
  ink-soft: '#3f382f'
  paper: '#f6f3ec'
  line: '#e4dccf'
  link: '#0b5e52'
  teal: '#0e7c6b'
  teal-dark: '#0b5e52'
  sand: '#efe8dc'
  raised: '#fbf9f4'
  foam: '#b7efe3'
  cream: '#e4d9cc'
  night: '#1b203b'
  glow: '#0da8ab'
  figure-plate: '#1b253f'
  figure-edge: '#3e5e70'
---

# Design System: TapTap 开发者中心首页

## Overview

首页已换成 v5：发布、服务、商业化、运营、案例和开发者资源。插图在 lineart/，由页面运行时绘制，不依赖 Hairline skill。

旧版页面留在标签 homepage-before-redesign。

颜色和宽度写在 src/pages/DeveloperHome/styles/tokens.css。字号和组件写在 styles.css，只服务这一页。

## Colors

纸色是 --paper，正文是 --ink 和 --ink-soft。链接和路径用 --teal / --link，不把青色铺成大面积渐变。暗夜首屏、商业化与运营增长共用的深色底板、页尾收束用 --night。这几块上的浅绿泛光用 --glow，中心透明度 0.3。首屏两侧图形的深色填充用 --figure-plate。两侧图形的外层勾边和方块图标外框共用 --figure-edge。图形内部的浅色线段也用这个色，透明度 0.4。绿色不改。

## Typography

中文栈是 PingFang SC、Hiragino Sans GB、Microsoft YaHei、Arial、sans-serif。

- 主标题 64 / 48 / 34
- 区块标题 40 / 34
- 正文 16，导语 18
- 字重只用 400 和 600
- 标题字距不小于 -0.03em

指令文本用等宽字体，因为它就是要被复制的文字。

## Layout

内容宽度 --container: 1160px。页面断点主要是 1100 和 720。窄屏顶栏在 768 改为通栏，不再收成胶囊。滚动容器仍是 App.vue 的 .home。

## Shapes

按钮圆角 8px。头像是正圆。案例图用 62% 的高度垫出比例，不用 aspect-ratio。阴影只出现在案例图。

## Skill prompt

布局 1 的复制指令模块按设计稿：外层 #eceef0、32px 圆角；右侧白卡片 24px 圆角。文案仍用页面里已有的句子。六个业务图标沿用现有图形，新增的加号、麦克风、纸飞机来自 Phosphor，尺寸按设计稿。

## Motion

默认静止。支持 prefers-reduced-motion: no-preference 的浏览器里，首屏路径画一次。Chrome 71 不认识这条媒体查询，因此保持静止。

## Do's and Don'ts

### Do

- 新颜色先写进 tokens.css 和这份文件。
- 链接继续用 src/config/links.ts。文档站路径维持现状。
- 新样式按 Chrome 71 写。

### Don't

- 不要加英文眉题、装饰性编号、渐变字、玻璃模糊。
- 不要用 flex gap、dvh、clamp()、inset、:focus-visible、:has()、backdrop-filter。
- 不要编造案例数字或新的文档地址。
