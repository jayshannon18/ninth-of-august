import { Estimate } from '../../components/Forms';
import { findService } from '../../components/catalog';
import { pageMeta } from '../../components/search';

export const metadata = pageMeta('/pricing', 'Dallas Photography & Video Production Pricing',
  'Estimate photography and video production costs based on shoot length, services and travel from Frisco. Ask about licensing, talent, locations and props.');

export default async function Page({ searchParams }) {
  const query = await searchParams;
  const id = findService(query.service)?.id || '';
  return <Estimate key={id} service={id}/>;
}
