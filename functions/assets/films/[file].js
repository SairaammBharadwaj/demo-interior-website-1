// Pages can ignore Range on static MP4s. Support native players' single-range
// probes and seeks. Only the small, approved film URLs reach this handler.
export async function onRequestGet({ request, env }) {
  const asset = await env.ASSETS.fetch(request.url);
  if (asset.status !== 200 || !asset.headers.get('Content-Type')?.startsWith('video/mp4')) {
    return asset;
  }

  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  const range = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/i);
  const ifRange = request.headers.get('If-Range');
  if (!range || (!range[1] && !range[2]) || (ifRange && ifRange !== headers.get('ETag'))) {
    return new Response(asset.body, { headers });
  }

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
}
