import { expect, test } from '../helper';
import { sendGraphQLRequest } from './helper';

test.describe('GraphQL Queries', () => {
    test('toFahrenheit', async () => {
        const TO_FAHRENHEIT = /* GraphQL */ `
            query ToFahrenheit($celsius: Float!) {
                toFahrenheit(input: { celsius: $celsius }) {
                    celsius
                    fahrenheit
                }
            }
        `;

        await test.step('Convert 0 degrees Celsius to Fahrenheit', async () => {
            const { request, response } = await sendGraphQLRequest(TO_FAHRENHEIT, {
                celsius: 0
            });

            expect(response.ok()).toBeTruthy();
            const responseJson = await response.json();

            expect(responseJson.errors).toBeUndefined();
            expect(request.variables.celsius).toEqual(
                responseJson.data.toFahrenheit.celsius
            );
            expect(responseJson.data.toFahrenheit.fahrenheit).toEqual(32);
        });

        await test.step('Convert 100 degrees Celsius to Fahrenheit', async () => {
            const { request, response } = await sendGraphQLRequest(TO_FAHRENHEIT, {
                celsius: 100
            });

            expect(response.ok()).toBeTruthy();
            const responseJson = await response.json();

            expect(responseJson.errors).toBeUndefined();
            expect(request.variables.celsius).toEqual(
                responseJson.data.toFahrenheit.celsius
            );
            expect(responseJson.data.toFahrenheit.fahrenheit).toEqual(212);
        });
    });

    test('toCelsius', async () => {
        const TO_CELSIUS = /* GraphQL */ `
            query ToCelsius($fahrenheit: Float!) {
                toCelsius(input: { fahrenheit: $fahrenheit }) {
                    celsius
                    fahrenheit
                }
            }
        `;

        await test.step('Convert 32 degrees Fahrenheit to Celsius', async () => {
            const { request, response } = await sendGraphQLRequest(TO_CELSIUS, {
                fahrenheit: 32
            });

            expect(response.ok()).toBeTruthy();
            const responseJson = await response.json();

            expect(responseJson.errors).toBeUndefined();
            expect(request.variables.fahrenheit).toEqual(
                responseJson.data.toCelsius.fahrenheit
            );
            expect(responseJson.data.toCelsius.celsius).toEqual(0);
        });

        await test.step('Convert 212 degrees Fahrenheit to Celsius', async () => {
            const { request, response } = await sendGraphQLRequest(TO_CELSIUS, {
                fahrenheit: 212
            });

            expect(response.ok()).toBeTruthy();
            const responseJson = await response.json();

            expect(responseJson.errors).toBeUndefined();
            expect(request.variables.fahrenheit).toEqual(
                responseJson.data.toCelsius.fahrenheit
            );
            expect(responseJson.data.toCelsius.celsius).toEqual(100);
        });
    });
});
