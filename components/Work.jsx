import Link from 'next/link';
import { Gallery, MusicVideos } from './Gallery';
import { CallToAction } from './Studio';
import { collections, projects, diningHighlights } from './portfolio';
import { bookLink } from './catalog';

export default function Work({ category }) {
  const data = collections[category];
  const matches = category ? projects.filter(item => item.tags.includes(category)) : projects;
  const items = category === 'food-beverage'
    ? [...diningHighlights, ...matches.filter(item => !diningHighlights.includes(item))]
    : matches;
  return <>
    <section className="wrap subpage">
      <div className="eyebrow dot">Portfolio</div>
      <h1>{data ? data.title : <>Selected <em>work</em></>}</h1>
      {data && <p className="intro-text">{data.intro}</p>}
      <nav aria-label="Portfolio filters" className="filters">
        <Link href="/work" aria-current={!category ? 'page' : undefined}>All work</Link>
        {Object.entries(collections).map(([key, info]) =>
          <Link key={key} href={'/work/' + key} aria-current={category === key ? 'page' : undefined}>{info.title}</Link>)}
      </nav>
      {category === 'music-videos' ? <MusicVideos items={items}/> : <Gallery items={items}/>}
    </section>
    <CallToAction href={data ? bookLink(data.service) : '/book'}/>
  </>;
}
