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
        Search: './src/components/starlight/Search.astro',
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
            'docs/glossary',
          ],
        },
        {
          label: 'Navigation & maps',
          collapsed: true,
          items: [
            'docs/aviation-map',
            'docs/offline-maps',
            'docs/map-search',
            'docs/route-planning',
            'docs/saved-places',
            'docs/navigation',
          ],
        },
        {
          label: 'Traffic & airspace',
          collapsed: true,
          items: ['docs/airports-airspaces', 'docs/traffic'],
        },
        {
          label: 'Weather & daylight',
          collapsed: true,
          items: [
            'docs/route-weather',
            'docs/weather-radar',
            'docs/clock-daylight',
          ],
        },
        {
          label: 'Instruments & records',
          collapsed: true,
          items: [
            'docs/flight-instruments',
            'docs/instrument-limits',
            'docs/flight-recording',
            'docs/system-status',
          ],
        },
        {
          label: 'Profiles & display',
          collapsed: true,
          items: ['docs/profiles', 'docs/display-layout'],
        },
        {
          label: 'Connected equipment',
          collapsed: true,
          items: [
            'docs/gateway-connection',
            'docs/engine-instruments',
            'docs/vhf-radio',
            'docs/instrument-management',
            'docs/firmware-updates',
            'docs/dronecan-tools',
            'docs/dronecan-generator',
            'docs/dronecan-graphs',
            'docs/dronecan-messages',
            'docs/dronecan-files',
            'docs/hardware-architecture',
            'docs/dronecan-airspeed',
            'docs/dronecan-bridge',
            'docs/rdac-vd-emulator',
          ],
        },
        {
          label: 'Project',
          collapsed: true,
          items: [
            'docs/contributing',
            'docs/roadmap',
            'docs/licensing',
            { label: 'Community', link: 'https://community.stork-nav.app/' },
          ],
        },
      ],
    }),
  ],
});
