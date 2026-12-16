import Link from 'next/link';
import { Gallery, MusicVideos } from './Gallery';
import { Arrow, CallToAction } from './Studio';
import { collections, projects, diningHighlights } from './portfolio';
import { bookLink, findService } from './catalog';
import { pages } from './collections';
import { absolute, site, localAreas } from './search';
import JsonLd from './JsonLd';

export default function Work({ category }) {
  const data = collections[category];
  const page = pages[category];
  const service = findService({
    'product-films': 'commercial', 'lifestyle': 'brand',
  }[category] || data?.service);
  const matches = projects.filter(item =>
    category ? item.tags.includes(category) : item.id !== 'red-snapper');
  const items = category === 'food-beverage'
    ? [...diningHighlights, ...matches.filter(item => !diningHighlights.includes(item))]
    : matches;
  return <>
    <section className="wrap subpage">
      <div className="eyebrow dot">Portfolio</div>
      <h1>{data ? data.title : <>Selected <em>work</em></>}</h1>
      {page && <p className="intro-text">{page.intro}</p>}
      {page && <JsonLd value={{
        '@context': 'https://schema.org', '@type': 'Service',
        url: absolute('/work/' + category), name: page.title, description: page.intro,
        provider: { '@id': site + '/#studio' }, areaServed: localAreas,
      }}/>}
      <nav aria-label="Portfolio filters" className="filters">
        <Link href="/work" aria-current={!category ? 'page' : undefined}>All work</Link>
        {Object.entries(collections).map(([key, info]) =>
          <Link key={key} href={'/work/' + key} aria-current={category === key ? 'page' : undefined}>{info.title}</Link>)}
      </nav>
      {category === 'music-videos' ? <MusicVideos items={items}/> : <Gallery items={items}/>}
      {page && <section className="split shoot-notes">
        <h2>{page.heading}</h2>
        <div>
          {page.body.map(line => <p key={line}>{line}</p>)}
          <div className="actions">
            {service?.path && <Link className="text-link" href={service.path}>{service.name} <Arrow/></Link>}
            <Link className="text-link" href={page.link[0]}>{page.link[1]} <Arrow/></Link>
            <Link className="text-link" href={'/pricing?service=' + data.service}>Estimate your shoot <Arrow/></Link>
          </div>
        </div>
      </section>}
    </section>
    <CallToAction href={data ? bookLink(data.service) : '/book'}/>
  </>;
}
