import { createHash } from 'node:crypto';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';

// The repository stores eight upload-sized parts. Serve a single, seekable MP4.
const target = 'public/studio/property-tour.mp4';
const expected = 'fd6e55c7e2973fe13345baf737f3592d3cbadb3cce98de00c840a8be3034953a';

export function assemblePropertyFilm() {
  const digest = bytes => createHash('sha256').update(bytes).digest('hex');
  if (existsSync(target) && digest(readFileSync(target)) === expected) return;

  const film = Buffer.concat(Array.from({ length: 8 }, (_, i) =>
    readFileSync('media/property-tour/part-0' + i)));
  if (digest(film) !== expected) throw new Error('Property film checksum mismatch');
  const tmp = target + '.' + process.pid + '.tmp';
  writeFileSync(tmp, film);
  renameSync(tmp, target);
}
