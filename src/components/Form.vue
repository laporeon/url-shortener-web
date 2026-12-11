<template>
  <form @submit.prevent="generateShortUrl" class="form main-card p-5 rounded" :aria-busy="loading">
    <div class="input-group">
      <label for="url" class="form-label mb-2 d-block fs-6">{{ t('form.originalUrlLabel') }}</label>
      <input
        id="url"
        ref="urlInput"
        v-model="originalUrl"
        type="url"
        :placeholder="t('form.originalUrlPlaceholder')"
        class="p-2 rounded text-white fs-6 mb-3"
        :class="{ 'is-invalid': originalUrlError }"
        :aria-invalid="!!originalUrlError"
        :aria-describedby="originalUrlError ? 'url-error' : undefined"
      />
    </div>
    <span v-if="originalUrlError" id="url-error" class="text-danger mb-3 d-block" role="alert">{{
      originalUrlError
    }}</span>

    <div class="input-group">
      <label for="expiration" class="form-label mb-2 d-block fs-6">{{
        t('form.expirationDateLabel')
      }}</label>
      <input
        id="expiration"
        ref="expirationInput"
        v-model="expirationDate"
        type="date"
        :min="minExpirationDate"
        class="p-2 rounded text-white fs-6 mb-3"
        :class="{ 'is-invalid': expirationDateError }"
        :aria-invalid="!!expirationDateError"
        :aria-describedby="expirationDateError ? 'expiration-error' : undefined"
      />
    </div>
    <span
      v-if="expirationDateError"
      id="expiration-error"
      class="text-danger mb-3 d-block"
      role="alert"
    >
      {{ expirationDateError }}
    </span>

    <span v-if="generalError" class="text-danger mb-3 d-block text-center" role="alert">
      {{ generalError }}
    </span>

    <button
      type="submit"
      :disabled="!canSubmit"
      class="btn btn-primary text-white rounded fw-bolder p-2 w-100"
    >
      {{ loading ? t('form.submitting') : t('form.submitButton') }}
    </button>

    <ShortUrlResult ref="result" :shortUrl="shortUrl" :expiresAt="expiresAt" />
  </form>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import ShortUrlResult from './ShortUrlResult.vue'
import api from '@/config/api'
import { parseApiError } from '@/utils/errors'

defineOptions({ name: 'UrlForm' })

const { t } = useI18n()

const originalUrl = ref('')
const expirationDate = ref('')
const shortUrl = ref('')
const expiresAt = ref('')
const originalUrlError = ref('')
const expirationDateError = ref('')
const generalError = ref('')
const loading = ref(false)

const urlInput = ref<HTMLInputElement>()
const expirationInput = ref<HTMLInputElement>()
const result = ref<InstanceType<typeof ShortUrlResult>>()

const canSubmit = computed(() => originalUrl.value.trim() !== '' && !loading.value)

const minExpirationDate = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
})

const translate = (key?: string) => (key ? t(`errors.${key}`) : '')

watch(originalUrl, () => (originalUrlError.value = ''))
watch(expirationDate, () => (expirationDateError.value = ''))

const generateShortUrl = async () => {
  if (!canSubmit.value) return

  originalUrlError.value = ''
  expirationDateError.value = ''
  generalError.value = ''
  loading.value = true

  try {
    const { data } = await api.generateShortUrl({
      originalUrl: originalUrl.value.trim(),
      expirationDate: expirationDate.value
    })
    shortUrl.value = data.shortUrl
    expiresAt.value = data.expiresAt

    originalUrl.value = ''
    expirationDate.value = ''

    await nextTick()
    result.value?.focus()
  } catch (error: unknown) {
    const { fields, general } = parseApiError(error)

    originalUrlError.value = translate(fields.originalUrl)
    expirationDateError.value = translate(fields.expirationDate)
    generalError.value = translate(general)

    await nextTick()
    if (originalUrlError.value) urlInput.value?.focus()
    else if (expirationDateError.value) expirationInput.value?.focus()
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.main-card {
  background: var(--c-card);
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.17);
  border: 1px solid var(--c-border-subtle);
}

.form-label {
  color: var(--c-text) !important;
}

.input-group input {
  width: 100%;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  transition: border-color 0.2s;
}

.input-group input:focus {
  outline: none;
  border-color: var(--c-primary);
}

.input-group input.is-invalid {
  border-color: var(--c-danger);
}

button:disabled {
  background: var(--c-border);
  cursor: not-allowed;
}
</style>
