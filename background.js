importScripts('courses.js');
const TREE = chrome.runtime.getURL('tree.html');

chrome.action.onClicked.addListener(async () => {
  // runtime.getContexts finds our own open tree tab without the broad "tabs" permission.
  const [t] = await chrome.runtime.getContexts({ contextTypes: ['TAB'], documentUrls: [TREE] });
  if (t && t.tabId >= 0) { chrome.tabs.update(t.tabId, { active: true }); chrome.windows.update(t.windowId, { focused: true }); }
  else chrome.tabs.create({ url: TREE });
});

// Merge progress found on Khan pages into storage; the tree page listens for changes.
let queue = Promise.resolve();
// Khan's mastery map keys skills by progressKey ("e" + content id, e.g. ex01195ec8 for exercise x01195ec8);
// course pages tell us which content id is which skill. Both are kept so either can arrive first.
const keyFor = (idmap, id) => idmap[id] || (id[0] === 'e' && idmap[id.slice(1)]) || idmap['x' + id] || null;
const merge = msg => queue = queue.then(async () => {
  const st = await chrome.storage.local.get(['levels', 'diag', 'idmap', 'pendingRaw']);
  const levels = st.levels || {}, idmap = st.idmap || {}, pendingRaw = st.pendingRaw || {};
  Object.assign(idmap, msg.ids || {});
  Object.assign(pendingRaw, msg.raw || {});
  const incoming = Object.assign({}, msg.levels || {});
  for (const [id, l] of Object.entries(pendingRaw)) { const k = keyFor(idmap, id); if (k) { incoming[k] = Math.max(incoming[k] || 0, l); } }
  let changed = 0;
  for (const [k, v] of Object.entries(incoming)) if (levels[k] !== v) { levels[k] = v; changed++; }
  const diag = st.diag || { ops: {}, samples: [], pages: [] };
  for (const [k, n] of Object.entries(msg.ops || {})) diag.ops[k] = n;
  diag.samples = (msg.samples || []).concat(diag.samples).slice(0, 30);
  diag.pages = [msg.page].concat(diag.pages.filter(p => p !== msg.page)).slice(0, 20);
  diag.ids = Object.keys(idmap).length; diag.raw = Object.keys(pendingRaw).length;
  diag.unmatched = Object.keys(pendingRaw).filter(id => !keyFor(idmap, id)).slice(0, 15);
  diag.idSample = Object.entries(idmap).slice(0, 15);
  const set = { diag, signedOut: false, idmap, pendingRaw };
  if (changed) { set.levels = levels; set.updated = Date.now(); }
  await chrome.storage.local.set(set);
  if (full.running) full.lastActivity = Date.now();
});

// Exercise title -> slug, for the clickable rows on Khan's end-of-practice summary (overlay.js).
let titleMap = null;
const lookupSkills = async titles => {
  if (!titleMap) titleMap = await fetch(chrome.runtime.getURL('skill-titles.json')).then(r => r.json()).catch(() => ({}));
  const out = {};
  for (const t of titles || []) if (titleMap[t]) out[t] = titleMap[t];
  return out;
};

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg.type === 'lookupSkills') { lookupSkills(msg.titles).then(reply); return true; }
  if (msg.type === 'progress') merge(msg);
  else if (msg.type === 'signedOut') chrome.storage.local.set({ signedOut: true });
  else if (msg.type === 'fullRefresh') fullRefresh();
});

// Full refresh: load every course page once, in a minimised window, so the page hook can read it.
const full = { running: false, lastActivity: 0 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function fullRefresh() {
  if (full.running) return;
  full.running = true;
  const total = KTT_COURSES.length;
  const status = async (done, extra) => chrome.storage.local.set({ full: Object.assign({ running: true, done, total }, extra || {}) });
  let win;
  const keep = setInterval(() => chrome.runtime.getPlatformInfo(() => {}), 20000);
  try {
    await status(0);
    win = await chrome.windows.create({ url: 'about:blank', state: 'minimized', focused: false });
    const tabId = win.tabs[0].id;
    for (let i = 0; i < total; i++) {
      full.lastActivity = Date.now();
      await chrome.tabs.update(tabId, { url: 'https://www.khanacademy.org' + KTT_COURSES[i] });
      const start = Date.now();
      await sleep(4000);
      // wait until progress messages have been quiet for 4 s, at most 25 s per course
      while (Date.now() - start < 25000 && Date.now() - full.lastActivity < 4000) await sleep(1000);
      await status(i + 1);
      const s = await chrome.storage.local.get('signedOut');
      if (s.signedOut && i >= 1) break;
    }
  } catch (e) { console.warn('full refresh stopped', e); }
  finally {
    if (win) try { await chrome.windows.remove(win.id); } catch (e) {}
    clearInterval(keep);
    full.running = false;
    await chrome.storage.local.set({ full: { running: false, finished: Date.now() } });
  }
}

const schedule = () => chrome.alarms.create('fullRefresh', { periodInMinutes: 720, delayInMinutes: 2 });
chrome.runtime.onInstalled.addListener(schedule);
chrome.runtime.onStartup.addListener(schedule);
chrome.alarms.onAlarm.addListener(async a => {
  if (a.name !== 'fullRefresh') return;
  const st = await chrome.storage.local.get(['settings', 'full']);
  // Off by default: the user switches the 12-hour refresh on in the Khan sync panel.
  if (!(st.settings && st.settings.autoRefresh === true)) return;
  if (st.full && st.full.finished && Date.now() - st.full.finished < 11 * 3600e3) return;
  fullRefresh();
});
