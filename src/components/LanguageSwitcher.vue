<template>
  <div class="lang-dropdown" ref="dropdownRef" @keydown.esc="close(true)">
    <button
      ref="pillRef"
      type="button"
      class="lang-pill"
      aria-haspopup="listbox"
      :aria-expanded="dropdownOpen"
      :aria-label="t('languageSwitcher.label')"
      @click="toggle"
      @keydown.down.prevent="open"
    >
      <span class="lang-flag" :class="`lang-flag--${currentLocale.code}`" aria-hidden="true" />
      <span class="lang-code">{{ currentLocale.short }}</span>
      <svg class="lang-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          d="M5.5 7.5a.75.75 0 0 1 1.06 0L10 10.94l3.44-3.44a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 0 1 0-1.06Z"
        />
      </svg>
    </button>

    <div v-if="dropdownOpen" class="lang-menu" @keydown="onMenuKeydown">
      <div class="lang-menu__label">{{ t('languageSwitcher.label') }}</div>
      <ul role="listbox" :aria-label="t('languageSwitcher.label')">
        <li v-for="lang in locales" :key="lang.code" role="presentation">
          <button
            type="button"
            role="option"
            ref="itemRefs"
            class="lang-menu__item"
            :class="{ active: locale === lang.code }"
            :aria-selected="locale === lang.code"
            :tabindex="locale === lang.code ? 0 : -1"
            @click="setLocale(lang.code)"
          >
            <span class="lang-flag" :class="`lang-flag--${lang.code}`" aria-hidden="true" />
            {{ lang.label }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, type AppLocale } from '@/i18n'

defineOptions({ name: 'LanguageSwitcher' })

const { t, locale } = useI18n()

const dropdownOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const pillRef = ref<HTMLButtonElement | null>(null)
const itemRefs = ref<HTMLButtonElement[]>([])

const localeMeta: Record<AppLocale, { label: string; short: string }> = {
  'pt-BR': { label: 'Português (BR)', short: 'PT' },
  'en-US': { label: 'English (US)', short: 'EN' }
}

const locales = SUPPORTED_LOCALES.map((code) => ({ code, ...localeMeta[code] }))

const currentLocale = computed(() => locales.find((l) => l.code === locale.value) ?? locales[0]!)

const focusItem = (index: number) => {
  const total = itemRefs.value.length
  itemRefs.value[(index + total) % total]?.focus()
}

const open = async () => {
  dropdownOpen.value = true
  await nextTick()
  focusItem(locales.findIndex((l) => l.code === locale.value))
}

const close = (returnFocus = false) => {
  if (!dropdownOpen.value) return
  dropdownOpen.value = false
  if (returnFocus) pillRef.value?.focus()
}

const toggle = () => (dropdownOpen.value ? close() : open())

const setLocale = (code: AppLocale) => {
  locale.value = code
  try {
    localStorage.setItem('locale', code)
  } catch {}
  document.documentElement.lang = code
  close(true)
}

const onMenuKeydown = (e: KeyboardEvent) => {
  const current = itemRefs.value.findIndex((el) => el === document.activeElement)
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      focusItem(current + 1)
      break
    case 'ArrowUp':
      e.preventDefault()
      focusItem(current - 1)
      break
    case 'Home':
      e.preventDefault()
      focusItem(0)
      break
    case 'End':
      e.preventDefault()
      focusItem(itemRefs.value.length - 1)
      break
    case 'Tab':
      close()
      break
  }
}

const handleOutsideClick = (e: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) close()
}

onMounted(() => document.addEventListener('mousedown', handleOutsideClick))
onBeforeUnmount(() => document.removeEventListener('mousedown', handleOutsideClick))
</script>

<style scoped>
.lang-dropdown {
  position: relative;
  display: inline-block;
}

.lang-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: var(--c-card);
  color: var(--c-text);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  transition:
    border-color 0.15s,
    color 0.15s;
}

.lang-pill:hover {
  border-color: var(--c-text-faint);
  color: #fff;
}

.lang-flag {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
}

.lang-flag--pt-BR {
  background: linear-gradient(135deg, #22c55e 0%, #eab308 50%, #22c55e 100%);
}

.lang-flag--en-US {
  background: linear-gradient(135deg, #3b82f6 0%, #fff 50%, #ef4444 100%);
}

.lang-code {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.lang-chevron {
  width: 14px;
  height: 14px;
  color: var(--c-text-faint);
}

.lang-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  width: 10rem;
  border-radius: 12px;
  border: 1px solid var(--c-border);
  background: var(--c-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  z-index: 100;
}

.lang-menu__label {
  padding: 8px 14px 4px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-text-faint);
}

.lang-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.lang-menu ul li + li {
  border-top: 1px solid var(--c-border);
}

.lang-menu__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 9px 14px;
  background: none;
  border: none;
  color: var(--c-text);
  font-size: 0.82rem;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.1s,
    color 0.1s;
}

.lang-menu__item:hover {
  background: var(--c-border);
  color: #fff;
}

.lang-menu__item.active {
  color: var(--c-primary-light);
  font-weight: 600;
}
</style>
