import { absolute } from '../components/search';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absolute('/sitemap.xml') };
}
