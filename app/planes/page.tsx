import React from 'react';
import PlanesGrid from './PlanesGrid';
import { getDolarData } from '@/lib/dolar';

export default async function PlanesPage() {
    const dolar = await getDolarData();

    return (
        <PlanesGrid
            usdToArs={dolar.rate}
            dolarUpdatedAt={dolar.updatedAt}
            dolarSource={dolar.source}
        />
    );
}