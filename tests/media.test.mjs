import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { films, filmUrl, designs } from '../src/data/media.js';
import { imageUrl, imageWidths, thumbnailWidth } from '../src/data/studio.js';

const asset = path => readFileSync(new URL('../public' + path, import.meta.url));

test('film posters stay small and video metadata precedes the film data', () => {
  for (const film of films) {
    const poster = asset(filmUrl(film, 'webp'));
    assert.equal(poster.toString('ascii', 8, 12), 'WEBP');
    assert.ok(poster.length < 100000);
    const video = asset(filmUrl(film, 'mp4'));
    assert.ok(video.indexOf('moov') > 0 && video.indexOf('moov') < video.indexOf('mdat'));
    assert.ok(video.length < 25 * 1024 * 1024);
  }
});

test('each render has a unique ID and all responsive versions', () => {
  const ids = new Set();
  for (const design of designs) {
    assert.equal(design.medium, '3D design');
    assert.ok(design.views.length);
    for (const view of design.views) {
      assert.ok(!ids.has(view.id) && view.alt);
      ids.add(view.id);
      for (const width of [thumbnailWidth, ...imageWidths]) {
        assert.equal(asset(imageUrl(view.id, width)).toString('ascii', 8, 12), 'WEBP');
      }
    }
  }
});
