import { DurableObject } from 'cloudflare:workers';

const visitorCookie = 'orechou_visited';

export class VisitCounter extends DurableObject {
  constructor(state, env) {
    super(state, env);
    this.sql = state.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS visits (
        id INTEGER PRIMARY KEY,
        visitors INTEGER NOT NULL,
        views INTEGER NOT NULL
      )
    `);
  }

  record(isNewVisitor) {
    return this.sql.exec(`
      INSERT INTO visits (id, visitors, views) VALUES (1, ?, 1)
      ON CONFLICT(id) DO UPDATE SET
        visitors = visits.visitors + excluded.visitors,
        views = visits.views + 1
      RETURNING visitors, views
    `, isNewVisitor ? 1 : 0).one();
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/visits') return env.ASSETS.fetch(request);

    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (request.headers.get('Origin') !== url.origin) {
      return new Response(null, { status: 403 });
    }

    const cookies = request.headers.get('Cookie') ?? '';
    const isNewVisitor = !cookies.split(';').some((cookie) => cookie.trim() === `${visitorCookie}=1`);
    const counts = await env.VISIT_COUNTER.getByName('home').record(isNewVisitor);
    const headers = new Headers({ 'Cache-Control': 'no-store' });
    if (isNewVisitor) {
      const secure = url.protocol === 'https:' ? '; Secure' : '';
      headers.set('Set-Cookie', `${visitorCookie}=1; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`);
    }
    return Response.json(counts, { headers });
  },
};
