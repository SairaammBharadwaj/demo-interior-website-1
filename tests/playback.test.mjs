import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequestGet } from '../functions/assets/films/[file].js';

const getFilm = (headers = {}) => onRequestGet({
  request: new Request('https://example.org/assets/films/sample.mp4', { headers }),
  env: { ASSETS: { fetch: () => new Response('0123456789', {
    headers: { 'Content-Type': 'video/mp4', ETag: '"film"' },
  }) } },
});

test('mobile probes, seeking, open-ended ranges and file tails', async () => {
  for (const [range, expected] of [['0-1', '01'], ['3-6', '3456'], ['7-', '789'], ['-2', '89'], ['8-20', '89']]) {
    const response = await getFilm({ Range: 'bytes=' + range });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('Content-Range'), 'bytes ' + expected.at(0) + '-' + expected.at(-1) + '/10');
    assert.equal(await response.text(), expected);
  }
  const invalid = await getFilm({ Range: 'bytes=10-' });
  assert.equal(invalid.status, 416);
  assert.equal(invalid.headers.get('Content-Range'), 'bytes */10');
});

test('ordinary requests and changed files serve complete films', async () => {
  for (const headers of [{}, { Range: 'bytes=1-2', 'If-Range': '"old"' }]) {
    const response = await getFilm(headers);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Accept-Ranges'), 'bytes');
    assert.equal(await response.text(), '0123456789');
  }
});
