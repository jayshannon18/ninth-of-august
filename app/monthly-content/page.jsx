import Link from 'next/link';
import { plans, bookLink } from '../../components/catalog';
import { Arrow, Picture, CallToAction } from '../../components/Studio';

export const metadata = { title: 'Monthly Content Production', alternates: { canonical: '/monthly-content' },
  description: 'Plan monthly photography and video shoots for a restaurant, product line or multi-channel campaign with 9th of August in Frisco, TX.' };

export default function Page() {
  return <>
    <section className="wrap subpage">
      <div className="eyebrow dot">Monthly production</div>
      <h1>Monthly <em>content</em></h1>
      <p className="intro-text">When your menu or product line changes every month, your photos and films can keep up. Pick a starting point and we’ll build a plan around your release dates.</p>
      <div className="plans">{plans.map((plan,i) => <article key={plan.id}>
        <Picture src={'/studio/' + plan.image + '.webp'} alt={plan.alt} priority={i === 0}/>
        <h2>{plan.title}</h2>
        <p>{plan.text}</p>
        <div className="sample"><h3 className="eyebrow">Example month</h3><p>{plan.example}</p></div>
        <Link className="text-link" href={bookLink('monthly') + '&plan=' + plan.id}>Plan a month <Arrow/></Link>
      </article>)}</div>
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
