import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Eigenbytes',
  tagline: 'Architect. Engineer. Builder. Identity, platforms and AI.',
  favicon: 'img/eigenbytes-favicon.svg',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

  future: {
    v4: true,
  },

  url: 'https://eigenbytes.com',
  baseUrl: '/',

  organizationName: 'anubhab-codes',
  projectName: 'eigenbytes-site',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'engineering',
        path: 'docs/engineering',
        routeBasePath: 'engineering',
        sidebarPath: require.resolve('./sidebarsEngineering.ts'),
        editUrl: 'https://github.com/anubhab-codes/eigenbytes-site/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'publications',
        path: 'docs/publications',
        routeBasePath: 'publications',
        sidebarPath: require.resolve('./sidebarsPublications.ts'),
        editUrl: 'https://github.com/anubhab-codes/eigenbytes-site/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'templates',
        path: 'docs/templates',
        routeBasePath: 'templates',
        sidebarPath: require.resolve('./sidebarsTemplates.ts'),
        editUrl: 'https://github.com/anubhab-codes/eigenbytes-site/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'perspectives',
        path: 'docs/perspectives',
        routeBasePath: 'perspectives',
        sidebarPath: require.resolve('./sidebarsPerspectives.ts'),
        editUrl: 'https://github.com/anubhab-codes/eigenbytes-site/tree/main/',
      },
    ],
  ],

  themeConfig: {
    image: 'img/og-default-compressed.png',
    metadata: [
      {
        name: 'keywords',
        content:
          'identity architect, platform engineering, AI architecture, AI security, IAM, IGA, non-human identity, agentic AI, Saviynt, Okta, Microsoft Entra, enterprise architecture, Kubernetes',
      },
      {name: 'author', content: 'Anubhab Ghosh'},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },

    navbar: {
      title: 'eigenbytes.',
      logo: {
        alt: 'Eigenbytes',
        src: 'img/logo-mark.svg',
      },
      hideOnScroll: false,
      items: [
        {to: '/work', label: 'Work', position: 'left'},
        {to: '/library', label: 'Library', position: 'left'},
        {to: '/research', label: 'Research', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
        {
          href: 'https://github.com/anubhab-codes',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub',
        },
        {
          href: 'https://www.linkedin.com/in/anubhab-ghosh/',
          position: 'right',
          className: 'header-linkedin-link',
          'aria-label': 'LinkedIn',
        },
        {
          href: 'mailto:anubhab.connect@outlook.com',
          label: "Let's talk",
          position: 'right',
          className: 'navbar-cta',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} Anubhab Ghosh.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: {
        ...prismThemes.dracula,
        plain: {color: '#D6D1C9', backgroundColor: '#151920'},
        styles: [
          ...prismThemes.dracula.styles,
          {types: ['comment', 'prolog', 'doctype'], style: {color: '#ABA59C'}},
        ],
      },
    },

    mermaid: {
      theme: {dark: 'base', light: 'base'},
      options: {
        themeVariables: {
          primaryColor: '#262B33',
          primaryTextColor: '#ECE8E1',
          primaryBorderColor: '#E3A548',
          lineColor: '#6A707A',
          secondaryColor: '#171B22',
          tertiaryColor: '#151920',
          edgeLabelBackground: '#151920',
          clusterBkg: '#151920',
          clusterBorder: '#3A3F47',
          titleColor: '#ECE8E1',
          nodeTextColor: '#ECE8E1',
          textColor: '#ECE8E1',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
      },
    },
  } satisfies Preset.ThemeConfig,

  headTags: [
    {
      tagName: 'script',
      attributes: {},
      innerHTML:
        "if(location.pathname==='/'&&'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}",
    },
    {
      tagName: 'style',
      attributes: {},
      innerHTML: [
        'html.js-motion .eb-editorial-home main{opacity:0}',
        'html.js-motion .eb-editorial-home .portrait,html.js-motion .eb-editorial-home .identity-heading>div:last-child,html.js-motion .eb-editorial-home .intro,html.js-motion .eb-editorial-home .rail-cta,html.js-motion .eb-editorial-home .nav a,html.js-motion .eb-editorial-home .social li{opacity:0}',
        'html.js-motion .load-line{position:fixed;top:0;left:0;right:0;height:2px;z-index:100;pointer-events:none;background:linear-gradient(90deg,transparent,#5eead4,transparent);transform:scaleX(0);transform-origin:left;animation:eb-load-line 1.4s cubic-bezier(.4,0,.2,1) .05s both}',
        '@keyframes eb-load-line{0%{transform:scaleX(0);opacity:0}12%{opacity:1}70%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}',
      ].join(''),
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Anubhab Ghosh',
        jobTitle: 'Architect. Engineer. Builder.',
        url: 'https://eigenbytes.com',
        email: 'anubhab.connect@outlook.com',
        image: 'https://eigenbytes.com/img/og-default-compressed.png',
        description:
          'Architect, engineer and builder working across identity, platform engineering and artificial intelligence.',
        sameAs: [
          'https://github.com/anubhab-codes',
          'https://www.linkedin.com/in/anubhab-ghosh/',
        ],
        knowsAbout: [
          'Identity and Access Management',
          'Identity Governance and Administration',
          'Non-human Identity',
          'Artificial Intelligence',
          'Kubernetes',
          'Platform Engineering',
        ],
      }),
    },
  ],
};

export default config;
