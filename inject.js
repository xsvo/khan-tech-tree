// Runs inside khanacademy.org pages. Copies the JSON answers Khan's own page receives from its
// /api/internal/graphql endpoint and hands them to the extension. It sends nothing anywhere else.
(() => {
  if (window.__kttHooked) return; window.__kttHooked = true;
  const post = (url, text) => {
    if (!text || text.length > 4e6) return;
    const op = (String(url).match(/graphql\/([A-Za-z0-9_]+)/) || [])[1] || '?';
    window.postMessage({ __ktt: 1, op, text }, location.origin);
  };
  const isGql = u => /\/api\/internal\/graphql\//.test(String(u));
  const of = window.fetch;
  window.fetch = function (input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    const p = of.apply(this, arguments);
    if (isGql(url)) p.then(r => r.clone().text().then(t => post(url, t))).catch(() => {});
    return p;
  };
  const oo = XMLHttpRequest.prototype.open, os = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) { this.__kttUrl = u; return oo.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function () {
    if (isGql(this.__kttUrl)) this.addEventListener('load', () => { try { post(this.__kttUrl, this.responseText); } catch (e) {} });
    return os.apply(this, arguments);
  };
})();
