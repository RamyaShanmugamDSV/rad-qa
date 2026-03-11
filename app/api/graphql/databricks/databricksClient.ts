'use server';

import { DBSQLClient } from '@databricks/sql';

let client: DBSQLClient | null = null;

export async function getDatabricksClient(): Promise<DBSQLClient> {
    if (client) {
        return client;
    }

    const { DATABRICKS_WORKSPACE_URL, DATABRICKS_HTTP_PATH, DATABRICKS_ACCESS_TOKEN } =
        process.env;

    if (!DATABRICKS_WORKSPACE_URL || !DATABRICKS_HTTP_PATH || !DATABRICKS_ACCESS_TOKEN) {
        throw new Error(
            'Missing one or more required Databricks environment variables: DATABRICKS_WORKSPACE_URL, DATABRICKS_HTTP_PATH, DATABRICKS_ACCESS_TOKEN.'
        );
    }

    client = new DBSQLClient();

    await client.connect({
        host: DATABRICKS_WORKSPACE_URL.trim().replace('https://', ''),
        path: DATABRICKS_HTTP_PATH.trim(),
        token: DATABRICKS_ACCESS_TOKEN.trim()
    });

    return client;
}

export async function executeQuery<T>(
    query: string,
    parameters?: Record<string, unknown>
): Promise<T[]> {
    const dbClient = await getDatabricksClient();
    const session = await dbClient.openSession();

    try {
        const queryOperation = await session.executeStatement(query, {
            namedParameters: parameters
        });
        const result = await queryOperation.fetchAll();
        await queryOperation.close();
        return result as T[];
    } finally {
        await session.close();
    }
}
