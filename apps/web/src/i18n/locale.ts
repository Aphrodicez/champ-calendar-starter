export const locales = ['th', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'th';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

// ค่าจาก cookie เชื่อไม่ได้: ไม่รู้จักก็กลับเป็นภาษาไทย
export function resolveLocale(value: string | undefined): Locale {
  return locales.includes(value as Locale) ? (value as Locale) : defaultLocale;
}
