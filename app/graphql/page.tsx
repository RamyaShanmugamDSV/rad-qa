'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import TemperatureConverter from './TemperatureConverter';

// Create a client
const queryClient = new QueryClient();

export default function GraphQlPage() {
    return (
        <QueryClientProvider client={queryClient}>
            <div className="space-y-8">
                <TemperatureConverter />
            </div>
        </QueryClientProvider>
    );
}
