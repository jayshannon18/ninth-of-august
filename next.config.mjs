import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { assemblePropertyFilm } from './scripts/assemble-property-film.mjs';

export default function nextConfig(phase) {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    assemblePropertyFilm();
  }
  return {};
}
