import { useNuxt } from '@nuxt/kit'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  // Nuxt Content, the prerendering, the feeds and the blocks for posts.
  extends: ['@eclipsefdn/solstice-nuxt/base'],

  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },

  // The deploy workflow passes the repository variable SITE_URL, when it is set.
  site: {
    url: process.env.SITE_URL || 'https://ericpoirier.ca',
    name: 'Eric Poirier',
  },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  // Nuxt Studio edits the files on disk during `npm run dev`. It needs a server
  // in production, which GitHub Pages doesn't have, so the build leaves it out.
  $development: {
    modules: ['nuxt-studio'],
    studio: {
      repository: {
        provider: 'github',
        instanceUrl: 'https://github.com',
        owner: 'ericpoirier',
        repo: 'ericpoirier.github.io',
        branch: 'main',
      },
    },
  },

  solstice: {
    locale: 'en-CA',
    features: {
      // Eclipse Foundation services.
      newsroom: false,
      membership: false,
      cookieConsent: false,
      hubspot: false,
      youtube: false,
      // The site has its own search and its own light/dark button.
      search: false,
      colorMode: false,
      motion: false,
    },
  },

  // One static social media image for every page (public/social-image.png).
  ogImage: { enabled: false },

  fonts: {
    families: [
      { name: 'Cormorant Infant', provider: 'google', weights: [600, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'] },
      { name: 'Host Grotesk', provider: 'google', weights: [400, 600, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'] },
    ],
  },

  // The base layer turns code highlighting off.
  content: {
    build: {
      markdown: {
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['bash', 'css', 'diff', 'html', 'js', 'json', 'less', 'md', 'php', 'sql', 'toml', 'ts', 'twig', 'vue', 'yaml'],
        },
      },
    },
  },

  nitro: {
    // Skips the base layer's RSS feeds, which name the Eclipse Foundation as their
    // author. This site's are in server/routes/.
    ignore: ['middleware/feeds.ts'],
    prerender: {
      // The home page adds every page and post (app/pages/index.vue).
      routes: ['/articles/index.xml'],
      // Without its slash the address is a redirect, which would be written to
      // the same file as the page.
      ignore: [/^\/articles$/],
    },
  },

  hooks: {
    // The base layer's Eclipse event pages.
    'pages:extend'(pages) {
      const index = pages.findIndex(page => page.name === 'events-event')
      if (index >= 0) pages.splice(index, 1)
    },
    // The base layer hides the code block from Studio's `/` menu.
    'modules:done'() {
      const { studio } = useNuxt().options.runtimeConfig.public as { studio?: { commands?: { exclude?: string[] } } }
      if (studio?.commands?.exclude) studio.commands.exclude = studio.commands.exclude.filter(name => name !== 'codeBlock')
    },
  },
})
