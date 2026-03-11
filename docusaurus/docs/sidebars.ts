import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
    docsSidebar: [
        'index',
        {
            type: 'category',
            label: 'API Reference',
            items: ['graphql-api'],
            collapsed: false
        },
        {
            type: 'link',
            label: 'RAD Template Guide ↗',
            href: 'https://daikin-dsv.github.io/module_federation/docs/get-started/rad-template/'
        }
    ]
};

export default sidebars;
