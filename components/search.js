// Shared by the server-rendered pages and the sitemap.
export const site = 'https://www.9thofaugust.com';
export const absolute = path => new URL(path, site).href;
const brand = '9th of August';

export function pageMeta(path, title, description, image, video) {
  const fullTitle = title + ' | ' + brand;
  const images = image ? [{ url: absolute(image.poster), alt: image.alt }]
    : [{ url: absolute('/studio/studio-share.jpg'), width: 1200, height: 630,
        alt: 'Strawberry Vanilla, an independent OLIPOP concept by 9th of August' }];
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      title: fullTitle, description, images, siteName: brand, url: absolute(path), locale: 'en_US',
      ...(video ? { type: 'video.other', videos: [{ url: absolute(video.src), type: 'video/mp4',
        width: video.wide ? 1600 : 900, height: video.wide ? 900 : 1600 }] } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}

export const localAreas = ['Frisco', 'Dallas', 'Fort Worth'].map(city => ({
  '@type': 'City', name: city + ', Texas',
}));
