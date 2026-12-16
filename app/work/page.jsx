import Work from '../../components/Work';
import { pageMeta } from '../../components/search';

export const metadata = pageMeta('/work', 'Dallas Photo & Video Portfolio',
  'Explore product commercials, restaurant films, real estate tours, menu photography and portraits by Jordan Day and 9th of August in Dallas–Fort Worth.');

export default function Page() { return <Work/>; }
