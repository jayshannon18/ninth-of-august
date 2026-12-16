import Link from 'next/link';
import { plans, bookLink, findService } from '../../components/catalog';
import { Arrow, Picture, CallToAction } from '../../components/Studio';
import { pageMeta } from '../../components/search';

export const metadata = pageMeta('/monthly-content', 'Monthly Photo & Video Packages in Dallas–Fort Worth',
  'Plan monthly restaurant shoots, product launches and brand campaigns with 9th of August. See sample deliverables and request a custom DFW production plan.',
  { poster: '/studio/fish.webp', alt: 'Seared fish and vegetables at M&M African Kitchen' });

export default function Page() {
  return <>
    <section className="wrap subpage">
      <div className="eyebrow dot">Monthly production</div>
      <h1>Monthly <em>content</em></h1>
      <p className="intro-text">Book a recurring photo and video shoot in Dallas–Fort Worth or send products to our Frisco studio each month. Choose a plan below and we’ll build a shot list around your next release.</p>
      <div className="plans">{plans.map((plan,i) => <article key={plan.id}>
        <Picture src={'/studio/' + plan.image + '.webp'} alt={plan.alt} priority={i === 0}/>
        <h2>{plan.title}</h2>
        <p>{plan.text}</p>
        <div className="sample"><h3 className="eyebrow">Example month</h3><p>{plan.example}</p></div>
        <Link className="text-link" href={bookLink('monthly') + '&plan=' + plan.id}>Plan a month <Arrow/></Link>
      </article>)}</div>
      <div className="gallery-links">
        <Link href="/work/food-beverage" className="text-link">Restaurant portfolio <Arrow/></Link>
        <Link href="/work/product-films" className="text-link">Product films <Arrow/></Link>
        <Link href={findService('brand').path} className="text-link">Brand campaigns <Arrow/></Link>
        <Link href={findService('real-estate').path} className="text-link">Model home tours <Arrow/></Link>
      </div>
    </section>
    <div className="dark"><section className="wrap band split lead">
      <h2>What goes into <em>the quote?</em></h2>
      <div><p>We agree on the number of shoot days, photos, videos and revisions before booking. Tell us where you’ll run the work and for how long so we can include any advertising usage in your proposal.</p>
      <p>We’ll confirm the monthly fee, delivery dates and commitment in writing with you.</p>
      <Link href={bookLink('monthly')} className="text-link">Request a monthly proposal <Arrow/></Link></div>
    </section></div>
    <CallToAction href={bookLink('monthly')}/>
  </>;
}
