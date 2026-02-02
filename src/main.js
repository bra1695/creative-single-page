import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import './assets/animations.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

AOS.init({
  duration: 800,
  easing: 'ease-out',
  once: true
});

createApp(App).mount('#app')
