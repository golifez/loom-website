// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Loom · 多 Agent 工作台',
  tagline: '单根线很脆，织在一起才承重。',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  // 上线前替换为真实域名
  url: 'https://loom.example.com',
  baseUrl: '/',

  organizationName: 'loom',
  projectName: 'loom-website',

  onBrokenLinks: 'throw',
  // 首页为自定义 React 页面，3.x 的跨页锚点检查会误报（产物中 id 实际存在），降为告警
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // .md 按 CommonMark 解析（设计文档含大量花括号，避免被当成 JSX 表达式）；
  // .mdx 按 MDX 解析（整体架构页需要 import React 组件）
  markdown: {
    format: 'detect',
    hooks: {
      // 两个仓库的设计文档存在跨仓相对链接，未收录的允许告警不阻断构建
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      docs: {
        sidebar: {
          // 左侧边栏可整体折叠
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Loom',
        logo: {
          alt: 'Loom Logo',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/#loads', label: '产品能力', position: 'left'},
          {to: '/#scenarios', label: '应用场景', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: '文档',
          },
          {to: '/#faq', label: 'FAQ', position: 'left'},
          {
            to: '/#download',
            label: '免费下载',
            position: 'right',
            className: 'navbar-download',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '产品',
            items: [
              {label: '产品能力', to: '/#loads'},
              {label: '应用场景', to: '/#scenarios'},
              {label: '常见问题', to: '/#faq'},
            ],
          },
          {
            title: '文档',
            items: [
              {label: '文档总览', to: '/docs'},
              {label: '整体架构', to: '/docs/architecture'},
            ],
          },
          {
            title: '法律',
            items: [
              {label: '隐私', href: '#'},
              {label: '条款', href: '#'},
            ],
          },
        ],
        copyright: `Loom —— 织在一起才承重。© ${new Date().getFullYear()} Loom`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
