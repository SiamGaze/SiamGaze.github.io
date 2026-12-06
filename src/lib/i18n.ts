export const locales = ['zh', 'en'] as const;
export type Locale = (typeof locales)[number];

export const otherLocale: Record<Locale, Locale> = { zh: 'en', en: 'zh' };

export const htmlLang: Record<Locale, string> = { zh: 'zh-CN', en: 'en' };
export const ogLocale: Record<Locale, string> = { zh: 'zh_CN', en: 'en_US' };

/** 去掉 /en 前缀，得到语言无关的路径（以 / 结尾，与 build.format=directory 一致） */
export function stripLocale(pathname: string): string {
  const p = pathname.replace(/^\/en(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

/** 给路径加上目标语言前缀：zh → /，en → /en */
export function withLocale(locale: Locale, pathname: string): string {
  const base = stripLocale(pathname);
  if (locale === 'zh') return base;
  return base === '/' ? '/en/' : `/en${base}`;
}

/** 当前页在另一语言下的地址（语言切换器用） */
export function switchHref(pathname: string, current: Locale): string {
  return withLocale(otherLocale[current], pathname);
}

/** docs 集合里某语言的笔记 id 前缀 */
export function docsPrefix(locale: Locale): string {
  return locale === 'zh' ? 'notes/' : 'en/notes/';
}
