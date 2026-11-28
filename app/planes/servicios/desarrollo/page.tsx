import DesarrolloClient from './DesarrolloClient';
import { getDolarData } from '@/lib/dolar';

export default async function DesarrolloPage() {
    const dolar = await getDolarData();

    return <DesarrolloClient {...dolar} />;
}
