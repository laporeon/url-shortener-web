import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/main.css'

import App from './App.vue'
import { createApp } from 'vue'
import i18n from '@/i18n'

const app = createApp(App)
app.use(i18n)
app.mount('#app')
