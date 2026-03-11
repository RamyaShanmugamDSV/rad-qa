import { executeQuery } from './databricksClient';

type QueryStationsInput = {
    input?: {
        rowsPerPage?: number;
    };
};

type StationRow = {
    id: string;
    name: string;
    description: string;
    time_zone: string;
    station_code: string;
    area_code: string;
    wmo_code: string;
    longitude: number;
    latitude: number;
};

export const resolvers = {
    Query: {
        queryStations: async (_: unknown, { input }: QueryStationsInput) => {
            const rowsPerPage = input?.rowsPerPage ?? 10;
            // Go to your workspace: https://<workspace>.cloud.databricks.com
            //   Click "Catalog" in the left sidebar
            //   Browse the hierarchy: Catalog → Schema → Table
            //   Click on any table to see its columns and data types
            const query = `SELECT id, name, description, time_zone, station_code, area_code, wmo_code, longitude, latitude FROM bedrock_ss_apollo.weather.station LIMIT :rowsPerPage`;
            const results = (await executeQuery(query, { rowsPerPage })) as StationRow[];
            const mappedResults = results.map((row: StationRow) => ({
                id: row.id,
                name: row.name,
                description: row.description,
                timezone: row.time_zone,
                stationCode: row.station_code,
                areaCode: row.area_code,
                wmoCode: row.wmo_code,
                longitude: row.longitude,
                latitude: row.latitude
            }));

            return mappedResults;
        }
    }
};
