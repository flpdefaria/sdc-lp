import '@fontsource/anton/latin-400.css'
import '@fontsource/bowlby-one/latin-400.css'
import '@fontsource/permanent-marker/latin-400.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-700.css'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/space-mono/latin-700.css'
import './assets/main.css'
import './assets/effects.css'

import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './directives/reveal'

createApp(App).directive('reveal', reveal).mount('#app')
