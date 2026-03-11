'use client';

import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';

import { DaikinTable } from '../components/dds-wrappers';
import { initializeGraphQlClient, queryStations } from './graphqlClient';

const GRAPHQL_ENDPOINT = '/api/graphql';

export default function Databricks() {
    useEffect(() => {
        const graphQlUrl = `${window.location.origin}${GRAPHQL_ENDPOINT}`;
        initializeGraphQlClient(graphQlUrl);
    }, []);
    const {
        data: stations,
        isPending,
        isError,
        error
    } = useQuery(queryStations({ rowsPerPage: 10 }));

    const rows = stations?.queryStations || [];

    if (isPending) {
        return (
            <div>
                <p>Loading...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div>
                <p>
                    Failed to load stations
                    {error instanceof Error && error.message ? `: ${error.message}` : '.'}
                </p>
            </div>
        );
    }

    if (!rows.length) {
        return (
            <div>
                <p>No stations found.</p>
            </div>
        );
    }

    return (
        <DaikinTable
            headers={[
                { key: 'id', label: 'ID', sortable: false },
                { key: 'name', label: 'Name', sortable: false },
                { key: 'description', label: 'Description', sortable: false },
                { key: 'areaCode', label: 'Area Code', sortable: false },
                { key: 'latitude', label: 'Latitude', sortable: false },
                { key: 'longitude', label: 'Longitude', sortable: false },
                { key: 'stationCode', label: 'Station Code', sortable: false },
                { key: 'timezone', label: 'Timezone', sortable: false },
                { key: 'wmoCode', label: 'WMO Code', sortable: false }
            ]}
            rows={rows}
        ></DaikinTable>
    );
}
