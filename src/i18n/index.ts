import { watch } from 'vue'
import { createI18n } from 'vue-i18n'
import en from './en'
import fr from './fr'

export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]

const STORAGE_KEY = 'locale'

function initialLocale(): Locale {
  const candidates = [localStorage.getItem(STORAGE_KEY), ...navigator.languages]
  for (const candidate of candidates) {
    const match = locales.find((locale) => candidate?.toLowerCase().startsWith(locale))
    if (match) return match
  }
  return 'en'
}

const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { en, fr },
})

watch(
  i18n.global.locale,
  (locale) => {
    document.documentElement.lang = locale
  },
  { immediate: true },
)

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  localStorage.setItem(STORAGE_KEY, locale)
}

export default i18n
