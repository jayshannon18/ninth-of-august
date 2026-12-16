import { notFound } from 'next/navigation';
import Work from '../../../components/Work';
import { pages } from '../../../components/collections';
import { pageMeta } from '../../../components/search';
import { collections, projects } from '../../../components/portfolio';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(collections).map(collection => ({ collection }));
}
export async function generateMetadata({ params }) {
  const { collection } = await params;
  const entry = pages[collection];
  if (!entry) notFound();
  const image = projects.find(item => item.tags.includes(collection) && item.poster.startsWith('/'));
  return pageMeta('/work/' + collection, entry.title, entry.intro, image);
}
export default async function Page({ params }) {
  const { collection } = await params;
  return <Work category={collection}/>;
}
