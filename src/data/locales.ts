export const locales = [
  { code: 'zh-CN', path: '/', label: '简体中文', ogLocale: 'zh_CN' },
  { code: 'zh-Hant', path: '/zh-tw/', label: '繁體中文', ogLocale: 'zh_TW' },
  { code: 'en', path: '/en/', label: 'English', ogLocale: 'en_US' },
  { code: 'ja', path: '/ja/', label: '日本語', ogLocale: 'ja_JP' },
  { code: 'ko', path: '/ko/', label: '한국어', ogLocale: 'ko_KR' },
] as const;

export type Locale = (typeof locales)[number];
export type LocaleCode = Locale['code'];
export const defaultLocale = locales[0];
