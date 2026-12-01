import { mount } from 'svelte'
import { inject } from '@vercel/analytics'
import '@fontsource/orbitron/latin-700.css'
import '@fontsource/orbitron/latin-900.css'
import '@fontsource/nosifer/latin-400.css'
import '@fontsource/creepster/latin-400.css'
import '@fontsource/butcherman/latin-400.css'
import './app.css'
import App from './App.svelte'

// Initialize Vercel Web Analytics (tracks visitors and page views in production via /_vercel/insights)
inject({
  framework: 'svelte',
  mode: import.meta.env.PROD ? 'production' : 'development',
})

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
