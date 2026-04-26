import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { register as registerSwiper } from 'swiper/element/bundle'

import App from './App.vue'
import './styles/tailwind.css'
import './styles/animations.scss'

registerSwiper()

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
