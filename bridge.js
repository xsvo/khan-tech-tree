// Isolated content script on khanacademy.org: turns Khan's progress data into levels and stores them.
(() => {
  const LV = { MASTERED: 4, PROFICIENT: 3, FAMILIAR: 2, ATTEMPTED: 1, STRUGGLING: 1, NOT_STARTED: 0, UNSTARTED: 0, NOTSTARTED: 0 };
  const norm = v => { if (typeof v !== 'string' || v.length > 20) return null; const k = v.toUpperCase().replace(/[\s-]/g, '_'); return k in LV ? LV[k] : null; };
  const urlKey = u => {
    if (typeof u !== 'string') return null;
    const p = u.split('?')[0].split('#')[0];
    let m = p.match(/\/e\/([^/]+)\/?$/); if (m) return m[1];
    m = p.match(/\/quiz\/([^/]+)\/?$/); if (m) return 'quiz:' + m[1];
    m = p.match(/\/test\/([^/]+)\/?$/); if (m) return 'test:' + m[1];
    return null;
  };
  const URLF = ['relativeUrl', 'url', 'canonicalUrl', 'urlWithinCurationNode', 'nodeUrl', 'path', 'href', 'ka_url', 'kaUrl', 'defaultUrlPath'];
  const kindOf = o => String(o.__typename || o.contentKind || o.kind || '');
  const ids = {}; // content id -> key
  const titles = self.__kttTitles = {}; // exercise title -> slug seen in Khan's own data
  const own = o => {
    for (const f of URLF) { const k = urlKey(o[f]); if (k) return k; }
    const sl = o.slug || o.nodeSlug || o.contentSlug || o.exerciseSlug;
    if (typeof sl === 'string') { const kd = kindOf(o); if (/quiz/i.test(kd)) return 'quiz:' + sl; if (/test|challenge/i.test(kd)) return 'test:' + sl; if (!kd || /exercise|skill/i.test(kd)) return sl; }
    return null;
  };
  const ref = o => {
    if (!o || typeof o !== 'object') return null;
    for (const f of ['content', 'exercise', 'item', 'node', 'contentItem', 'learnableContent', 'assessment']) {
      const c = o[f]; if (c && typeof c === 'object') { const r = own(c) || (typeof c.id === 'string' && ('#' + c.id)); if (r) return r; }
    }
    const r = own(o); if (r) return r;
    for (const f of ['contentId', 'progressKey', 'exerciseId', 'itemId', 'id', 'contentDescriptor', 'descriptor']) if (typeof o[f] === 'string') return '#' + o[f].replace(/^[A-Za-z]+:/, '');
    return null;
  };
  const scoreLv = o => {
    let c, a;
    if (o.bestScore && typeof o.bestScore === 'object') { c = o.bestScore.numCorrect; a = o.bestScore.numAttempted; }
    else if (typeof o.numCorrect === 'number' && typeof o.numAttempted === 'number') { c = o.numCorrect; a = o.numAttempted; }
    else if (typeof o.bestScorePercentage === 'number') { c = o.bestScorePercentage; a = 100; }
    if (typeof c !== 'number' || !a) return null;
    const p = c / a; return p >= 1 ? 4 : p >= 0.7 ? 3 : p > 0 ? 2 : 1;
  };
  const found = [], samples = [];
  const walk = (o, parent, path, depth) => {
    if (depth > 40 || !o || typeof o !== 'object') return;
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, parent, path, depth + 1)); return; }
    if (typeof o.id === 'string') { const k = own(o); if (k) { const id = o.id.replace(/^[A-Za-z]+:/, ''); ids[id] = k; newIds[id] = k; } }
    { const k = own(o), t = o.translatedTitle || o.title || o.name; // title -> slug, for overlay.js
      if (k && !k.includes(':') && typeof t === 'string' && t.length < 200) titles[t.toLowerCase().replace(/\s+/g, ' ').trim()] = k; }
    let lv = null, lk = null;
    for (const [k, v] of Object.entries(o)) { if (typeof v === 'string' && /mastery|level|status|progress/i.test(k)) { const n = norm(v); if (n != null) { lv = n; lk = k; break; } } }
    if (lv == null) for (const [k, v] of Object.entries(o)) { if (typeof v === 'string' && v === v.toUpperCase()) { const n = norm(v); if (n != null) { lv = n; lk = k; break; } } }
    const sl = scoreLv(o);
    if (lv != null || sl != null) {
      const r = ref(o) || ref(parent);
      if (r) found.push([r, lv != null ? lv : sl, lv != null ? 'level' : 'score']);
      if (samples.length < 40) samples.push({ path: path.slice(-6).join('.'), key: lk, typename: o.__typename, keys: Object.keys(o).slice(0, 15), ref: r });
    }
    for (const [k, v] of Object.entries(o)) if (v && typeof v === 'object') walk(v, o, path.concat(k), depth + 1);
  };
  const ops = {};
  let pend = null;
  const newIds = {};
  const flush = () => {
    pend = null;
    const levels = {}, raw = {};
    for (const [r, l, how] of found.splice(0)) {
      if (r[0] === '#') { const id = r.slice(1); raw[id] = how === 'score' ? Math.max(raw[id] || 0, l) : l; continue; }
      levels[r] = how === 'score' ? Math.max(levels[r] || 0, l) : l;
    }
    const idsOut = Object.assign({}, newIds); for (const k in newIds) delete newIds[k];
    const s = samples.splice(0);
    try { chrome.runtime.sendMessage({ type: 'progress', levels, raw, ids: idsOut, ops, samples: s, page: location.pathname }); } catch (e) {}
  };
  const later = () => { if (!pend) pend = setTimeout(flush, 1500); };
  window.addEventListener('message', e => {
    if (e.source !== window || !e.data || e.data.__ktt !== 1) return;
    ops[e.data.op] = (ops[e.data.op] || 0) + 1;
    let j; try { j = JSON.parse(e.data.text); } catch (er) { return; }
    if (j && j.data && j.data.user === null && /progress/i.test(e.data.op)) { try { chrome.runtime.sendMessage({ type: 'signedOut' }); } catch (er) {} }
    walk(j, null, [e.data.op], 0); later();
  });
  // Backup reader: skill links whose label names a mastery level
  const RX = /\b(mastered|proficient|familiar|attempted|not started)\b/i, W = { 'not started': 0, attempted: 1, familiar: 2, proficient: 3, mastered: 4 };
  const lab = e => e && e.getAttribute ? ['aria-label', 'title', 'alt'].map(a => e.getAttribute(a)).filter(Boolean).join(' ') : '';
  const domRead = () => {
    document.querySelectorAll('a[href*="/e/"]').forEach(a => {
      const k = urlKey(a.getAttribute('href') || ''); if (!k) return;
      let s = lab(a) + ' ' + [...a.querySelectorAll('[aria-label],[title],[alt]')].map(lab).join(' ');
      const m = s.match(RX); if (m) found.push([k, W[m[1].toLowerCase()], 'level']);
    });
    later();
  };
  let dt = null;
  new MutationObserver(() => { clearTimeout(dt); dt = setTimeout(domRead, 2000); }).observe(document, { childList: true, subtree: true });
})();
