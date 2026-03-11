'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import Bedrock from './bedrock';

// Create a client
const queryClient = new QueryClient();

export default function BedrockPage() {
    return (
        <QueryClientProvider client={queryClient}>
            <div className="space-y-8">
                <Bedrock />
            </div>
        </QueryClientProvider>
    );
}
