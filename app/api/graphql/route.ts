import { ApolloServer } from '@apollo/server';
import {
    ApolloServerPluginLandingPageLocalDefault,
    ApolloServerPluginLandingPageProductionDefault
} from '@apollo/server/plugin/landingPage/default';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { mergeResolvers } from '@graphql-tools/merge';
import { NextRequest } from 'next/server';

import { resolvers as databricksResolvers } from './databricks/resolvers';
import { typeDefs as databricksTypeDefs } from './databricks/schema';
import { resolvers as temperatureResolvers } from './temperature/resolvers';
import { typeDefs as temperatureTypeDefs } from './temperature/schema';

let plugins = [];

if (process.env.NODE_ENV === 'production') {
    plugins = [
        ApolloServerPluginLandingPageProductionDefault({
            embed: true,
            graphRef: 'myGraph@prod'
        })
    ];
} else {
    plugins = [ApolloServerPluginLandingPageLocalDefault({ embed: true })];
}

const resolvers = mergeResolvers([temperatureResolvers, databricksResolvers]);

const typeDefs = [temperatureTypeDefs, databricksTypeDefs];

const server = new ApolloServer({
    resolvers,
    typeDefs,
    plugins
});

const handler = startServerAndCreateNextHandler<NextRequest>(server);

export async function GET(request: NextRequest) {
    return handler(request);
}

export async function POST(request: NextRequest) {
    return handler(request);
}
