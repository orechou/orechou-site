import { readFile, readdir, access } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import { parse } from 'parse5';

const root = resolve('dist');
const homepageUrl = 'https://orechou.com/';
const expectedPages = new Set(['index.html', '404.html']);
const errors = [];
let characters = 0;
let pages = 0;

async function files(path) {
  const entries = await readdir(path, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => entry.isDirectory() ? files(join(path, entry.name)) : [join(path, entry.name)]))).flat();
}

for (const path of (await files(root)).filter((file) => file.endsWith('.html'))) {
  pages++;
  const file = relative(root, path).split('\\').join('/');
  if (!expectedPages.delete(file)) errors.push(`发现多余的 HTML 页面：${file}`);
  const doc = parse(await readFile(path, 'utf8'));
  const ids = new Set();
  const links = [];
  let canonical;
  function walk(node, skip = false) {
    const attributes = Object.fromEntries((node.attrs || []).map((attr) => [attr.name, attr.value]));
    if (attributes.id) ids.add(attributes.id);
    const hidden = skip || ['script', 'style'].includes(node.tagName) || attributes['aria-hidden'] === 'true';
    if (node.nodeName === '#text' && !hidden) {
      for (const char of node.value) {
        if (/\s/u.test(char)) continue;
        characters++;
      }
    }
    for (const key of ['href', 'src', 'poster']) {
      if (attributes[key]) links.push(attributes[key]);
    }
    if (node.tagName === 'html' && attributes.lang !== 'zh-CN') errors.push(`页面语言错误：${file}`);
    if (node.tagName === 'link' && attributes.rel === 'canonical') canonical = attributes.href;
    if (node.tagName === 'link' && attributes.rel === 'alternate' && attributes.hreflang) {
      errors.push(`发现多余的语言版本：${file} (${attributes.hreflang})`);
    }
    for (const child of node.childNodes || []) walk(child, hidden);
  }
  walk(doc);
  if (file === 'index.html' && canonical !== homepageUrl) errors.push(`规范地址错误：${file}`);
  for (const link of links) {
    if (link.startsWith('#')) {
      if (!ids.has(link.slice(1))) errors.push(`失效页面锚点：${link} (${path})`);
    } else if (!/^(?:https?:|mailto:|data:|\/\/)/.test(link)) {
      const pathname = decodeURIComponent(link.split(/[?#]/)[0]);
      if (!pathname) continue;
      const target = pathname.startsWith('/') ? join(root, pathname) : resolve(dirname(path), pathname);
      try { await access(target.endsWith('/') ? join(target, 'index.html') : target); }
      catch { errors.push(`缺少本地资源：${link} (${path})`); }
    }
  }
}
const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length !== 1 || sitemapUrls[0] !== homepageUrl) {
  errors.push(`站点地图应仅包含首页：${homepageUrl}`);
}
for (const file of expectedPages) errors.push(`缺少页面：${file}`);
if (errors.length) throw new Error([...new Set(errors)].join('\n'));
console.log(`验证完成：${pages} 个简体中文 HTML 页面、${characters} 个文字字符。语言标记、站点地图、锚点和本地资源均通过。`);
