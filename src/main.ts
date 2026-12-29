import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 手动导入 Toast 函数式组件的 css 样式
import 'vant/es/toast/style'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
