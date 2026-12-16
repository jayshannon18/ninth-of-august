import { collections, projects } from '../components/portfolio';
import { servicePages } from '../components/servicePages';
import { films } from '../components/films';
import { absolute } from '../components/search';

// Next 16 inserts text directly into the sitemap XML, including names such as M&M.
const xml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export default function sitemap() {
  const pages = ['/', '/work', '/monthly-content', '/book', '/pricing'];
  return [
    ...pages.map(path => ({ url: absolute(path) })),
    ...servicePages.map(({ service, hero, examples }) => ({
      url: absolute(service.path),
      images: [hero, ...examples].map(project => absolute(project.poster)),
    })),
    ...Object.keys(collections).map(id => ({
      url: absolute('/work/' + id),
      images: projects.filter(item => item.tags.includes(id) && item.poster.startsWith('/'))
        .map(item => absolute(item.poster)),
    })),
    ...films.map(film => ({
      url: absolute(film.path), videos: [{
        title: xml(film.nameOnPage), description: xml(film.story), duration: film.seconds,
        thumbnail_loc: absolute(film.poster), content_loc: absolute(film.src),
        publication_date: film.uploadDate,
      }],
    })),
  ];
}
