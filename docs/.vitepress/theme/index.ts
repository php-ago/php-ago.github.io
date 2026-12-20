import type { Theme } from 'vitepress'
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import VersionSwitcher from '@viteplus/versions/components/version-switcher.component.vue';
import VersionBanner from '@viteplus/versions/components/version-banner.component.vue';
import '@/main.css'

export default {
    extends: DefaultTheme,
    Layout: () => h(DefaultTheme.Layout, null, {
        'layout-top': () => h(VersionBanner) 
    }),
    enhanceApp({ app }) {
        app.component('VersionSwitcher', VersionSwitcher)
    },
} satisfies Theme
