import './assets/main.css'

import { createApp, provide } from 'vue'
import { createPinia } from 'pinia'
import {plugin, defaultConfig} from '@formkit/vue'
import config from '../formkit.config.js'

import App from './App.vue'
import router from './router'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-sugar.css'

const $toast = useToast({position:'top-right'})


const app = createApp(App)

app.provide('toast', $toast)

app.use(createPinia())
app.use(plugin, defaultConfig(config))
app.use(router)

app.mount('#app')
