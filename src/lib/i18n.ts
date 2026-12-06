export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const otherLocale: Record<Locale, Locale> = { en: 'zh', zh: 'en' };

export const htmlLang: Record<Locale, string> = { en: 'en', zh: 'zh-CN' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', zh: 'zh_CN' };

/** 去掉 /zh 前缀，得到语言无关的路径（英文为默认，根路径） */
export function stripLocale(pathname: string): string {
  const p = pathname.replace(/^\/zh(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

/** 给路径加上目标语言前缀：英文 → /，中文 → /zh */
export function withLocale(locale: Locale, pathname: string): string {
  const base = stripLocale(pathname);
  if (locale === 'en') return base;
  return base === '/' ? '/zh/' : `/zh${base}`;
}

/** 当前页在另一语言下的地址（语言切换器用） */
export function switchHref(pathname: string, current: Locale): string {
  return withLocale(otherLocale[current], pathname);
}

/** docs 集合里某语言的笔记 id 前缀 */
export function docsPrefix(locale: Locale): string {
  return locale === 'en' ? 'notes/' : 'zh/notes/';
}
