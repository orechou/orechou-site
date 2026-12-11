# OreChou 个人主页

简体中文主页由短简介和一张配图组成。字体和配色沿用 `hugo-theme-kami`，外观随系统切换。布局参考 [Polebug](https://polebug.com/)。

## 开发与验证

需要 Node.js 22.23.4 或更高版本（CI 使用 Node.js 24）和 pnpm 12.28.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm build
pnpm preview
```

如果 macOS 上的 `pnpm dev` 报 `Cannot find native binding`，先用 `node -p 'process.execPath'` 确认当前运行时。ChatGPT.app 内置的 Node 可能因 macOS 签名校验无法加载 Rolldown。使用 Homebrew 安装的 Node.js 24 时，可以用以下命令启动。

```sh
PATH="$(brew --prefix node@24)/bin:$PATH" pnpm dev
```

- `src/data/site.ts` 存放个人链接和简体中文文案。
- `src/components/Homepage.astro` 和 `src/styles/global.css` 控制布局、屏幕尺寸适配和页面字体。
- `scripts/build-fonts.mjs` 从 Fontsource 的 Noto Serif SC 分包提取实际使用的汉字和标点。开发、检查和构建会自动生成字体。开发服务器运行期间修改文案后，可另跑一次 `pnpm fonts`。
- `scripts/verify-build.mjs` 核对中文首页、404、canonical、站点地图、锚点与本地资源。
- [素材说明](ASSETS.md) · [验收记录](VALIDATION.md)

## 博客和部署

博客入口默认指向 `https://blog.orechou.com`。如需覆盖地址，可在构建时设置 `PUBLIC_BLOG_URL`。

Astro 将页面、字体和图片优化结果输出到 `dist/`。`wrangler.jsonc` 已配置 Cloudflare Workers Static Assets，可以先用预览域名检查。正式域名、旧地址跳转和 Hugo 博客按[部署与域名迁移](../docs/deployment.md)的顺序处理。

主页的访客和浏览计数保存在 Cloudflare Durable Object 中。访客数通过一年期的同站 Cookie 估算，Cookie 只记录浏览器是否来过。清除 Cookie 或换浏览器后会重新计为一位访客。每次打开启用 JavaScript 的主页会增加一次浏览量，数字从 Worker 上线后起算。

运行 `pnpm preview:worker`，可在 `http://127.0.0.1:8787/` 预览完整的计数功能。本地 Wrangler 和线上 Worker 各自保存计数。
