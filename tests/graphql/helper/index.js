import { request } from '@playwright/test';

const BASE_URL = process.env.RAD_URL || 'http://localhost:3006';
export const GRAPHQL_ENDPOINT = `${BASE_URL}/api/graphql`;

/**
 * Send a single GraphQL request (no retries) to the API URL.
 * @param {string} query - GraphQL query or mutation string.
 * @param {object} variables - Variables object for the GraphQL operation.
 * @returns {Promise<{request: object, response: import('@playwright/test').APIResponse}>} Request body + Playwright response.
 */
export async function sendGraphQLRequest(query, variables) {
    try {
        const requestContext = await request.newContext();

        const body = {
            query,
            variables
        };

        const response = await requestContext.post(GRAPHQL_ENDPOINT, {
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'apollographql-client-name': 'playwright graphql'
            },
            failOnStatusCode: false,
            data: body
        });

        if (response) {
            return { request: body, response };
        }
    } catch (error) {
        console.error('An error occurred while sending the GraphQL request:', error);

        throw error;
    }
}
