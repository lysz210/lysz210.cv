import { createI18n } from 'vue-i18n';

export const SUPPORTED_LOCALES = ['en', 'it'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const i18n = createI18n({
  legacy: false,
  locale: 'en' satisfies SupportedLocale,
  fallbackLocale: 'en' satisfies SupportedLocale,
  availableLocales: [...SUPPORTED_LOCALES],
  messages: {
    en: {},
    it: {},
  },
});
