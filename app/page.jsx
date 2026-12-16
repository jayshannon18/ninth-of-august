import Home from '../components/NinthOfAugustApp';
import { pageMeta } from '../components/search';

export const metadata = pageMeta('/', 'Dallas Commercial Video Production & Photography',
  '9th of August is a Frisco studio led by Jordan Day. Explore product videos, restaurant photography and monthly content for Dallas–Fort Worth brands.');

export default function Page() { return <Home/>; }
