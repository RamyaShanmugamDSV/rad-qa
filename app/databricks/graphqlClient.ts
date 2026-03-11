'use client';

import { gql, GraphQLClient } from 'graphql-request';

const stationsQuery = gql`
    query QueryStations($rowsPerPage: Int) {
        queryStations(input: { rowsPerPage: $rowsPerPage }) {
            areaCode
            description
            id
            latitude
            longitude
            name
            stationCode
            timezone
            wmoCode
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

export const initializeGraphQlClient = (graphQlUrl: string) =>
    (client = new GraphQLClient(graphQlUrl));

export const queryStations = (variables: { rowsPerPage: number }) => ({
    queryKey: ['queryStations', variables],
    queryFn: async () => await getClient().request(stationsQuery, variables)
});
