export const typeDefs = `#graphql
    type Station {
        "Unique ID representing the Station"
        id: ID!
        "Name of the Station"
        name: String
        "Description of the Station"
        description: String
        "Timezone of the Station's location, defined by the address"
        timezone: String
        "The Station Code associated with this station"
        stationCode: String
        "The Area Code associated with this station"
        areaCode: String
        "The WMO Code associated with this station"
        wmoCode: String
        "Longitude coordinate of the Station, based on the address"
        longitude: Float
        "Latitude coordinate of the Station, based on the address"
        latitude: Float
    }

    input QueryStationsInput {
        rowsPerPage: Int
    }

    extend type Query {
        "Query Databricks weather.station table"
        queryStations(input: QueryStationsInput): [Station!]!
    }
`;
