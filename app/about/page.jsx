import Link from 'next/link';
import { Arrow, Picture } from '../../components/Studio';
import { pageMeta } from '../../components/search';
import './about.css';

const portrait = {
  poster: '/studio/jordan-day.webp',
  alt: 'Jordan Day in a tuxedo, holding his camera for a mirror portrait',
};

export const metadata = pageMeta('/about', 'Jordan Day | Creative Director & Founder',
  'Meet Jordan Day, creative director and founder of 9th of August in Frisco, Texas. Explore Jay’s commercial films, music videos, and photography.',
  portrait);

export default function About() {
  return <section className="wrap band director">
    <div className="director-heading">
      <div className="eyebrow dot">Creative Director / Founder</div>
      <h1>Jordan <em>Day</em></h1>
    </div>
    <div className="director-photo">
      <Picture src={portrait.poster} alt={portrait.alt} priority sizes="(max-width: 600px) 112vw, (max-width: 900px) 640px, (max-width: 1840px) 46vw, 840px"/>
    </div>
    <div className="bio">
      <p>Jordan Day is the founder and creative director of 9th of August, an independent film and photography studio in Frisco, Texas.</p>
      <p>Jay started out as a musician. Working with a limited budget, he taught himself to shoot the photos and videos for his own releases.</p>
      <p>Today, Jay directs commercials and music videos and photographs campaigns for brands and artists. He keeps his sets relaxed and gives clear direction so people feel at ease in front of the camera.</p>
      <div className="actions">
        <Link href="/book" className="button">Talk about a project <Arrow/></Link>
        <Link href="/work" className="text-link">See the work <Arrow/></Link>
      </div>
    </div>
  </section>;
}
