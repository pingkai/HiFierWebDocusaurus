import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'HiFier',
  tagline: 'Experience the ultimate music player with high-quality audio and seamless playback.',
  url: 'https://hifier.mediacare.top',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'https://s2.loli.net/2025/01/17/LISQt2T7lwN9ZRb.png',
  organizationName: 'pingkai', // Usually your GitHub org/user name.
  projectName: 'HiFierWebDocusaurus', // Usually your repo name.

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js', // 如果后续也改成了 sidebars.ts，记得把这里同步改为 "./sidebars.ts"
          editUrl: ({ locale, docPath }) => {
            if (locale === 'zh-Hans') {
              return `https://github.com/pingkai/HiFierWebDocusaurus/edit/main/i18n/zh-Hans/docusaurus-plugin-content-docs/current/${docPath}`;
            }
            return `https://github.com/pingkai/HiFierWebDocusaurus/edit/main/docs/${docPath}`;
          },
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'HiFier Blog',
          blogDescription: 'Get the lastest articles and events from HiFier.',
          blogSidebarTitle: 'Recent Posts',
          // editUrl:
          //   "https://github.com/pingkai/HiFierWebDocusaurus/blob/main/blog/",
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'HiFier Music Player',
      logo: {
        alt: 'HiFier Logo',
        src: 'https://s2.loli.net/2025/01/17/LISQt2T7lwN9ZRb.png',
      },
      items: [
        {
          type: 'doc',
          docId: 'intro',
          position: 'left',
          label: 'Tutorial',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/pingkai/HiFierWebDocusaurus',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
        },
      ],
    },
    footer: {
      links: [
        {
          title: ' ',
          items: [
            {
              label: 'Privacy Policy',
              to: '/privacy_policy',
            },
            {
              label: 'AFDIAN Sponsoring',
              href: 'https://afdian.com/a/hifier',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} MediaCare.top. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,

  plugins: ['./src/plugins/plugin-tailwindcss.ts'],
};

export default config;
