// Vercel serverless function: checks that a parent really shared First Rungs before the
// eleven-page questionnaire report is made. The parent pastes the link to their public post;
// this looks the post up through the platform's own public, keyless service and checks that it
// links to firstrungs.org. Supported: Bluesky (public AppView API), X (oEmbed), Facebook and
// Threads (Meta oEmbed, tokenless since June 2026; public posts only). LinkedIn has no such
// service and is not offered. Nothing is stored or logged: not the link, not the handle.
// What this cannot prove: that the post is the parent's own, or that it stays up. Apache-2.0.
import { visitorWait, tooMany, waitText } from './_guard.js';

// firstrungs.org as its own domain: not notfirstrungs.org, not firstrungs.org.evil.example.
const SITE = /(^|[^\w.-])(www\.)?firstrungs\.org(?![\w.-]*\w)/i;
const TIMEOUT = 8000;
const get = async (url, opts = {}) => {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), TIMEOUT);
  try { return await fetch(url, { ...opts, signal: ctl.signal, headers: { 'User-Agent': 'firstrungs.org share check', ...(opts.headers || {}) } }); } finally { clearTimeout(t); }
};
const json = async (url) => { const r = await get(url); if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status}`), { status: r.status }); return r.json(); };

// Which platform a pasted link belongs to, and the parts needed to look it up. null if unsupported.
export function parsePost(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.toLowerCase().replace(/^(www|m|mobile)\./, '');
  const p = u.pathname.split('/').filter(Boolean);
  if (host === 'bsky.app' && p[0] === 'profile' && p[2] === 'post' && p[1] && /^[a-z0-9]+$/i.test(p[3] || '')) return { platform: 'bluesky', actor: p[1], rkey: p[3] };
  if ((host === 'x.com' || host === 'twitter.com') && p[1] === 'status' && /^\d{5,25}$/.test(p[2] || '') && /^\w{1,15}$/.test(p[0])) return { platform: 'x', url: `https://twitter.com/${p[0]}/status/${p[2]}` };
  if (host === 'facebook.com' || host === 'fb.com') return { platform: 'facebook', url: `https://www.facebook.com${u.pathname}${u.search}` };
  if ((host === 'threads.net' || host === 'threads.com') && /^@[\w.]{1,40}$/.test(p[0] || '') && p[1] === 'post' && /^[\w-]{5,40}$/.test(p[2] || '')) return { platform: 'threads', url: `https://www.threads.com/${p[0]}/post/${p[2]}` };
  return null;
}

// t.co links in an X post: follow each one hop to see where it points.
async function tcoTargets(html) {
  const links = [...new Set([...String(html).matchAll(/https:\/\/t\.co\/[A-Za-z0-9]{4,20}/g)].map((m) => m[0]))].slice(0, 5);
  const out = [];
  for (const l of links) { try { const r = await get(l, { method: 'HEAD', redirect: 'manual' }); out.push(r.headers.get('location') || ''); } catch {} }
  return out.join(' ');
}

export async function checkPost(post) {
  if (post.platform === 'bluesky') {
    let did = post.actor;
    if (!did.startsWith('did:')) did = (await json(`https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle?handle=${encodeURIComponent(post.actor)}`)).did;
    const d = await json(`https://public.api.bsky.app/xrpc/app.bsky.feed.getPosts?uris=${encodeURIComponent(`at://${did}/app.bsky.feed.post/${post.rkey}`)}`);
    const p = (d.posts || [])[0];
    if (!p) return { ok: false, reason: 'missing' };
    const r = p.record || {};
    const own = [r.text, ...(r.facets || []).flatMap((f) => (f.features || []).map((x) => x.uri || '')), r.embed && r.embed.external && r.embed.external.uri, r.embed && r.embed.media && r.embed.media.external && r.embed.media.external.uri];
    return { ok: own.some((t) => t && SITE.test(String(t).replace(/^https?:\/\//, ' '))), reason: 'nolink' };
  }
  if (post.platform === 'x') {
    const d = await json(`https://publish.x.com/oembed?omit_script=true&url=${encodeURIComponent(post.url)}`);
    const body = (String(d.html || '').match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '';
    if (SITE.test(body.replace(/<[^>]+>/g, ' '))) return { ok: true };
    return { ok: (await tcoTargets(body)).split(' ').some((t) => { try { return /^(www\.)?firstrungs\.org$/i.test(new URL(t).hostname); } catch { return false; } }), reason: 'nolink' };
  }
  if (post.platform === 'facebook') {
    const d = await json(`https://graph.facebook.com/oembed_post?omitscript=true&url=${encodeURIComponent(post.url)}`);
    return { ok: SITE.test(d.html || ''), reason: 'nolink' };
  }
  if (post.platform === 'threads') {
    const d = await json(`https://graph.threads.net/v1.0/oembed?url=${encodeURIComponent(post.url)}`);
    return { ok: SITE.test(d.html || ''), reason: 'nolink' };
  }
  return { ok: false, reason: 'unsupported' };
}

export const MESSAGES = {
  unsupported: 'Paste the link to a post on Bluesky, X, Facebook or Threads.',
  missing: 'We could not find that post. Check the link, and make sure the post is public.',
  nolink: 'We found the post, but it does not link to firstrungs.org. Add the link, or type firstrungs.org in the post, and try again.',
  error: 'We could not check the post just now. Please try again in a minute.',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  const post = parsePost(d && typeof d.url === 'string' ? d.url.slice(0, 500) : '');
  if (!post) return res.status(400).json({ ok: false, error: MESSAGES.unsupported });
  const wait = visitorWait(req, Date.now(), 'share:');
  if (wait) return tooMany(res, wait, `Please try again in ${waitText(wait)}.`);
  try {
    const r = await checkPost(post);
    return res.status(200).json(r.ok ? { ok: true } : { ok: false, error: MESSAGES[r.reason] || MESSAGES.nolink });
  } catch (e) {
    const missing = [400, 401, 403, 404].includes(e.status);
    return res.status(missing ? 200 : 502).json({ ok: false, error: missing ? MESSAGES.missing : MESSAGES.error });
  }
}
