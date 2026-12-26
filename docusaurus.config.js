const {themes: prismThemes} = require('prism-react-renderer');

module.exports = {
  title: 'SentrixCore',
  tagline: 'Документация SentrixCore',
  favicon: 'img/favicon.svg',
  url: process.env.SENTRIX_SITE_URL || 'https://pamperspuk.github.io',
  baseUrl: process.env.SENTRIX_BASE_URL || '/sentrix-docs/',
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
      items: [
        {type: 'search', position: 'right'},
        {href: 'https://github.com/PampersPuk', label: 'GitHub', position: 'right', className: 'sentrix-github-link', 'aria-label': 'GitHub профиля PampersPuk'},
      ],
    },
    footer: {
      style: 'dark',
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
