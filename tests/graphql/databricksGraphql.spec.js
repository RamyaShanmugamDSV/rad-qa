import { expect, test } from '../helper';
import { sendGraphQLRequest } from './helper';

test.describe('Databricks GraphQL Queries', () => {
    test('Stations', async () => {
        const STATIONS = /* GraphQL */ `
            query Stations($rowsPerPage: Int!) {
                queryStations(input: { rowsPerPage: $rowsPerPage }) {
                    id
                    name
                    description
                    timezone
                    stationCode
                    areaCode
                    wmoCode
                    longitude
                    latitude
                }
            }
        `;

        const testCases = [{ rowsPerPage: 1 }, { rowsPerPage: 10 }];
        for (const { rowsPerPage } of testCases) {
            await test.step(`Fetch ${rowsPerPage} Station(s) from Databricks`, async () => {
                const { request, response } = await sendGraphQLRequest(STATIONS, {
                    rowsPerPage
                });

                expect(response.ok()).toBeTruthy();
                const responseJson = await response.json();

                expect(responseJson.errors).toBeUndefined();
                expect(request.variables.rowsPerPage).toEqual(rowsPerPage);
                expect(responseJson.data.queryStations.length).toBeLessThanOrEqual(
                    rowsPerPage
                );
            });
        }
    });
});
