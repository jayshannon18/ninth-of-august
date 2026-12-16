export const studio = {
  email: 'shop@9thofaugust.com',
  phone: '(870) 636-1283',
  tel: '+18706361283',
  instagram: 'https://www.instagram.com/9thofaugust9/',
  facebook: 'https://www.facebook.com/9thofaugust9',
};

export const services = [
  { id: 'commercial', name: 'Commercial video production', path: '/services/dallas-commercial-videographer', media: 'Videography', description: 'A commercial for a launch, a new service or a paid campaign. We plan the opening, direct the shoot and edit for your placements.' },
  { id: 'film', name: 'Product videography', description: 'A product film built around one detail, from the crack of a can to the texture of a new fragrance. We plan the shots, style the set and cut versions for your channels.', work: 'product-films', media: 'Videography' },
  { id: 'restaurant', name: 'Restaurant & beverage', path: '/services/frisco-restaurant-videographer', description: 'Menu photography, drink close-ups and short films shot in your kitchen or dining room. We plan around prep and service.', work: 'food-beverage' },
  { id: 'brand', name: 'Brand campaigns', path: '/services/dallas-brand-content-creation', price: 2400, description: 'One visual direction for your launch, with a campaign film, photography and shorter edits for social and paid placements.' },
  { id: 'product', name: 'Product photography', path: '/services/dallas-product-photography', price: 800, description: 'Clean catalog images, styled tabletop scenes and close-ups for product pages, retail and print.', work: 'product-photography', media: 'Photography' },
  { id: 'real-estate', name: 'Real estate videography', path: '/services/dfw-real-estate-videographer', media: 'Videography', description: 'Walkthrough films for agents, model home tours for builders and vertical videos that highlight a floor plan or finish.' },
  { id: 'monthly', name: 'Monthly content', description: 'Plan shoots around your release calendar. Build a fresh library of photos and edits each month, with a scope that fits your team.' },
  { id: 'lifestyle', name: 'Lifestyle content', description: 'On-location photography and video of people using your product in everyday life.', work: 'lifestyle' },
  { id: 'portrait', name: 'Portrait sessions', price: 600, description: 'Studio portraits, creative headshots and personal branding sessions, with direction throughout the shoot.', work: 'portraits', media: 'Photography' },
  { id: 'event', name: 'Event coverage', price: 1500, description: 'Photo coverage and highlight films for conferences, launches and live events.' },
  { id: 'music', name: 'Music videos', price: 2000, description: 'Performance and narrative videos, from the first treatment through the final color grade.', work: 'music-videos', media: 'Videography' },
  { id: 'wedding', name: 'Weddings', description: 'Photography and films covering your ceremony, reception and the moments in between.' },
];

export const plans = [
  { id: 'menu', title: 'Restaurant calendar', image: 'fish', alt: 'Seared fish with vegetables and mashed potatoes', text: 'For a changing menu. We schedule around prep, photograph the new dishes and film the details guests miss from the dining room.', example: 'A menu gallery, a kitchen reel and a vertical feature on the monthly special.' },
  { id: 'launch', title: 'Product series', image: 'strawberry-vanilla', alt: 'Strawberry Vanilla soda on ice', text: 'For brands with a steady release schedule. Ship the next product to our Frisco studio and review the shot list before we roll.', example: 'A launch film, short vertical edits and styled stills for your store.' },
  { id: 'campaign', title: 'Campaign partnership', image: 'photo10', alt: 'Lifestyle portrait at a retail storefront', text: 'For teams running several campaigns at once. We plan product and lifestyle shoots together and map each edit to a placement.', example: 'A campaign film, alternate ad openings and a library of web and social photography.' },
];

export const mediaTypes = ['Photography', 'Videography', 'Both'];
export const durations = ['2 hours', '4 hours', '8 hours', '2 days', '3+ days'];
export const budgets = ['Under $1,000', '$1,000–$2,499', '$2,500–$4,999', '$5,000–$9,999', '$10,000+', 'Still planning'];
export const usages = ['Website & organic social', 'Paid social & digital ads', 'Print & retail', 'TV & streaming', 'Personal use', 'Multiple channels / unsure'];
export const terms = ['3 months', '6 months', '1 year', 'Longer than 1 year', 'Perpetual', 'Personal / unsure'];
export const money = value => '$' + value.toLocaleString('en-US');
export const findService = id => services.find(s => s.id === id);
export const featuredServices = services.filter(service => service.path);
export const bookLink = id => '/book?service=' + id;
export const shipLink = bookLink('film') + '&ship=yes';
