// The lokxy.io site: the landing page (src/pages/index.astro) and the docs, which live in
// paulojmdias/lokxy's docs/ as plain Markdown and are copied into src/content/docs by scripts/sync-docs.mjs.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const page = (slug, label) => ({ slug, label });

export default defineConfig({
  site: 'https://lokxy.io',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Lokxy',
      description: 'Open-source proxy for Loki: query many Loki backends through one endpoint.',
      logo: { light: './src/assets/lokxy-logo.svg', dark: './src/assets/lokxy-logo-dark.svg', alt: '', replacesTitle: true },
      favicon: '/assets/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/paulojmdias/lokxy' }],
      editLink: { baseUrl: 'https://github.com/paulojmdias/lokxy/edit/main/docs/' },
      lastUpdated: true,
      disable404Route: true, // src/pages/404.astro
      customCss: [
        '@fontsource/inter/latin-400.css',
        '@fontsource/inter/latin-600.css',
        '@fontsource/space-grotesk/latin-600.css',
        '@fontsource/space-grotesk/latin-700.css',
        '@fontsource/jetbrains-mono/latin-400.css',
        './src/theme.css',
      ],
      expressiveCode: {
        styleOverrides: {
          borderRadius: '6px',
          borderColor: 'var(--lx-border)',
          codeBackground: 'var(--lx-surface)',
          frames: {
            frameBoxShadowCssValue: 'none',
            terminalBackground: 'var(--lx-surface)',
            terminalTitlebarBackground: 'var(--lx-surface)',
            terminalTitlebarBorderBottomColor: 'var(--lx-border)',
          },
        },
      },
      components: { Head: './src/components/Head.astro', PageTitle: './src/components/PageTitle.astro' },
      head: [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/assets/favicon-48.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/assets/apple-touch-icon.png' } },
      ],
      sidebar: [
        { label: 'Start here', items: [page('overview', 'Overview'), page('install', 'Install'), page('getting-started', 'Getting started')] },
        { label: 'Configure', items: [page('configuration', 'Configuration'), page('partial-results', 'Partial results'), page('reloading', 'Reloading')] },
        { label: 'Operate', items: [page('helm', 'Helm chart'), page('metrics', 'Metrics'), page('tracing', 'Tracing')] },
        { label: 'Reference', items: [page('api', 'API')] },
      ],
    }),
  ],
});
