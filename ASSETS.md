# 图片、字体与图标

| 文件 | 来源与用途 |
| --- | --- |
| `src/assets/cassini-saturn-shadow.jpg` | 首页配图，卡西尼号拍摄的土星与光环。 |
| `public/brand/mark-light.svg`、`public/brand/mark-dark.svg` | 取自 `docs/design/orechou-logo/orechou-logo.zip`，用于浅色和深色页眉。 |
| `public/favicon.svg`、`public/favicon.ico`、`public/apple-touch-icon.png` | 取自 `docs/design/orechou-logo/orechou-icon-sizes.zip`，用于浏览器标签和 iOS 主屏幕。 |

Astro 在构建时为首页配图生成多个宽度的 WebP。

简体和繁体中文优先使用系统楷体，日语和韩语正文优先使用各自的系统衬线字体。缺少对应字形时回退到 [Noto Serif SC](https://fontsource.org/fonts/noto-serif-sc)、[TC](https://fontsource.org/fonts/noto-serif-tc)、[JP](https://fontsource.org/fonts/noto-serif-jp)、[KR](https://fontsource.org/fonts/noto-serif-kr) 的 WOFF2 子集。英文优先使用 Charter，回退到 [Source Serif 4](https://github.com/adobe-fonts/source-serif)。中文导航沿用楷体，其他语种的导航使用系统界面字体。随站分发的字体采用 SIL OFL 1.1，许可文本见 [`font-license.txt`](public/font-license.txt)。

图标来自 [Tabler Icons](https://github.com/tabler/tabler-icons)（MIT），构建时内嵌 SVG。
