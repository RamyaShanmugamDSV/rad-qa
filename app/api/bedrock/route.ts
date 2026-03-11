import { getAppSession } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

const BEDROCK_API_URL = process.env.BEDROCK_API_URL;

export async function POST(request: NextRequest) {
    try {
        if (!BEDROCK_API_URL) {
            console.error('BEDROCK_API_URL is not set');
            return NextResponse.json(
                { error: 'Bedrock API URL not configured' },
                { status: 500 }
            );
        }

        const session = await getAppSession();

        if (!session?.access_token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.text();

        // Forwarding request to Bedrock external API
        const response = await fetch(BEDROCK_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${session.access_token}`
            },
            body
        });

        console.info('External API status:', response.status);
        console.info(
            'External API headers:',
            Object.fromEntries(response.headers.entries())
        );

        const data = await response.json();

        return NextResponse.json(data, { status: response.status });
    } catch (error) {
        console.error('Bedrock API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
