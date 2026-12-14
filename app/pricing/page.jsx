import { Estimate } from '../../components/Forms';
import { findService } from '../../components/catalog';
export const metadata = { title: 'Production Pricing & Estimates', alternates: { canonical: '/pricing' } };
export default async function Page({ searchParams }) {
  const query = await searchParams;
  const id = findService(query.service)?.id || '';
  return <Estimate key={id} service={id}/>;
}
