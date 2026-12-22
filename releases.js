// Advance each channel only when that update is available to its players.
const direct = { code: 38, name: '1.2.31' };
const play = null;
const dayIST = time => new Date(time + 19800000).toISOString().slice(0, 10);

export async function download(request, env, ctx) {
  const response = await env.ASSETS.fetch(request);
  const path = new URL(request.url).pathname;
  const match = /^\/downloads\/Pen-Fight-Aura-Wars-(\d+\.\d+\.\d+)\.apk$/.exec(path);
  const startsFile = response.status === 200 ||
    (response.status === 206 && response.headers.get('Content-Range')?.startsWith('bytes 0-'));
  if (match && request.method === 'GET' && startsFile &&
      !/prefetch/i.test(request.headers.get('Sec-Purpose') || request.headers.get('Purpose') || '')) {
    ctx.waitUntil(env.RELEASES.prepare(
      'INSERT INTO apk_daily(day, version, requests) VALUES (?, ?, 1) ON CONFLICT(day, version) DO UPDATE SET requests=requests+1'
    ).bind(dayIST(Date.now()), match[1]).run().catch(() => console.error('APK count failed')));
  }
  return response;
}

export async function releases(request, db) {
  const reply = recorded => Response.json({direct, play, recorded}, {headers:{'Cache-Control':'no-store'}});
  if (request.method === 'GET') return reply(false);
  if (request.method !== 'POST') return new Response(null, {status:405});
  if (!request.headers.get('Content-Type')?.startsWith('application/json') ||
      Number(request.headers.get('Content-Length') || Infinity) > 512) return new Response(null, {status:400});
  const body = await request.json().catch(() => null);
  const match = typeof body?.event === 'string' &&
    /^([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})\|(\d{13})\|(new|upgrade)\|(\d{1,7})$/.exec(body.event);
  if (!match || !['direct','play'].includes(body.channel) || +match[4] < 38 ||
      +match[4] > Math.max(direct.code, play?.code ?? 0)) return new Response(null, {status:400});
  const now = Date.now();
  const timestamp = +match[2];
  const day = dayIST(timestamp > now || timestamp < Date.UTC(2026,11,21) ? now : timestamp);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(match[1]));
  try {
    await db.prepare('INSERT OR IGNORE INTO first_launch(receipt, day, channel, build, kind) VALUES (?, ?, ?, ?, ?)')
      .bind(Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join(''),
        day, body.channel, Number(match[4]), match[3]).run();
    return reply(true);
  } catch {
    return reply(false);
  }
}
