import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkRoadmap, {
  remarkHardwareStatus,
} from './src/plugins/remark-roadmap';

export default defineConfig({
  site: 'https://stork-nav.app',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkRoadmap, remarkHardwareStatus] },
  redirects: {
    '/roadmap/': '/docs/roadmap/',
    '/docs/app-features/': '/docs/features/',
  },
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
          label: 'Start here',
          items: [
            'docs/getting-started',
            'docs/features',
            'docs/safety',
            'docs/data-sources',
          ],
        },
        {
          label: 'Navigation & maps',
          collapsed: true,
          items: ['docs/navigation', 'docs/aviation-map'],
        },
        {
          label: 'Traffic & airspace',
          collapsed: true,
          items: ['docs/traffic'],
        },
        {
          label: 'Connected equipment',
          collapsed: true,
          items: ['docs/hardware-architecture'],
        },
        {
          label: 'Project',
          collapsed: true,
          items: ['docs/contributing', 'docs/roadmap', 'docs/licensing'],
        },
      ],
    }),
  ],
});
