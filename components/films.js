import { projects } from './portfolio';
import { absolute, site } from './search';

// Upload dates refer to the files on this website, from the Dec 14 portfolio release.
// Keep them with the individual films so that future uploads have their own dates.
const details = {
  'strawberry-vanilla': {
    uploadDate: '2026-12-14',
    searchTitle: 'OLIPOP Strawberry Vanilla – Beverage Spec Film',
    description: 'An independent OLIPOP concept by 9th of August. Fresh berries, crushed ice and a pink set bring Strawberry Vanilla to life in a vertical product film.',
    note: 'For a flavor launch, a single overhead setup can give you the closing shot for the film and a matching still for the product page.',
    next: 'cream-soda',
  },
  'cream-soda': {
    uploadDate: '2026-12-14',
    searchTitle: 'OLIPOP Cream Soda – Beverage Spec Film',
    description: 'Watch a 14-second independent OLIPOP Cream Soda concept. White marshmallows bounce off a blue can in this tabletop film by Frisco studio 9th of August.',
    note: 'The two OLIPOP studies share a format. Changing the backdrop and the ingredient in motion gives each flavor its own opening shot.',
    next: 'strawberry-vanilla',
  },
  funyuns: {
    uploadDate: '2026-12-14',
    searchTitle: 'Funyuns Minis – Snack Commercial Concept',
    description: 'A bright green set, falling rings and a single snap tell the story of crunch. Watch this 12-second independent Funyuns Minis spec commercial by 9th of August.',
    note: 'For a snack launch, think about the instant someone takes the first bite. Here, the break in a single ring makes the crunch visible even with the sound off.',
    next: 'strawberry-vanilla',
  },
  kayali: {
    uploadDate: '2026-12-14',
    searchTitle: 'KAYALI Yum Vanilla Cupcake – Fragrance Spec Film',
    description: 'Watch an independent KAYALI fragrance concept by 9th of August. A cupcake, sprinkles and soft highlights on glass translate a vanilla scent into a short film.',
    note: 'If you’re planning a beauty launch, send the scent notes along with the bottle. The ingredients can guide the lighting, props and color palette.',
    next: 'cream-soda',
  },
  'african-kitchen': {
    uploadDate: '2026-12-14',
    searchTitle: 'M&M African Kitchen – Frisco Restaurant Film',
    description: 'Watch game night at M&M African Kitchen in Frisco, Texas. A 47-second restaurant commercial follows dinner from the cutting board to the domino table.',
    note: 'We also photographed the menu against a dark tabletop. Together, the stills and the film show guests what to order and what game night here feels like.',
    next: 'red-snapper',
  },
  'red-snapper': {
    uploadDate: '2026-12-14',
    searchTitle: 'Red Snapper at M&M African Kitchen – Frisco, TX',
    description: 'Follow the red snapper from the fryer to the takeout box at M&M African Kitchen in Frisco. A vertical restaurant video filmed by 9th of August.',
    note: 'A dish feature can run alongside a wider restaurant film. Here, the tighter vertical frame lets a guest see exactly what comes in the box.',
    next: 'african-kitchen',
  },
};

export function filmData(item) {
  const [minutes, seconds] = item.time.split(':').map(Number);
  return { ...item, path: item.filmPath, seconds: minutes * 60 + seconds,
    nameOnPage: item.name + ' — ' + item.title };
}

export const films = projects.filter(item => item.src && Object.hasOwn(details, item.id)).map(item => ({
  ...filmData(item), ...details[item.id], slug: item.filmPath.slice('/films/'.length),
}));

export function videoSchema(film) {
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    '@id': absolute(film.path) + '#video', name: film.nameOnPage,
    description: film.story, thumbnailUrl: [absolute(film.poster)], contentUrl: absolute(film.src),
    uploadDate: film.uploadDate, duration: 'PT' + film.seconds + 'S',
    mainEntityOfPage: absolute(film.path), publisher: { '@id': site + '/#studio' },
    genre: film.type,
  };
}
