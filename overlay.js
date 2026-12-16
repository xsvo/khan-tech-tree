// Isolated content script on khanacademy.org: on the end-of-exercise / quiz / test summary,
// makes every "Skill level changes" row that isn't Mastered clickable, opening that skill's practice.
(() => {
  // Khan's level icon carries aria-label "<points> out of 100 Mastery points" (100 = Mastered).
  const PTS = /(\d+)\D+100\b/;
  const pts = el => { const m = (el.getAttribute('aria-label') || '').match(PTS); return m ? +m[1] : null; };
  const norm = t => t.toLowerCase().replace(/\s+/g, ' ').trim();
  const slugify = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const cache = {}; // normalised title -> slug | null (unknown)

  // A summary row is: <text span> <start-level icon> [<div: arrow svg + end-level icon>]
  const rowOf = icon => {
    let el = icon.parentElement;
    for (let i = 0; el && i < 4; i++, el = el.parentElement) {
      const first = el.firstElementChild;
      if (first && first.tagName === 'SPAN' && !first.querySelector('[aria-label]') && first.textContent.trim() && el.children.length <= 3)
        return isSummary(el.parentElement) ? el : null;
    }
    return null;
  };
  // Only the summary list draws Khan's up / down / no-change arrows between the two level icons.
  const ARROW = 'path[d^="M18 33v7"], path[d^="M31 34v-7"]';
  const isSummary = list => !!(list && list.querySelector(ARROW));

  const style = () => {
    if (document.getElementById('ktt-overlay-style')) return;
    const s = document.createElement('style');
    s.id = 'ktt-overlay-style';
    s.textContent = `
      [data-ktt-row="link"] { cursor: pointer; border-radius: 6px; transition: background .12s; }
      [data-ktt-row="link"]:hover, [data-ktt-row="link"]:focus-visible { background: #eef4ff; outline: none; }
      [data-ktt-row="link"] > span:first-child { color: #1865f2; text-decoration: underline; text-underline-offset: 3px; }
      [data-ktt-row="link"] > span:first-child::after { content: "  Practice \\2192"; font-size: 12px; font-weight: 700; text-decoration: none; display: inline-block; margin-left: 8px; }
    `;
    (document.head || document.documentElement).appendChild(s);
  };

  const hrefFor = title => {
    const k = norm(title), seen = (self.__kttTitles || {})[k];
    const slug = seen || cache[k];
    if (slug) return 'https://www.khanacademy.org/e/' + slug;
    if (cache[k] === null) return 'https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(title);
    return 'https://www.khanacademy.org/e/' + slugify(title);
  };

  const wire = (row, title) => {
    if (row.dataset.kttRow === 'link') return;
    row.dataset.kttRow = 'link';
    row.setAttribute('role', 'link');
    row.tabIndex = 0;
    row.title = 'Practise "' + title + '"';
    const go = e => {
      const url = hrefFor(title);
      if (e.ctrlKey || e.metaKey || e.button === 1) window.open(url, '_blank');
      else location.assign(url);
    };
    row.addEventListener('click', go);
    row.addEventListener('auxclick', e => { if (e.button === 1) go(e); });
    row.addEventListener('keydown', e => { if (e.key === 'Enter') go(e); });
  };

  let busy = false;
  const scan = async () => {
    if (busy) return; busy = true;
    try {
      const rows = new Map();
      document.querySelectorAll('[aria-label]').forEach(icon => {
        const p = pts(icon); if (p == null) return;
        const row = rowOf(icon); if (!row || row.dataset.kttRow === 'link') return;
        rows.set(row, p); // icons come in document order, so the end level (the last icon) wins
      });
      const todo = [];
      for (const [row, p] of rows) {
        const title = row.firstElementChild.textContent.trim();
        if (p >= 100) { row.dataset.kttRow = 'mastered'; continue; }
        todo.push([row, title]);
      }
      if (!todo.length) return;
      style();
      const ask = [...new Set(todo.map(([, t]) => norm(t)).filter(k => !(k in cache) && !(self.__kttTitles || {})[k]))];
      if (ask.length) {
        try {
          const res = await chrome.runtime.sendMessage({ type: 'lookupSkills', titles: ask });
          for (const k of ask) cache[k] = (res && res[k]) || null;
        } catch (e) { /* extension reloaded; fall back to slugified titles */ }
      }
      for (const [row, title] of todo) if (row.isConnected) wire(row, title);
    } finally { busy = false; }
  };

  let t = null;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 300); })
    .observe(document, { childList: true, subtree: true });
})();
