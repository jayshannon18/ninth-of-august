export const collections = {
  'product-films': { title: 'Product films', intro: 'Tabletop commercials and lifestyle spots for food, drink and beauty brands.', service: 'film' },
  'food-beverage': { title: 'Food & beverage', intro: 'Restaurant films, menu photography and beverage campaigns, from kitchen prep to the first pour.', service: 'restaurant' },
  'product-photography': { title: 'Product photography', intro: 'Styled stills for online stores, menus and brand campaigns.', service: 'product' },
  portraits: { title: 'Portraits', intro: 'Studio and location portraits in Dallas–Fort Worth.', service: 'portrait' },
  lifestyle: { title: 'Lifestyle', intro: 'People, personal style and the places that shape a brand.', service: 'lifestyle' },
  'music-videos': { title: 'Music videos', intro: 'Artist performance and visual storytelling.', service: 'music' },
};

const food = 'food-beverage';
const film = 'product-films';
const product = 'product-photography';
const spec = 'Independent spec film';
const clip = (id, name, title, time, tags, story, extra = {}) => ({
  id, name, title, time, tags, story, src: '/studio/' + id + '.mp4', poster: '/studio/' + id + '.webp',
  type: tags.includes(film) ? spec : 'Restaurant film', ...extra,
});
const photo = (id, name, title, alt, tags) => ({
  id, name, title, alt, tags, type: 'Photography',
  poster: ['photo4','photo5','photo6'].includes(id) ? '/' + id + '.jpg' : '/studio/' + id + '.webp',
});
export const strawberry = clip('strawberry-vanilla', 'OLIPOP', 'Strawberry Vanilla', '0:12', [film, food],
  'We used a hot pink backdrop, fresh strawberries and a close-up pour to put the flavor on screen. The final overhead shot brings the can back into focus.',
  { alt: 'A red OLIPOP Strawberry Vanilla can nestled in strawberries and crushed ice', reel: 'https://www.instagram.com/9thofaugust9/reel/Dg0vrxORBxc/' });
export const kitchen = clip('african-kitchen', 'M&M African Kitchen', 'From prep to plate', '0:38', [food],
  'We followed the kitchen from the first chop to the finished plates. A widescreen restaurant film shows the full menu, while a separate vertical cut follows one red snapper. Overhead stills tie the dishes together.',
  { wide: true, alt: 'A close-up of a finished dish at M&M African Kitchen' });
const fragrance = clip('kayali', 'KAYALI', 'Yum Vanilla Cupcake', '0:15', [film],
  'How do you film a scent? We paired a vanilla fragrance with a frosted cupcake, shifting from soft light on the bottle to bright sprinkles in motion.',
  { alt: 'A vanilla perfume bottle nestled in white petals' });
const crunch = clip('funyuns', 'Funyuns', 'Mini rings, big crunch', '0:12', [film, food],
  'We opened on a can surrounded by onion rings, then cut to the snap of a single ring. A bright green set keeps the yellow packaging in view as the rings fall.',
  { alt: 'A yellow can of Funyuns Minis surrounded by crunchy rings' });
const snapper = clip('red-snapper', 'M&M African Kitchen', 'Red snapper', '0:17', [food],
  'A vertical cut follows one dish from seasoning to the fryer, then into the takeout box. We kept the frame tight enough to see the texture of the skin.',
  { alt: 'Red snapper with rice in a checkered takeout box' });
const street = clip('tab-pull', 'OLIPOP', 'The tab pull', '0:08', [film, food],
  'A street scene in natural light. A tight shot of the tab opening gives way to the first sip, with the red can framed against a black coat.',
  { wide: true, alt: 'An orange soda can held against a dark jacket' });
const music = {
  id: 'music', name: 'Behind the Lens', title: 'Music video', type: 'Music video', tags: ['music-videos'], wide: true,
  poster: 'https://res.cloudinary.com/dgcjboqtu/video/upload/so_3,w_900,q_auto/v1780434560/cdee_drink_mp4_dtbcgl.jpg',
  src: 'https://res.cloudinary.com/dgcjboqtu/video/upload/v1780434560/cdee_drink_mp4_dtbcgl.mp4',
};
export const cream = clip('cream-soda', 'OLIPOP', 'Cream Soda', '0:14', [film, food],
  'We took the idea of a soft drink literally. White marshmallows bounce off the can against a blue backdrop, then a close-up reveals the droplets on the label.',
  { alt: 'Marshmallows falling around a blue OLIPOP Cream Soda can', reel: 'https://www.instagram.com/9thofaugust9/reel/DgxzcabROj_/' });
const menu = (id, title, alt) => photo(id, kitchen.name, title, alt, [food]);
const rice = menu('rice', 'Braised meat & rice', 'Braised meat and white rice in a dark bowl');
const citrus = menu('citrus', 'Citrus on ice', 'Orange drink on ice with a citrus garnish');
const fish = menu('fish', 'The lunch menu', 'Seared fish on a white plate with colorful vegetables');
const bean = photo('photo4', 'The Bean Guys', 'Iced coffee', 'Hand holding a cup of iced coffee', [product, food]);
const bottles = photo('photo5', 'The Bean Guys', 'Bottled drinks', 'Three bottled drinks in a row', [product, food]);
const cookies = photo('photo6', 'Milk & cookies', 'Tabletop study', 'Cookies stacked beside a glass of milk', [product, food]);
const portraits = [
  photo('photo1', 'Studio editorial', 'Studio portrait', 'A seated portrait against a white backdrop', ['portraits']),
  photo('photo7', 'City light', 'Urban editorial', 'Portrait in sunglasses on a city street', ['portraits']),
  photo('photo9', 'Graduation', 'Senior portrait', 'Graduate in a cap and gown framed by turquoise walls', ['portraits']),
];
const lifestyle = [
  photo('photo10', 'Ciao Bella', 'Storefront', 'Model in front of the Ciao Bella sign', ['lifestyle']),
  photo('photo2', 'By the water', 'Resort series', 'A man relaxing in a chair under a blue sky', ['lifestyle']),
  photo('photo11', 'Spring style', 'Fashion', 'A floral dress on a sunny street', ['lifestyle']),
  photo('photo8', 'A walk outside', 'Pet portrait', 'A woman holding her dog outdoors', ['lifestyle']),
  photo('photo3', 'In the sun', 'Resort series', 'Outdoor portrait beside the water', ['lifestyle']),
];
export const featured = [strawberry, cream, kitchen, crunch];
export const selected = [cream, kitchen, fragrance];
export const table = [rice, citrus, fish];
// Give restaurant buyers a mix of menu stills and films before the product spots.
export const diningHighlights = [kitchen, citrus, rice, snapper, fish, strawberry];
export const projects = [
  strawberry, cream, crunch, kitchen, fragrance, snapper, street, rice, citrus, fish, bean, bottles, cookies,
  menu('bowl', 'Kitchen favorites', 'Two dishes served in wooden bowls'),
  menu('cocktail', 'The drinks menu', 'A red cocktail with a citrus garnish'),
  menu('salad', 'Shrimp salad', 'Shrimp salad with an egg and greens'),
  menu('basket', 'From the fryer', 'A basket of fried fish, shrimp and fries'),
  ...portraits, ...lifestyle, music,
];
