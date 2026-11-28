export interface DolarData {
    rate: number;
    updatedAt: string;
    source: 'api' | 'fallback';
}

export async function getDolarData(): Promise<DolarData> {
    try {
        const response = await fetch('https://dolarapi.com/v1/dolares/blue', {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Error consultando dólar: ${response.status}`);
        }

        const data = await response.json();
        const rate = data?.venta;

        if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) {
            throw new Error('Cotización inválida');
        }

        return {
            rate,
            updatedAt: typeof data.fechaActualizacion === 'string'
                ? data.fechaActualizacion
                : new Date().toISOString(),
            source: 'api',
        };
    } catch (error) {
        console.error('No se pudo obtener la cotización del dólar blue:', error);

        const configuredFallback = Number(process.env.DOLAR_FALLBACK);
        const fallback = Number.isFinite(configuredFallback) && configuredFallback > 0
            ? configuredFallback
            : 1800;

        return {
            rate: fallback,
            updatedAt: new Date().toISOString(),
            source: 'fallback',
        };
    }
}
