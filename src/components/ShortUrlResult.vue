<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
  >
    <div v-if="shortUrl" class="result text-center mt-4 pt-4 border-top border-secondary">
      <div class="d-flex gap-2 align-items-center">
        <input
          :value="shortUrl"
          class="flex-grow-1 bg-dark border border-secondary rounded text-primary p-2"
          readonly
          ref="shortUrlInput"
          :aria-label="t('modal.shortUrlLabel')"
        />
        <button
          @click="copyToClipboard"
          :class="['btn', copied ? 'btn-success' : 'btn-primary']"
          :disabled="copied"
        >
          {{ copied ? t('modal.copied') : t('modal.copy') }}
        </button>
      </div>
      <p class="text-center fs-6 text-secondary">
        {{ t('modal.expiresAt', { date: formattedExpiresAtDate }) }}
      </p>
    </div>
  </transition>
</template>

<script setup lang="ts">
defineOptions({ name: 'ShortUrlResult' })

import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const props = defineProps<{
  shortUrl: string
  expiresAt: string
}>()

const copied = ref(false)
const shortUrlInput = ref<HTMLInputElement>()

defineExpose({ focus: () => shortUrlInput.value?.focus() })

const formattedExpiresAtDate = computed(() => {
  return new Intl.DateTimeFormat(locale.value, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(props.expiresAt))
})

const copyToClipboard = async () => {
  if (copied.value) return

  await navigator.clipboard.writeText(props.shortUrl)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<style scoped>
.bg-dark {
  background: var(--c-surface) !important;
  border: 1px solid var(--c-border) !important;
  color: var(--c-primary-light) !important;
}
</style>
