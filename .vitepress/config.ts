import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Doc Hub',
  description: 'Personal documentation hub',
  base: '/doc-hub/',
  lastUpdated: true,

  srcExclude: ['**/README.md'],

  rewrites: {
    'packages/:pkg/src/:slug*': ':pkg/:slug*'
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Projects',
        items: [
          { text: 'Project A', link: '/project-a/' },
          { text: 'Project B', link: '/project-b/' }
        ]
      }
    ],

    sidebar: {
      '/project-a/': [
        {
          text: 'Project A',
          items: [
            { text: 'Introduction', link: '/project-a/' },
            { text: 'Getting Started', link: '/project-a/getting-started' }
          ]
        }
      ],
      '/project-b/': [
        {
          text: 'Project B',
          items: [
            { text: 'Introduction', link: '/project-b/' },
            { text: 'Getting Started', link: '/project-b/getting-started' }
          ]
        }
      ]
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ]
  }
})
