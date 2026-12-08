const configuredBlogUrl = import.meta.env.PUBLIC_BLOG_URL || 'https://www.orechou.com';
const blogOrigin = new URL(configuredBlogUrl).origin;

export function blogUrl(path = '/') {
  return new URL(path, `${blogOrigin}/`).href;
}
