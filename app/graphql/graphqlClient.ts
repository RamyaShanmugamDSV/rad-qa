import { gql, GraphQLClient } from 'graphql-request';

const toFahrenheitQuery = gql`
    query toFahrenheit($celsius: Float!) {
        toFahrenheit(input: { celsius: $celsius }) {
            celsius
            fahrenheit
        }
    }
`;

const toCelsiusQuery = gql`
    query toCelsius($fahrenheit: Float!) {
        toCelsius(input: { fahrenheit: $fahrenheit }) {
            celsius
            fahrenheit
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

export const toFahrenheit = (variables: { celsius: number }) => ({
    queryKey: ['toFahrenheit', variables],
    queryFn: async () => await getClient().request(toFahrenheitQuery, variables)
});

export const toCelsius = (variables: { fahrenheit: number }) => ({
    queryKey: ['toCelsius', variables],
    queryFn: async () => await getClient().request(toCelsiusQuery, variables)
});
