import { notFound } from 'next/navigation';
import Work from '../../../components/Work';
import { collections } from '../../../components/portfolio';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(collections).map(collection => ({ collection }));
}
export async function generateMetadata({ params }) {
  const { collection } = await params;
  const entry = collections[collection];
  if (!entry) notFound();
  return { title: entry.title, description: entry.intro, alternates: { canonical: '/work/' + collection } };
}
export default async function Page({ params }) {
  const { collection } = await params;
  return <Work category={collection}/>;
}
