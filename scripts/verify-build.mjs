import { readFile, readdir, access } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import { parse } from 'parse5';
import { defaultLocale, locales } from '../src/data/locales.ts';

const root = resolve('dist');
const origin = 'https://orechou.com';
const homepages = new Map(locales.map((locale) => [`${locale.path.slice(1)}index.html`, locale]));
const seenHomepages = new Set();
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
  const locale = homepages.get(file);
  if (locale) seenHomepages.add(file);
  const doc = parse(await readFile(path, 'utf8'));
  const ids = new Set();
  const links = [];
  const alternates = new Map();
  const pickerLinks = new Map();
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
    if (node.tagName === 'html' && attributes.lang !== (locale || defaultLocale).code) errors.push(`页面语言错误：${file}`);
    if (node.tagName === 'link' && attributes.rel === 'canonical') canonical = attributes.href;
    if (node.tagName === 'link' && attributes.rel === 'alternate' && attributes.hreflang) {
      if (alternates.has(attributes.hreflang)) errors.push(`重复的语言版本：${file} (${attributes.hreflang})`);
      alternates.set(attributes.hreflang, attributes.href);
    }
    if (node.tagName === 'a' && attributes.lang && attributes.hreflang) {
      if (attributes.lang !== attributes.hreflang) errors.push(`语言入口标记错误：${file} (${attributes.hreflang})`);
      pickerLinks.set(attributes.hreflang, attributes);
    }
    for (const child of node.childNodes || []) walk(child, hidden);
  }
  walk(doc);
  if (locale) {
    if (canonical !== new URL(locale.path, origin).href) errors.push(`规范地址错误：${file}`);
    for (const [code, target] of [...locales.map((other) => [other.code, other.path]), ['x-default', defaultLocale.path]]) {
      const href = alternates.get(code);
      if (href !== new URL(target, origin).href) errors.push(`语言版本地址错误：${file} (${code})`);
    }
    for (const { code, path: target } of locales) {
      const link = pickerLinks.get(code);
      const current = code === locale.code ? 'page' : undefined;
      if (link?.href !== target || link['aria-current'] !== current) errors.push(`语言切换链接错误：${file} (${code})`);
    }
  }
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
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
for (const [file, locale] of homepages) {
  if (!seenHomepages.has(file)) errors.push(`缺少语言页面：${locale.path}`);
  if (!sitemapUrls.has(new URL(locale.path, origin).href)) errors.push(`站点地图缺少语言页面：${locale.path}`);
}
if (errors.length) throw new Error([...new Set(errors)].join('\n'));
console.log(`验证完成：${seenHomepages.size} 种语言、${pages} 个 HTML 页面、${characters} 个文字字符；语言标记、站点地图、锚点和本地资源均通过。`);
