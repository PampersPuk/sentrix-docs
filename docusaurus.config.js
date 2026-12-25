const {themes: prismThemes} = require('prism-react-renderer');

module.exports = {
  title: 'SentrixCore',
  tagline: 'Документация SentrixCore',
  favicon: 'img/favicon.svg',
  url: process.env.SENTRIX_SITE_URL || 'https://sentrix-matrix.ru',
  baseUrl: process.env.SENTRIX_BASE_URL || '/',
  organizationName: 'PampersPuk',
  projectName: 'sentrix-docs',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: 'docs',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexPages: true,
        language: ['ru', 'en'],
        explicitSearchResultPath: true,
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      hideOnScroll: false,
      title: 'SentrixCore',
      logo: {
        alt: 'SentrixCore',
        src: 'img/logo.svg',
      },
      items: [],
    },
    footer: {
      style: 'dark',
      links: [
        {label: 'Прогнозы', to: '/docs/guides/predictions'},
        {label: 'Права и доступ', to: '/docs/guides/access'},
        {label: 'Ограничения', to: '/docs/limits'},
        {label: 'Обновления', to: '/docs/updates'},
        {label: 'Обратная связь', to: '/docs/feedback'},
      ],
      copyright: 'SentrixCore © 2026. Не связано с Twitch.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
    docs: {
      sidebar: {
        hideable: false,
        autoCollapseCategories: false,
      },
    },
  },
};
