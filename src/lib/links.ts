const configuredBlogUrl = import.meta.env.PUBLIC_BLOG_URL || 'https://blog.orechou.com';
const blogOrigin = new URL(configuredBlogUrl).origin;

export function blogUrl(path = '/') {
  return new URL(path, `${blogOrigin}/`).href;
}
