import './globals.css';
import Header from '../components/Header';
import { Footer } from '../components/Studio';
import { studio, services } from '../components/catalog';
import JsonLd from '../components/JsonLd';
import { site, localAreas } from '../components/search';

const title = '9th of August | Commercial Films & Photography in Dallas–Fort Worth';
const description = 'Frisco, Texas production studio directed by Jordan Day. Product films, restaurant photography and monthly content for food, beverage and lifestyle brands.';
const image = '/studio/studio-share.jpg';
export const metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: '%s | 9th of August' },
  description,
  openGraph: { title, description, siteName: '9th of August', type: 'website', locale: 'en_US',
    images: [{ url: image, width: 1200, height: 630, alt: 'Strawberry Vanilla, an independent OLIPOP concept by 9th of August' }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
  icons: { icon: '/shorthand.png', apple: '/shorthand.png' },
};
const business = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': site + '/#studio',
  name: '9th of August', url: site, telephone: studio.tel, email: studio.email, description, image: site + image,
  areaServed: localAreas,
  sameAs: [studio.instagram, studio.facebook],
  address: { '@type': 'PostalAddress', addressLocality: 'Frisco', addressRegion: 'TX', postalCode: '75034', addressCountry: 'US' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Photography and film production',
    itemListElement: services.map(({ name, description, path }) => ({
      '@type': 'Offer', itemOffered: { '@type': 'Service', name, description,
        ...(path && { '@id': site + path + '#service', url: site + path }) },
    })) },
};
export default function RootLayout({ children }) {
  return <html lang="en">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap" />
      <JsonLd value={business}/>
    </head>
    <body id="top"><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body>
  </html>;
}
