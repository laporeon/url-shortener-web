<template>
  <footer class="mt-4 text-center text-secondary">
    <p>&copy; {{ currentYear }} {{ t('footer.rights') }}</p>
  </footer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

defineOptions({ name: 'AppFooter' })

const { t } = useI18n()

const currentYear = ref(new Date().getFullYear())
</script>
