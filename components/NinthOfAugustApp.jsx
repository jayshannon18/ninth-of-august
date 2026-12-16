import Link from 'next/link';
import { Hero, Gallery } from './Gallery';
import { Arrow, Picture, CallToAction } from './Studio';
import { selected, table } from './portfolio';
import { services, money, shipLink } from './catalog';

export default function Home() {
  return <>
    <Hero/>
    <section className="wrap band picked" id="work">
      <div className="section-head">
        <h2>Selected <em>work</em></h2>
        <Link href="/work" className="text-link">View all work <Arrow/></Link>
      </div>
      <Gallery items={selected}/>
      <div className="gallery-links">
        <Link href="/work/product-films" className="text-link">Product films <Arrow/></Link>
        <Link href="/work/food-beverage" className="text-link">Food &amp; beverage <Arrow/></Link>
        <Link href="/work/product-photography" className="text-link">Product photography <Arrow/></Link>
      </div>
    </section>
    <section className="dark">
      <div className="wrap band">
        <div className="split lead">
          <div><div className="eyebrow dot">Restaurant photography &amp; film</div><h2>M&amp;M <em>African Kitchen</em></h2></div>
          <div><p>Our film follows a night at M&amp;M, from the first chop in the kitchen to friends gathering over wings, cocktails and a game of dominoes. For the menu, we photographed each plate against a dark tabletop so the colors stand out.</p>
            <Link className="text-link" href="/work/food-beverage">Explore food &amp; beverage <Arrow/></Link></div>
        </div>
        <Gallery items={table} compact/>
      </div>
    </section>
    <section className="wrap band split services" id="services">
      <div><div className="eyebrow dot">The studio</div><h2>Our <em>services</em></h2>
        <p>Directed by Jordan Day in Frisco, Texas. We shoot on location across Dallas–Fort Worth and work with brands nationwide by mail.</p>
        <Link className="text-link" href={shipLink}>Ship your product to us <Arrow/></Link>
      </div>
      <div className="service-list">
        {services.map(s => <details key={s.id} name="service">
          <summary>{s.name}<span aria-hidden="true"/></summary>
          <p>{s.description}</p>
          <p className="rate">{s.price ? 'Starting at ' + money(s.price) : 'Custom quote'}</p>
          <div className="actions">
            {s.path && <Link href={s.path} className="text-link" aria-label={'Explore ' + s.name.toLowerCase()}>Explore service <Arrow/></Link>}
            {s.work && <Link href={'/work/' + s.work} className="text-link">See work <Arrow/></Link>}
            {s.id === 'monthly' ? <Link href="/monthly-content" className="text-link">Explore plans <Arrow/></Link> :
              <Link href={'/pricing?service=' + s.id} className="text-link">Get an estimate <Arrow/></Link>}
            <Link href={'/book?service=' + s.id} className="text-link">Inquire <Arrow/></Link>
          </div>
        </details>)}
      </div>
    </section>
    <section className="wrap split program">
      <Picture src="/studio/basket.webp" alt="Fried fish and shrimp on green checkered paper" sizes="(max-width: 760px) 94vw, 50vw"/>
      <div><div className="eyebrow dot">Monthly production</div>
        <h2>A shoot for <em>every launch.</em></h2>
        <p>Send your menu changes, product drops or campaign dates. We’ll turn them into a monthly shoot schedule with a shot list and a set of edits for each channel.</p>
        <Link href="/monthly-content" className="text-link">Explore monthly plans <Arrow/></Link>
      </div>
    </section>
    <div id="contact"><CallToAction/></div>
  </>;
}
