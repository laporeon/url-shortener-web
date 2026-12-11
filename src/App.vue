<template>
  <main
    class="container d-flex flex-column justify-content-center align-items-center min-vh-100 py-4"
  >
    <div class="app-column w-100">
      <div class="text-end mb-3">
        <LanguageSwitcher />
      </div>
      <Header />
      <Form />
      <Footer />
    </div>
  </main>
</template>

<script setup lang="ts">
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import Header from './components/Header.vue'
import Form from './components/Form.vue'
import Footer from './components/Footer.vue'
</script>

<style scoped>
.app-column {
  max-width: 24rem;
}
</style>
