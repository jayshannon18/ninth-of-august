import Link from 'next/link';
import { notFound } from 'next/navigation';
import { films, videoSchema } from '../../../components/films';
import { pageMeta } from '../../../components/search';
import { bookLink } from '../../../components/catalog';
import { collections } from '../../../components/portfolio';
import { Arrow } from '../../../components/Studio';
import JsonLd from '../../../components/JsonLd';

export const dynamicParams = false;
export function generateStaticParams() {
  return films.map(({ slug }) => ({ slug }));
}

async function resolveFilm(params) {
  const { slug } = await params;
  const film = films.find(entry => entry.slug === slug);
  if (!film) notFound();
  return film;
}

export async function generateMetadata({ params }) {
  const film = await resolveFilm(params);
  return pageMeta(film.path, film.searchTitle, film.description, film, film);
}

export default async function FilmPage({ params }) {
  const film = await resolveFilm(params);
  const category = film.tags[0];
  const collection = collections[category];
  const related = films.find(other => other.id === film.next);
  const restaurant = collection.service === 'restaurant';
  return <article className="wrap film-page">
    <JsonLd value={videoSchema(film)}/>
    <Link className="film-back eyebrow" href={'/work/' + category}>
      <Arrow direction="left"/>{collection.title}
    </Link>
    <div className={film.wide ? 'film-layout film-wide' : 'film-layout'}>
      <video controls playsInline preload="none" poster={film.poster} src={film.src}
        width={film.wide ? 1600 : 900} height={film.wide ? 900 : 1600} aria-label={film.nameOnPage}>
        <a href={film.src}>Open the film</a>
      </video>
      <div className="film-copy">
        <div className="eyebrow dot">{film.type} · {film.time}</div>
        <h1>{film.name} <em>{film.title}</em></h1>
        <p>{film.story}</p>
        <p>{film.note}</p>
        <p className="film-credit">Directed by Jordan Day · {restaurant ? 'Frisco, Texas' : 'Dallas–Fort Worth'}</p>
        <div className="actions">
          <Link className="button" href={bookLink(collection.service)}>
            {restaurant ? 'Plan a restaurant shoot' : 'Plan a product film'} <Arrow/>
          </Link>
          <Link className="text-link" href="/monthly-content">Monthly plans</Link>
        </div>
      </div>
    </div>
    {related && <div className="film-next">
      <span className="eyebrow">Watch next</span>
      <Link href={related.path}>{related.nameOnPage} <Arrow direction="right"/></Link>
    </div>}
  </article>;
}
