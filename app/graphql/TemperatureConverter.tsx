'use client';

import { useState, useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';

import {
    DaikinCard,
    DaikinCardHeader,
    DaikinTextField
} from '../components/dds-wrappers';
import { initializeGraphQlClient, toFahrenheit, toCelsius } from './graphqlClient';

const GRAPHQL_ENDPOINT = '/api/graphql';

export default function TemperatureConverter() {
    useEffect(() => {
        const graphQlUrl = `${window.location.origin}${GRAPHQL_ENDPOINT}`;
        initializeGraphQlClient(graphQlUrl);
    }, []);

    const [celsiusInput, setCelsiusInput] = useState('0');
    const [fahrenheitInput, setFahrenheitInput] = useState('0');

    const celsiusValue = parseFloat(celsiusInput) || 0;
    const fahrenheitValue = parseFloat(fahrenheitInput) || 0;

    const { data: fahrenheitData, isPending: isPendingF } = useQuery(
        toFahrenheit({ celsius: celsiusValue })
    );

    const { data: celsiusData, isPending: isPendingC } = useQuery(
        toCelsius({ fahrenheit: fahrenheitValue })
    );

    return (
        <div className="mx-auto max-w-4xl space-y-6 p-6">
            <h1 className="mb-6 text-3xl font-bold">Temperature Converter</h1>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Celsius to Fahrenheit */}
                <DaikinCard className="p-6">
                    <DaikinCardHeader className="mb-4">
                        <h2 className="text-xl font-semibold">Celsius to Fahrenheit</h2>
                    </DaikinCardHeader>

                    <div className="space-y-4">
                        <DaikinTextField
                            type="number"
                            value={celsiusInput}
                            onInput={(e: Event) => {
                                const target = e.target as HTMLInputElement;
                                setCelsiusInput(target.value);
                            }}
                        />
                        <div className="mt-4 rounded bg-gray-50 p-4">
                            {isPendingF ? (
                                <p>Converting...</p>
                            ) : fahrenheitData?.toFahrenheit ? (
                                <div>
                                    <p className="text-lg">
                                        <strong>
                                            {fahrenheitData.toFahrenheit.celsius}°C
                                        </strong>{' '}
                                        =
                                        <strong className="ml-2">
                                            {fahrenheitData.toFahrenheit.fahrenheit.toFixed(
                                                2
                                            )}
                                            °F
                                        </strong>
                                    </p>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </DaikinCard>

                {/* Fahrenheit to Celsius */}
                <DaikinCard className="p-6">
                    <DaikinCardHeader className="mb-4">
                        <h2 className="text-xl font-semibold">Fahrenheit to Celsius</h2>
                    </DaikinCardHeader>

                    <div className="space-y-4">
                        <DaikinTextField
                            type="number"
                            value={fahrenheitInput}
                            onInput={(e: Event) => {
                                const target = e.target as HTMLInputElement;
                                setFahrenheitInput(target.value);
                            }}
                        />

                        <div className="mt-4 rounded bg-gray-50 p-4">
                            {isPendingC ? (
                                <p>Converting...</p>
                            ) : celsiusData?.toCelsius ? (
                                <div>
                                    <p className="text-lg">
                                        <strong>
                                            {celsiusData.toCelsius.fahrenheit}°F
                                        </strong>{' '}
                                        =
                                        <strong className="ml-2">
                                            {celsiusData.toCelsius.celsius.toFixed(2)}°C
                                        </strong>
                                    </p>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </DaikinCard>
            </div>
        </div>
    );
}
