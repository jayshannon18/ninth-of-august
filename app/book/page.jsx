import { Booking } from '../../components/Forms';
import { plans, findService } from '../../components/catalog';
import { pageMeta } from '../../components/search';

export const metadata = pageMeta('/book', 'Book a Photo or Video Shoot in DFW',
  'Tell our Frisco studio about your product launch, restaurant, event or portrait session. Request availability and a custom quote from 9th of August.');

export default async function Page({ searchParams }) {
  const query = await searchParams;
  const initial = {
    service: findService(query.service)?.id || '',
    ship: query.ship === 'yes',
    plan: plans.find(p => p.id === query.plan)?.id || '',
  };
  return <Booking key={JSON.stringify(initial)} initial={initial}/>;
}
