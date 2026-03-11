'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import Databricks from './Databricks';

// Create a client
const queryClient = new QueryClient();

export default function DatabricksPage() {
    return (
        <QueryClientProvider client={queryClient}>
            <div className="space-y-8">
                <Databricks />
            </div>
        </QueryClientProvider>
    );
}
