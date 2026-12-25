import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as OpenApiPlugin from 'docusaurus-plugin-openapi-docs';

const owner = 'ArchNemesis00';
const repo = 'gradewell-docs';
const repoUrl = `https://github.com/${owner}/${repo}`;

const config: Config = {
  title: 'Gradewell Docs',
  tagline: 'Test the quality of AI-generated answers',
  favicon: 'img/logo.svg',

  // The site is served from https://<owner>.github.io/<repo>/
  url: `https://${owner.toLowerCase()}.github.io`,
  baseUrl: `/${repo}/`,
  organizationName: owner,
  projectName: repo,
  trailingSlash: false,

  future: {v4: true},

  // A broken link stops the build, so it can't reach readers.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          docItemComponent: '@theme/ApiItem',
          // API pages are generated, so their edit link opens the OpenAPI file.
          editUrl: ({docPath}) =>
            docPath.startsWith('api/')
              ? `${repoUrl}/edit/main/openapi/gradewell.yaml`
              : `${repoUrl}/edit/main/docs/${docPath}`,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    'docusaurus-plugin-sass',
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api',
        docsPluginId: 'classic',
        config: {
          gradewell: {
            specPath: 'openapi/gradewell.yaml',
            outputDir: 'docs/api',
            // The server doesn't exist, so readers can't send requests from the page.
            hideSendButton: true,
            apiLayout: 'modern',
            sidebarOptions: {groupPathsBy: 'tag', categoryLinkSource: 'tag'},
          } satisfies OpenApiPlugin.Options,
        },
      },
    ],
  ],

  themes: [
    'docusaurus-theme-openapi-docs',
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, indexBlog: false, docsRouteBasePath: '/'},
    ],
  ],

  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    announcementBar: {
      id: 'fictional',
      content:
        'Gradewell is a fictional product. This site is a documentation portfolio project.',
      isCloseable: false,
    },
    navbar: {
      title: 'Gradewell Docs',
      logo: {alt: '', src: 'img/logo.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {type: 'docSidebar', sidebarId: 'api', position: 'left', label: 'API reference'},
        {to: '/changelog', position: 'left', label: 'Changelog'},
        {href: repoUrl, position: 'right', label: 'GitHub'},
      ],
    },
    footer: {
      copyright:
        'Gradewell is a fictional product, created for a documentation portfolio. Built with Docusaurus.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
    languageTabs: [
      {highlight: 'bash', language: 'curl', logoClass: 'curl'},
      {highlight: 'python', language: 'python', logoClass: 'python', variant: 'requests'},
      {highlight: 'javascript', language: 'javascript', logoClass: 'javascript', variant: 'fetch'},
    ],
  } satisfies Preset.ThemeConfig,
};

export default config;
