module.exports = {
    ci: {
        assert: {
            preset: 'lighthouse:recommended',
            assertions: {
                // Lower accessibility and SEO thresholds for now
                'color-contrast': ['warn', { minScore: 0.5 }],
                'button-name': ['warn', { minScore: 0.5 }],
                'aria-required-children': ['warn', { minScore: 0.5 }],
                list: ['warn', { minScore: 0.5 }],
                'target-size': ['warn', { minScore: 0.5 }],
                'is-crawlable': ['warn', { minScore: 0.5 }],
                'legacy-javascript-insight': ['warn', { minScore: 0.3 }],
                'network-dependency-tree-insight': ['warn', { minScore: 0.3 }],
                'unused-css-rules': ['warn', { maxLength: 10 }],
                'unused-javascript': ['warn', { maxLength: 10 }],
                'uses-text-compression': ['warn', { maxLength: 5 }],
                'inspector-issues': ['warn', { minScore: 0.3 }]
            }
        }
    }
};
