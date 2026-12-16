import { featuredServices } from './catalog';
import { projects } from './portfolio';

// Service pages help clients plan a brief. Portfolio pages remain browsable by medium.
const briefs = {
  commercial: {
    title: 'Dallas Commercial Videographer',
    heading: ['Dallas commercial', 'videographer'],
    description: 'Plan a commercial video shoot in Dallas with director Jordan Day. See examples, compare ad formats and request a quote for your launch or campaign.',
    intro: 'What should someone remember ten seconds after your ad ends? Jordan Day directs commercials for Dallas brands around that moment, from the first sketch to the final edit.',
    action: 'Plan a commercial',
    feature: 'strawberry-vanilla',
    chapter: 'Creative direction',
    headline: 'How do you film a flavor?',
    story: 'For our independent OLIPOP concept, we filled the frame with strawberries and crushed ice. The cut from a close pour to a cold can gives the flavor a color, a texture and a name in twelve seconds.',
    gallery: ['cream-soda', 'funyuns', 'african-kitchen'],
    plan: 'A sample 15-second spot',
    steps: [
      ['0–3 seconds', 'Start with motion', 'A bakery could open on a knife cracking through a caramel crust. Record the snap up close and frame the break tight enough to read with the sound off.'],
      ['3–11 seconds', 'Show what’s inside', 'Follow the first slice out of the pan. Cut to the baker boxing it, with the shop name facing the camera.'],
      ['11–15 seconds', 'Give a reason to act', 'Finish on the box and a preorder date. Leave room in the frame for the offer, then check that the text fits both the vertical ad and the wide website edit.'],
    ],
    questions: [
      ['What goes into a commercial video quote?', 'Send the idea, launch date, number of locations and where the ad will run. We price the shoot and edit, then identify any talent, location, music and usage costs for your campaign.'],
      ['Can we shoot in Dallas or send you a product?', 'We can film on location across Dallas–Fort Worth or build a tabletop set in Frisco. For a mailed product, we’ll confirm quantities, shipping and return details with you first.'],
      ['Can we test two different openings?', 'Yes. Tell us which two ideas you want to compare. We can plan a second opening around the same middle and closing shots, and include both versions in the quote.'],
    ],
    more: ['/work/product-films', 'Explore product films'],
    related: 'brand',
  },
  product: {
    title: 'Dallas Product Photography',
    heading: ['Dallas product', 'photography'],
    description: 'Book product photography in Dallas–Fort Worth for online stores, packaging and campaigns. See starting rates, plan your shot list or ship samples to Frisco.',
    intro: 'A shopper needs to read the label, judge the size and imagine using the product. We photograph each of those views for Dallas brands, from a single new bottle to a full collection.',
    action: 'Plan a product shoot',
    feature: 'photo5',
    chapter: 'The Bean Guys',
    headline: 'Three bottles, one decision.',
    story: 'The group shot lets a shopper compare colors and labels in a single glance. A hand around an iced coffee gives the cup scale. For an online store, we’d pair those frames with a clean, consistent view of each item.',
    gallery: ['photo4', 'photo6', 'citrus'],
    plan: 'A shot list for three flavors',
    steps: [
      ['3 photos', 'Individual bottles', 'One front view per flavor. Keep the height, light and camera angle consistent so the labels line up across a product grid.'],
      ['1 photo', 'The full range', 'Bring the bottles together for a collection banner. Send your page layout so we can leave the right amount of space for your headline.'],
      ['3 photos', 'Serving details', 'Give each flavor its own serving shot with ice, a garnish or a pour. That makes seven finished images in this sample brief.'],
    ],
    questions: [
      ['What affects the price?', 'The product count, number of angles, styling, retouching and intended use all affect the quote. If you have multiple colors or sizes, list each variation and mark which ones need a separate photograph.'],
      ['Can I ship samples to Frisco?', 'Yes. Send the product dimensions and tell us if anything is fragile, perishable or needs to come back. Wait for shipping instructions so we can agree on timing and spare samples before you ship.'],
      ['What should I send for an online store?', 'Share your store link, image dimensions, background requirements and one live product page. If the mobile crop is different, include a screenshot so we can compose for both layouts.'],
    ],
    more: ['/work/product-photography', 'View the product portfolio'],
    related: 'commercial',
  },
  restaurant: {
    title: 'Frisco Restaurant Videographer',
    heading: ['Frisco restaurant', 'videographer'],
    description: 'Watch our M&M African Kitchen films and plan a restaurant video shoot in Frisco. Get a quote for menu features, opening nights and social clips.',
    intro: 'Some guests want to see what comes in the box. Others want to know where to take their friends on Friday. We film Frisco restaurants from the first order to a full dining room.',
    action: 'Plan your shoot',
    feature: 'african-kitchen',
    chapter: 'M&M African Kitchen · Frisco, TX',
    headline: 'One kitchen, two stories.',
    story: 'In the game night film, the sound and movement of a busy kitchen give way to friends playing dominoes. For the vertical red snapper feature, we stayed with one order from seasoning to the takeout box.',
    gallery: ['red-snapper', 'fish', 'rice'],
    plan: 'A shoot around dinner service',
    steps: [
      ['Before opening', 'Give the chef a window', 'Choose the dishes that need a quiet set. We’ll plan the order with your kitchen so hot plates and iced drinks spend less time waiting on set.'],
      ['During prep', 'Follow a signature dish', 'Pick one action people rarely get to see. Film the seasoning, the turn in the pan and the final plate for a short menu video.'],
      ['As tables fill', 'Show a night out', 'Switch to the front of the house for the welcome, a shared plate and the energy of the room. Plan which staff and guests are comfortable appearing on camera.'],
    ],
    questions: [
      ['Do we have to close the restaurant?', 'We can schedule detail shots during a quieter window and film service from agreed positions. Tell us when the kitchen is busiest and which areas need to stay clear.'],
      ['Can we update our menu photos at the same time?', 'Yes. Send the dish list and your ordering platform’s image requirements. We’ll identify which dishes need stills, video or both before the chef starts plating.'],
      ['What should we send for a grand opening?', 'Include the Frisco location, opening date, rehearsal or soft opening window and the first date you need footage. We can plan separate edits for the announcement and the event recap.'],
    ],
    more: ['/work/food-beverage', 'Browse food and beverage work'],
    related: 'brand',
  },
  'real-estate': {
    title: 'DFW Real Estate Videographer',
    heading: ['DFW real estate', 'videographer'],
    description: 'Plan real estate videography across Dallas–Fort Worth. Request a quote for a listing walkthrough, model home tour or a series of videos for your community.',
    intro: 'Show buyers how the rooms connect before they tour in person. We plan listing videos for agents and model home films for builders across Dallas–Fort Worth.',
    action: 'Plan a property film',
    diagram: { poster: '/walkthrough.png', alt: 'Sample camera route from the entry through an open kitchen to the patio doors' },
    chapter: 'For agents and home builders',
    headline: 'What should the buyer notice?',
    story: 'For a Dallas listing, we might follow the route a guest takes from the front door to the dinner table. For a builder comparing two models in Frisco, we’d film each kitchen from the same angle so buyers can spot the difference in counter space.',
    plan: 'A sample walkthrough',
    steps: [
      ['01 · Entry', 'Establish the layout', 'Open at the front door and hold the sightline through the living space. Keep the kitchen island in view so the next shot has a familiar landmark.'],
      ['02 · Kitchen', 'Show the working space', 'Move alongside the island to show the distance to the range. Cut closer for the grain of the cabinetry or the edge of the stone.'],
      ['03 · Patio', 'Connect indoors and out', 'Follow the path from the kitchen to the patio doors. Finish outside looking back into the room so buyers can picture the whole space together.'],
    ],
    questions: [
      ['What do you need to quote a listing?', 'Send the city, square footage, rooms to feature and the listing date. Include the staging schedule and any delivery requirements from your brokerage. We’ll coordinate access and timing with your team.'],
      ['Can I get a version without agent branding?', 'Yes. Share your listing platform’s instructions before the shoot. We can scope a clean walkthrough for the listing and a separate vertical cut with an agent introduction for social media.'],
      ['Can builders plan several homes in a single visit?', 'Send the community name, available models and which finishes differ. We can group nearby homes by light and access, then plan a recurring visit for new phases, design options or completed homes.'],
    ],
    more: ['/monthly-content', 'Explore recurring shoots'],
    related: 'brand',
  },
  brand: {
    title: 'Dallas Brand Content Creation',
    heading: ['Dallas brand', 'content creation'],
    description: 'Plan brand content creation in Dallas with Jordan Day. Pair campaign photography, founder videos and vertical edits for a launch or a monthly shoot.',
    intro: 'We shoot campaign photos and video for Dallas teams. Bring your next release date and publishing calendar. We’ll plan what to capture for your storefront, website and social channels in one shoot.',
    action: 'Plan a campaign',
    feature: 'photo7',
    chapter: 'On location · Dallas–Fort Worth',
    headline: 'Give the setting a role.',
    story: 'In our City Light portrait, sunglasses, a newspaper and the street behind the subject tell a story before you read a caption. For a retail launch, a similar scene can introduce a look. The next frame can show where to find it.',
    gallery: ['photo10', 'photo11', 'photo1'],
    plan: 'One shoot for a retail launch',
    steps: [
      ['Before launch', 'Introduce the collection', 'Photograph the signature look in a wide composition for the homepage. Frame a second, tighter version for the mobile store and launch email.'],
      ['Launch day', 'Meet the founder', 'Record a short answer to one question about the collection. Pair the founder’s voice with footage of the product in use and finish on the storefront.'],
      ['After launch', 'Answer a customer', 'Turn a frequent question about fit, finish or styling into a vertical demonstration. Capture a still of the same detail for the product page.'],
    ],
    questions: [
      ['What does a brand campaign include?', 'We set the scope together. A campaign can include a main film, portraits, product details and shorter edits. We confirm the number of images, versions, usage and delivery dates in your proposal.'],
      ['Do we need to write a script?', 'Bring the message in your own words and one question customers often ask. Jordan can guide the conversation on location. Send any wording your team needs to approve before filming.'],
      ['Can we plan content every month?', 'Yes. Send your next few release dates and the channels you publish on. We can group recurring shots into a monthly production day and set aside time for new ideas each visit.'],
    ],
    more: ['/work/lifestyle', 'See lifestyle photography'],
    related: 'commercial',
  },
};

const project = id => projects.find(item => item.id === id);

export const servicePages = featuredServices.map(service => {
  const brief = briefs[service.id];
  const hero = brief.diagram || project(brief.feature);
  const examples = (brief.gallery || []).map(project);
  return { ...brief, service, hero, examples, slug: service.path.split('/').pop() };
});
