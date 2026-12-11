import { createI18n } from 'vue-i18n'
import ptBR from './locales/pt-BR'
import enUS from './locales/en-US'

export type MessageSchema = typeof ptBR
export type AppLocale = 'pt-BR' | 'en-US'

export const SUPPORTED_LOCALES: AppLocale[] = ['pt-BR', 'en-US']
const DEFAULT_LOCALE: AppLocale = 'pt-BR'

function isSupported(value: string | null): value is AppLocale {
  return SUPPORTED_LOCALES.includes(value as AppLocale)
}

function detectLocale(): AppLocale {
  const saved = localStorage.getItem('locale')
  if (isSupported(saved)) return saved

  const browser = navigator.language?.toLowerCase() ?? ''
  if (browser.startsWith('en')) return 'en-US'
  if (browser.startsWith('pt')) return 'pt-BR'
  return DEFAULT_LOCALE
}

export const i18n = createI18n<[MessageSchema], AppLocale>({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    'pt-BR': ptBR,
    'en-US': enUS
  }
})

document.documentElement.lang = i18n.global.locale

export default i18n
