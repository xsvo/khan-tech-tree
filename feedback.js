// Isolated content script on khanacademy.org: when you press Check on an exercise, Khan opens a
// popover ("Not quite yet...", "Way to go!") anchored to the Check / Next question button that
// has to be closed by mouse or extra key presses. This hides that popover, closes it through
// Khan's own close button (so Khan's state and focus stay right), and shows its text as a banner
// at the top of the screen that ignores the mouse and fades away by itself.
// Turn off with the "fading banner" checkbox in the tree's Sync panel (settings.quietFeedback).
(() => {
  // The footer buttons Khan anchors the answer popover to.
  const ANCHORS = { 'exercise-check-answer': 'wrong', 'exercise-next-question': 'right' };
  const SHOW_MS = 2200, FADE_MS = 400;
  let on = true;
  const done = new WeakSet();

  const readSetting = st => { on = !(st && st.settings && st.settings.quietFeedback === false); };
  try {
    chrome.storage.local.get('settings', readSetting);
    chrome.storage.onChanged.addListener((ch, area) => { if (area === 'local' && ch.settings) readSetting({ settings: ch.settings.newValue }); });
  } catch (e) { /* extension reloaded: keep the default */ }

  const style = () => {
    if (document.getElementById('ktt-feedback-style')) return;
    const s = document.createElement('style');
    s.id = 'ktt-feedback-style';
    s.textContent = `
      [data-ktt-quiet] { visibility: hidden !important; pointer-events: none !important; }
      #ktt-toast { position: fixed; top: 14px; left: 50%; z-index: 2147483647; pointer-events: none;
        transform: translate(-50%, -8px); opacity: 0; transition: opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease;
        max-width: min(560px, calc(100vw - 32px)); padding: 10px 18px; border-radius: 10px;
        font: 15px/1.35 "Lato", system-ui, -apple-system, "Segoe UI", sans-serif; color: #fff; text-align: center;
        box-shadow: 0 6px 24px rgba(0,0,0,.18); user-select: none; }
      #ktt-toast.show { opacity: 1; transform: translate(-50%, 0); }
      #ktt-toast.right { background: #00a60e; }
      #ktt-toast.wrong { background: #d92916; }
      #ktt-toast b { font-weight: 700; margin-right: 6px; }
    `;
    (document.head || document.documentElement).appendChild(s);
  };

  let toast, hideT, removeT;
  const show = (kind, title, body) => {
    style();
    if (!toast || !toast.isConnected) {
      toast = document.createElement('div');
      toast.id = 'ktt-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    clearTimeout(hideT); clearTimeout(removeT);
    toast.className = kind;
    toast.textContent = '';
    if (title) { const b = document.createElement('b'); b.textContent = title; toast.appendChild(b); }
    if (body) toast.appendChild(document.createTextNode(body));
    void toast.offsetWidth; // restart the fade-in when a banner replaces another
    toast.classList.add('show');
    hideT = setTimeout(() => toast.classList.remove('show'), SHOW_MS);
    removeT = setTimeout(() => toast.remove(), SHOW_MS + FADE_MS + 50);
  };

  const handle = dlg => {
    if (done.has(dlg)) return;
    const id = dlg.id;
    if (!id) return;
    const anchor = document.getElementById(id + '-anchor') ||
      document.querySelector('[aria-controls="' + CSS.escape(id) + '"]');
    const kind = anchor && ANCHORS[anchor.getAttribute('data-testid')];
    if (!kind) return;
    done.add(dlg);
    if (!on) return;
    dlg.setAttribute('data-ktt-quiet', '');
    style();
    const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
    const title = txt(document.getElementById(id + '-title') || dlg.querySelector('h1,h2,h3,h4'));
    const body = txt(document.getElementById(id + '-content'));
    show(kind, title, body);
    // Close it the way a click on its X would, after React has finished mounting it.
    setTimeout(() => {
      const x = dlg.querySelector('[data-testid="popover-close-btn"]');
      if (x && dlg.isConnected) x.click();
      // Keep the keyboard flowing: after a right answer Enter should go to "Next question".
      if (kind === 'right') {
        const next = document.querySelector('[data-testid="exercise-next-question"]');
        const a = document.activeElement;
        if (next && (!a || a === document.body || dlg.contains(a))) next.focus();
      }
    }, 0);
  };

  const scan = root => {
    if (root.nodeType !== 1) return;
    if (root.matches('[role="dialog"][aria-labelledby]')) handle(root);
    root.querySelectorAll('[role="dialog"][aria-labelledby]').forEach(handle);
  };

  new MutationObserver(muts => {
    for (const m of muts) for (const n of m.addedNodes) scan(n);
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) scan(document.body);
})();
