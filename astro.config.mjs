import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://stork-nav.app',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  trailingSlash: 'always',
  redirects: { '/roadmap/': '/docs/roadmap/' },
  integrations: [
    starlight({
      title: 'STORK',
      components: {
        SiteTitle: './src/components/starlight/SiteTitle.astro',
        Head: './src/components/starlight/Head.astro',
        MarkdownContent: './src/components/starlight/MarkdownContent.astro',
        MobileMenuToggle: './src/components/starlight/MobileMenuToggle.astro',
      },
      favicon: '/assets/favicon.png',
      customCss: ['./src/starlight.css'],
      sidebar: [
        { label: 'STORK website', link: '/' },
        { label: 'Documentation overview', link: '/docs/' },
        {
          label: 'Guides',
          items: [
            'docs/getting-started',
            'docs/navigation',
            'docs/app-features',
            'docs/data-sources',
            'docs/traffic',
            'docs/hardware-architecture',
            'docs/licensing',
            'docs/safety',
            'docs/contributing',
            'docs/roadmap',
          ],
        },
      ],
    }),
  ],
});
