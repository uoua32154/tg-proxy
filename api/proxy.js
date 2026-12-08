export const config = { runtime: 'edge' };

export default async function handler(request) {
  const url = new URL(request.url);
  const tgPath = url.searchParams.get('tg_path') || '';
  url.searchParams.delete('tg_path');
  const qs = url.searchParams.toString();
  const targetUrl = `https://telegram.org{tgPath}${qs ? '?' + qs : ''}`;

  return fetch(targetUrl, {
    method: request.method,
    headers: { 'content-type': request.headers.get('content-type') || 'application/json' },
    body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
  });
}
