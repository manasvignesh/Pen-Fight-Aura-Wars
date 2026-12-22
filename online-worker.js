import { download, releases } from './releases.js';
const server = 'https://pen-fight-royale-matchmaking.onrender.com';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/releases') return releases(request, env.RELEASES);
    if (url.pathname.startsWith('/downloads/')) return download(request, env, ctx);
    if (!url.pathname.startsWith('/api/online/')) return env.ASSETS.fetch(request);
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return new Response(null, { status: 403 });
    if (!['GET', 'POST', 'PUT', 'DELETE'].includes(request.method)) {
      return new Response(null, { status: 404 });
    }
    const headers = new Headers({ Accept: 'application/json' });
    for (const key of ['Content-Type', 'Authorization']) {
      if (request.headers.has(key)) headers.set(key, request.headers.get(key));
    }
    const response = await fetch(server + url.pathname + url.search, {
      method: request.method, headers, body: request.body, redirect: 'manual',
    });
    const result = new Headers({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    result.set('Content-Type', 'application/json');
    if (response.headers.has('Retry-After')) result.set('Retry-After', response.headers.get('Retry-After'));
    return new Response(response.body, { status: response.status, headers: result });
  },
};
