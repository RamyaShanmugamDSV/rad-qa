'use client';

import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

import { DaikinTable } from '../components/dds-wrappers';
import {
    initializeGraphQlClient as initializeBedrockGraphQlClient,
    getEquipments
} from './bedrockGraphqlClient';

export default function Bedrock() {
    const { data: session } = useSession();
    useEffect(() => {
        if (!session?.access_token) {
            return;
        }
        const bedrockApi = `${window.location.origin}/api/bedrock`;
        initializeBedrockGraphQlClient(bedrockApi, session?.access_token);
    }, [session?.access_token]);

    const { data: equipmentsData, isPending: isPendingEquipments } = useQuery(
        getEquipments({ name: '' })
    );

    // Render loading state
    if (isPendingEquipments) {
        return <div>Loading equipments...</div>;
    }

    // Render empty state
    if (
        !equipmentsData ||
        !equipmentsData.equipments ||
        equipmentsData.equipments.length === 0
    ) {
        return <div>No equipments found.</div>;
    }

    // Render DaikinTable of equipments
    return (
        <DaikinTable
            headers={[
                { key: 'id', label: 'ID', sortable: false },
                { key: 'name', label: 'Name', sortable: false },
                { key: 'createdAt', label: 'Created At', sortable: false }
            ]}
            rows={equipmentsData.equipments}
        ></DaikinTable>
    );
}
