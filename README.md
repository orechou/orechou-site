# OreChou 个人主页

主页参考 [Polebug](https://polebug.com/) 的布局，由短简介和一张配图组成。字体和配色沿用 `hugo-theme-kami`，外观随系统切换。五种语言各有独立地址。

| 语言 | 路径 |
| --- | --- |
| 简体中文 | `/` |
| 繁體中文 | `/zh-tw/` |
| English | `/en/` |
| 日本語 | `/ja/` |
| 한국어 | `/ko/` |

首页默认为简体中文。语言菜单用原生 HTML 实现，脚本支持按 Escape 关闭并恢复焦点，以及点击外部关闭。

## 开发与验证

需要 Node.js 22.23.4 或更高版本（CI 使用 Node.js 24）。

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

如果 macOS 上的 `npm run dev` 报 `Cannot find native binding`，先用 `node -p 'process.execPath'` 确认当前运行时。ChatGPT.app 内置的 Node 可能因 macOS 签名校验无法加载 Rolldown。使用 Homebrew 安装的 Node.js 24 时，可以这样启动：

```sh
PATH="$(brew --prefix node@24)/bin:$PATH" npm run dev
```

- `src/data/site.ts` 存放个人链接和五种语言的文案。
- `src/data/locales.ts`：语言标签、路由、菜单顺序。
- `src/components/Homepage.astro`、`src/styles/global.css`：共享布局、屏幕尺寸适配和各语种字体栈。
- `scripts/build-fonts.mjs`：从 Fontsource 的 Noto Serif 分包提取各语种实际使用的字形；英文和拉丁文字共用 Source Serif 4。开发、检查和构建会自动生成字体。开发服务器运行期间修改文案后，可另跑一次 `npm run fonts`。
- `scripts/verify-build.mjs`：核对语言入口、canonical、`hreflang`、站点地图、锚点与本地资源。
- [素材说明](ASSETS.md) · [验收记录](VALIDATION.md)

## 博客和部署

博客入口默认指向 `https://www.orechou.com`。博客迁移并确认新域名可访问后，可以在构建时设置 `PUBLIC_BLOG_URL=https://blog.orechou.com`。

Astro 将页面、字体和图片优化结果输出到 `dist/`。`wrangler.jsonc` 已配置 Cloudflare Workers Static Assets，可以先用预览域名检查。正式域名、旧地址跳转和 Hugo 博客按[部署与域名迁移](../docs/deployment.md)的顺序处理。

主页五种语言共用访客和浏览计数，数据保存在 Cloudflare Durable Object 中。访客数通过一年期的同站 Cookie 估算，Cookie 只记录浏览器是否来过。清除 Cookie 或换浏览器后会重新计为一位访客。每次打开启用 JavaScript 的主页会增加一次浏览量，数字从 Worker 上线后起算。

运行 `npm run preview:worker`，可在 `http://127.0.0.1:8787/` 预览完整的计数功能。本地 Wrangler 和线上 Worker 各自保存计数。
