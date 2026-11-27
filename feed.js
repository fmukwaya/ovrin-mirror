/* Signed live feed and the three signal lists. No dependencies; same rules as deploy/feed/verify.mjs.
   ovrinVerifyFeed(envelope, pinnedKeys, {notBefore}) -> the feed object, or rejects with {reason}:
     shape | key | signature | json | rollback
   A refused feed is never shown: the page keeps its sample or last good data and says the feed was refused.
   ovrinLists(sigs) -> {now, macro, far}: rows that concern the household now, slow price trends, and
   events outside Europe. A row without a list name counts as "now", so nothing is ever hidden by mistake. */
(function (root) {
  function refuse(reason) { var e = new Error('feed refused: ' + reason); e.reason = reason; return e; }
  function b64u(s) {
    if (typeof s !== 'string' || !/^[A-Za-z0-9_-]+$/.test(s)) throw refuse('shape');
    var bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4));
    return Uint8Array.from(bin, function (c) { return c.charCodeAt(0); });
  }
  async function ovrinVerifyFeed(e, pinned, opt) {
    var notBefore = (opt && opt.notBefore) || '';
    if (!e || typeof e !== 'object' || e.v !== 1 || e.alg !== 'ES256' || typeof e.kid !== 'string'
        || typeof e.payload !== 'string' || typeof e.sig !== 'string') throw refuse('shape');
    var jwk = (Array.isArray(pinned) ? pinned : []).find(function (k) { return k && k.kid === e.kid && k.kty === 'EC' && k.crv === 'P-256'; });
    if (!jwk) throw refuse('key');
    var sig = b64u(e.sig);
    if (sig.length !== 64) throw refuse('shape');
    var ok = false;
    try {
      var key = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y },
        { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, new TextEncoder().encode(e.payload));
    } catch (x) { ok = false; }
    if (!ok) throw refuse('signature');
    var feed;
    try { feed = JSON.parse(e.payload); } catch (x) { throw refuse('json'); }
    if (!feed || typeof feed !== 'object' || Array.isArray(feed) || typeof feed.updated !== 'string'
        || isNaN(Date.parse(feed.updated))) throw refuse('json');
    if (notBefore && Date.parse(feed.updated) < Date.parse(notBefore)) throw refuse('rollback');
    return feed;
  }
  function ovrinLists(sigs) {
    var out = { now: [], macro: [], far: [] };
    (Array.isArray(sigs) ? sigs : []).forEach(function (s) {
      if (s) out[s.b === 'macro' ? 'macro' : s.b === 'global_watch' ? 'far' : 'now'].push(s);
    });
    return out;
  }
  root.ovrinVerifyFeed = ovrinVerifyFeed;
  root.ovrinLists = ovrinLists;
})(typeof window !== 'undefined' ? window : globalThis);
