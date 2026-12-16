import Link from 'next/link';
import { studio, shipLink, featuredServices } from './catalog';

export function Arrow({ direction = 'up-right' }) {
  return <svg aria-hidden="true" className={'arrow ' + direction} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>;
}

export function Play() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.8a.9.9 0 0 1 1.38-.77l13 8.2a.9.9 0 0 1 0 1.54l-13 8.2A.9.9 0 0 1 6 20.2z"/></svg>;
}

export function Picture({ src, alt, priority = false, sizes = '(max-width: 700px) 100vw, 32vw', className }) {
  const small = src.startsWith('/studio/') && !['kayali','red-snapper'].some(key => src.endsWith(key + '.webp'));
  return <img src={src} alt={alt} className={className} srcSet={small ? src.replace('.webp', '-800.webp') + ' 800w, ' + src + ' 1440w' : undefined}
    sizes={small ? sizes : undefined} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />;
}

export function Brand() {
  return <Link className="brand" aria-label="9th of August home" href="/"><img src="/shorthand.png" width="41" height="41" alt="" />9th of August</Link>;
}

export function Footer() {
  return <footer>
    <div className="wrap footer-grid">
      <div><Brand/><p>Commercial film & photography<br/>Frisco, Texas · Dallas–Fort Worth</p></div>
      <div><h3 className="eyebrow">Services</h3>
        {featuredServices.map(service =>
          <Link key={service.id} href={service.path}>{service.name}</Link>)}
      </div>
      <div><h3 className="eyebrow">Production</h3>
        <Link href="/work">Full portfolio</Link>
        <Link href="/work/product-films">Product films</Link>
        <Link href="/work/food-beverage">Food & beverage</Link>
        <Link href="/monthly-content">Monthly content</Link>
        <Link href={shipLink}>Ship your product</Link>
        <Link href="/pricing">Get an estimate</Link>
      </div>
      <div><h3 className="eyebrow">Contact</h3>
        <a href={'mailto:' + studio.email}>{studio.email}</a>
        <a href={'tel:' + studio.tel}>{studio.phone}</a>
        <div className="socials"><a href={studio.instagram}>Instagram <Arrow/></a><a href={studio.facebook}>Facebook <Arrow/></a></div>
      </div>
    </div>
    <div className="wrap copyright"><span>© {new Date().getFullYear()} 9th of August</span><a href="#top">Back to top <Arrow direction="up"/></a></div>
  </footer>;
}

export function ContactDetails() {
  return <div className="contacts"><a href={'mailto:' + studio.email}>{studio.email}</a><a href={'tel:' + studio.tel}>{studio.phone}</a></div>;
}

export function CallToAction({ href = '/book' }) {
  return <section className="wrap closing"><h2>Let’s plan <em>your shoot.</em></h2>
    <Link className="button" href={href}>Book a Production <Arrow/></Link>
  </section>;
}
