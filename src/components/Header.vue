<template>
  <header class="text-center mb-5">
    <div class="d-flex align-items-center justify-content-center gap-3 mb-4">
      <div class="logo d-flex align-items-center justify-content-center rounded fs-4">
        <span class="text-white fw-bold">E</span>
      </div>
      <h1 class="display-4 text-white m-0 fw-bolder">Encurtei</h1>
    </div>
    <p class="text-secondary m-0">{{ t('header.tagline') }}</p>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineOptions({ name: 'AppHeader' })

const { t } = useI18n()
</script>

<style scoped>
.text-secondary {
  color: var(--c-text-secondary);
}

.logo {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--c-logo-from) 0%, var(--c-logo-to) 100%);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}
</style>
