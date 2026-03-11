import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    serverExternalPackages: ['@databricks/sql', 'lz4'],
    experimental: {
        // Enable this once it becomes available in latest version of next
        // Only available in canary as of now
        // cacheComponents: true
    },
    async rewrites() {
        return [
            // Serve Docusaurus static site at /docs
            {
                source: '/docs',
                destination: '/docs/index.html'
            }
        ];
    }
};

export default nextConfig;
