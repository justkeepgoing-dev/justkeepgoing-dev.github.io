import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import KhBlock from './components/KhBlock.vue'
import KhMermaid from './components/KhMermaid.vue'
import KhHome from './components/KhHome.vue'
import KhRecent from './components/KhRecent.vue'
import KhCategory from './components/KhCategory.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('KhBlock', KhBlock)
    app.component('KhMermaid', KhMermaid)
    app.component('KhHome', KhHome)
    app.component('KhRecent', KhRecent)
    app.component('KhCategory', KhCategory)
  },
} satisfies Theme
