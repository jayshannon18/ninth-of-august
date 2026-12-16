import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bookLink, money, findService } from '../../../components/catalog';
import { videoSchema } from '../../../components/films';
import { servicePages } from '../../../components/servicePages';
import { absolute, site, pageMeta, localAreas } from '../../../components/search';
import { Arrow, Picture, Play } from '../../../components/Studio';
import { Gallery } from '../../../components/Gallery';
import JsonLd from '../../../components/JsonLd';
import './service.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

async function resolveService(params) {
  const { slug } = await params;
  const page = servicePages.find(entry => entry.slug === slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }) {
  const { service, title, description, hero, video } = await resolveService(params);
  return pageMeta(service.path, title, description, hero, video);
}

function ServiceFeature({ page }) {
  const { hero, service, video, more } = page;
  if (video) return <figure>
    <video controls playsInline preload="none" poster={video.poster} src={video.src}
      width="1600" height="900" aria-label={video.nameOnPage}>
      <a href={video.src}>Open the film</a>
    </video>
    <figcaption>{video.nameOnPage} · {video.time}</figcaption>
  </figure>;
  return <figure>
    <Link className={'service-visual visual-' + service.id} href={hero.filmPath || more[0]}>
      <Picture src={hero.poster} alt={hero.alt} priority sizes="(max-width: 760px) 92vw, 45vw" />
      <span className="service-visual-link">
        {hero.filmPath ? <><Play/>Watch film · {hero.time}</> :
          <>View portfolio <Arrow direction="up-right"/></>}
      </span>
    </Link>
    <figcaption>{hero.name} · {hero.title}{hero.filmPath && <> · {hero.type}</>}</figcaption>
  </figure>;
}

export default async function ServicePage({ params }) {
  const page = await resolveService(params);
  const { service, title, intro, heading, hero, video, diagram, examples, more, related, action } = page;
  const url = absolute(service.path);
  const next = findService(related);
  const booking = bookLink(service.id);
  const estimate = '/pricing?service=' + service.id;
  return <article className="service-page">
    <JsonLd value={{
      '@context': 'https://schema.org', '@type': 'Service',
      '@id': url + '#service', url, name: title, serviceType: service.name,
      description: intro, image: absolute(hero.poster),
      provider: { '@id': site + '/#studio' }, areaServed: localAreas,
    }}/>
    <JsonLd value={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '9th of August', item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    }}/>
    {video && <JsonLd value={videoSchema(video)}/>}
    <section className="wrap service-intro">
      <div>
        <Link href="/#services" className="eyebrow film-back"><Arrow direction="left"/>All services</Link>
        <h1>{heading[0]} <em>{heading[1]}</em></h1>
        <p className="intro-text">{intro}</p>
        <div className="actions">
          <Link href={booking} className="button">{action} <Arrow/></Link>
          <Link href={estimate} className="text-link">Get an estimate <Arrow/></Link>
        </div>
        {service.price && <p className="service-price">Starting at {money(service.price)}</p>}
      </div>
      <ServiceFeature page={page}/>
    </section>
    <section className="dark">
      <div className="wrap band">
        <div className="split lead">
          <div><div className="eyebrow dot">{page.chapter}</div><h2>{page.headline}</h2></div>
          <div><p>{video ? video.story : page.story}</p><Link href={more[0]} className="text-link">{more[1]} <Arrow/></Link></div>
        </div>
        {examples.length > 0 && <Gallery items={examples} inquiryService={service.id}/>}
      </div>
    </section>
    <section id="shot-list" className="wrap band service-plan">
      <div className="eyebrow dot">Production notes</div>
      <h2>{page.plan}</h2>
      <div className={diagram ? 'route-layout' : undefined}>
        {diagram && <Picture src={diagram.poster} alt={diagram.alt}/>}
        <ol>{page.steps.map(([label, name, text]) =>
          <li key={label}><span className="eyebrow">{label}</span><h3>{name}</h3><p>{text}</p></li>
        )}</ol>
      </div>
    </section>
    <section className="wrap split service-questions">
      <h2>Before you <em>book</em></h2>
      <div className="service-list">
        {page.questions.map(([question, answer]) => <details key={question}>
          <summary>{question}<span aria-hidden="true"/></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
    <div className="wrap closing">
      <h2>Tell us about <em>your shoot.</em></h2>
      <Link href={booking} className="button">{action} <Arrow/></Link>
    </div>
    <nav className="wrap service-related" aria-label="Related services">
      <span className="eyebrow">Explore more</span>
      <Link href={next.path} className="text-link">{next.name} <Arrow/></Link>
      {more[0] !== '/monthly-content' &&
        <Link href="/monthly-content" className="text-link">Monthly content <Arrow/></Link>}
      {service.id === 'real-estate' &&
        <Link href={bookLink('monthly')} className="text-link">Plan recurring visits <Arrow/></Link>}
    </nav>
  </article>;
}
