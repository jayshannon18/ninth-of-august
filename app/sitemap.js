import { collections } from '../components/portfolio';
export default function sitemap() {
  return ['/', '/work', ...Object.keys(collections).map(id => '/work/' + id), '/monthly-content', '/book', '/pricing']
    .map(path => ({ url: 'https://www.9thofaugust.com' + path }));
}
