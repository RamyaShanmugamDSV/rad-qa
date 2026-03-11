import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';

const config: Config = {
    title: 'RAD Template Docs',
    tagline: 'Documentation for the RAD Application Template',
    favicon: 'img/favicon.ico',

    // Uses RAD_URL env variable, falling back to localhost for local dev
    url: process.env.RAD_URL || 'http://localhost:3006',
    baseUrl: '/docs/',

    onBrokenLinks: 'warn',

    i18n: {
        defaultLocale: 'en',
        locales: ['en']
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    path: './docs',
                    routeBasePath: '/', // Serve docs at the base of /docs/
                    sidebarPath: './docs/sidebars.ts',
                    editUrl:
                        'https://github.com/daikin-dsv/rad-template/edit/main/docusaurus/'
                },
                blog: false, // Disable blog
                theme: {
                    customCss: './docs/custom.css'
                }
            } satisfies Preset.Options
        ]
    ],

    themeConfig: {
        navbar: {
            title: '',
            logo: {
                alt: 'Daikin Logo',
                src: 'img/daikin_logo.png'
            },
            items: [
                {
                    href: 'https://github.com/daikin-dsv/rad-template',
                    label: 'GitHub',
                    position: 'right'
                }
            ]
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Docs',
                    items: [
                        {
                            label: 'Welcome',
                            to: '/'
                        },
                        {
                            label: 'API Reference',
                            to: '/graphql-api'
                        }
                    ]
                },
                {
                    title: 'Resources',
                    items: [
                        {
                            label: 'RAD Template Guide',
                            href: 'https://daikin-dsv.github.io/module_federation/docs/get-started/rad-template/'
                        },
                        {
                            label: 'Next.js Documentation',
                            href: 'https://nextjs.org/docs'
                        },
                        {
                            label: 'Daikin Design System',
                            href: 'https://www.daikindesign.com'
                        }
                    ]
                }
            ],
            copyright: `Copyright © ${new Date().getFullYear()} Daikin Open Innovation Lab Silicon Valley`
        }
    } satisfies Preset.ThemeConfig
};

export default config;
