// Vercel visitor counter. The total is stored in Upstash Redis.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'wyl:visitors';

async function redis(...command) {
  const res = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(command),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || res.status);
  return data.result;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(500).json({ error: 'Redis is not connected' });

  const seen = /(^|;\s*)wyl_visitor=/.test(req.headers.cookie || '');
  const bot = /bot|crawl|spider|preview/i.test(req.headers['user-agent'] || '');

  try {
    // 999 so that the very first visitor sees 1,000. NX: only set once.
    await redis('SET', KEY, 999, 'NX');
    let count = Number(await redis('GET', KEY));
    if ((!seen && !bot) || count < 1000) {
      count = await redis('INCR', KEY);
      res.setHeader('Set-Cookie', 'wyl_visitor=1; Max-Age=31536000; Path=/; HttpOnly; Secure; SameSite=Lax');
    }
    res.status(200).json({ count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Counter unavailable' });
  }
}