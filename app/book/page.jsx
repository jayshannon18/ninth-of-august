import { Booking } from '../../components/Forms';
import { plans, findService } from '../../components/catalog';
export const metadata = { title: 'Book a Production', alternates: { canonical: '/book' } };
export default async function Page({ searchParams }) {
  const query = await searchParams;
  const initial = {
    service: findService(query.service)?.id || '',
    ship: query.ship === 'yes',
    plan: plans.find(p => p.id === query.plan)?.id || '',
  };
  return <Booking key={JSON.stringify(initial)} initial={initial}/>;
}
