# Loom 官网

基于 [Docusaurus](https://docusaurus.io/) 构建，包含营销首页与托管的设计文档。

## 结构

| 路径 | 内容 |
| --- | --- |
| `src/pages/index.js` | 营销首页（Hero / 负载 / 场景 / 功能 / FAQ / 下载） |
| `docs/intro.md` | 文档总览 |
| `docs/architecture.mdx` | 整体架构（含自定义架构图组件） |
| `docs/server/` | 服务端设计文档（来自 `Loom/docs`），侧边栏按四组展示 |
| `src/components/ArchitectureDiagram/` | 架构图与语言平面图组件 |
| `src/theme/DocItem/Layout/` | swizzle：右侧本页目录的折叠按钮 |
| `src/css/custom.css` | 主题令牌（暗色 + 靛蓝强调，取自产品设计语言） |
| `notes/site-copy.md` | 文案真源（改文案先改这里） |

## 本地开发

```bash
npm install
npm run start      # 开发服务器，热更新
npm run build      # 生成静态站点到 build/
npm run serve      # 本地预览 build/ 产物
```

## 约定

- `.md` 按 CommonMark 解析、`.mdx` 按 MDX 解析（`markdown.format: 'detect'`）：
  设计文档含大量花括号代码不能用 MDX，而架构页需要 import React 组件。
- 文档里的文件名数字前缀（如 `16-threat-model`）会被 Docusaurus 剥离，
  路由为 `/docs/server/threat-model`。
- 侧边栏为手动分组（`sidebars.js`），分四组：架构与编排 / 安全与策略 / 模型与数据 / 工程化。
- 指向未托管文件（`plan/`、`AGENTS.md`）的链接已改为行内代码，避免破坏构建。
- 首页截图为占位框（`S1`–`S7`），替换时改 `src/pages/index.js` 里的 `ph-img`。
