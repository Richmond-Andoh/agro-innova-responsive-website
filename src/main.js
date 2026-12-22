import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/reveal.js'
import MotionItem from './components/MotionItem.vue'
import './style.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.component('MotionItem', MotionItem)
app.mount('#app')
