import { gql, GraphQLClient } from 'graphql-request';

const equipments = gql`
    query equipments($name: String) {
        equipments(input: { name: $name }) {
            id
            name
            createdBy {
                id
            }
            createdAt
            updatedAt
        }
    }
`;

let client: GraphQLClient;

const getClient = (): GraphQLClient => {
    if (!client) {
        throw new Error(
            'GraphQL client is not initialized. Call initializeGraphQlClient() before making requests.'
        );
    }

    return client;
};

/**
 * Initialize GraphQL client with optional authentication token
 * @param accessToken - Optional JWT access token from NextAuth session
 */
export const initializeGraphQlClient = (graphQlUrl: string, accessToken?: string) => {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json'
    };

    if (accessToken) {
        headers['authorization'] = `Bearer ${accessToken}`;
    }

    client = new GraphQLClient(graphQlUrl, { headers });
};

export const getEquipments = (variables: { name: string }) => ({
    queryKey: ['getEquipments', variables],
    queryFn: async () => await getClient().request(equipments, variables)
});
