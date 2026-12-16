// Backup and restore of everything the tree remembers, as one JSON file.
// Removing the extension deletes both its chrome.storage and the tree page's localStorage,
// so this file is the only way to carry progress across a reinstall.
(() => {
const FORMAT = 'khan-tech-tree-backup', VERSION = 1;
const LOCAL_KEYS = ['kaTechTree.learned', 'kaTechTree.skills', 'kaTechTree.addons'];
const EXT_KEYS = ['levels', 'idmap', 'pendingRaw', 'settings', 'updated'];
const LAST = 'kaTechTree.lastBackup';
const ext = typeof chrome !== 'undefined' && chrome.storage && chrome.runtime && chrome.runtime.id;
const extGet = keys => ext ? chrome.storage.local.get(keys) : Promise.resolve({});
const extSet = obj => ext ? chrome.storage.local.set(obj) : Promise.resolve();
const readLocal = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };

const bmodal = document.getElementById('bmodal'), bres = document.getElementById('bres'), bstat = document.getElementById('bstat');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const lv = v => Math.max(0, Math.min(4, Math.round(+v) || 0));
// keep only well-formed entries, so a damaged or hand-edited file can't break the tree
const clean = {
  learned: v => Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string'))] : [],
  levels: v => { const o = {}; if (isObj(v)) for (const [k, x] of Object.entries(v)) { const l = lv(x); if (l) o[k] = l; } return o; },
  flags: v => { const o = {}; if (isObj(v)) for (const [k, x] of Object.entries(v)) if (typeof x === 'boolean') o[k] = x; return o; },
  strings: v => { const o = {}; if (isObj(v)) for (const [k, x] of Object.entries(v)) if (typeof x === 'string') o[k] = x; return o; },
};
const maxMerge = (a, b) => { const o = Object.assign({}, a); for (const [k, v] of Object.entries(b)) o[k] = Math.max(o[k] || 0, v); return o; };

const counts = (local, extd) => {
  const c = n => Object.keys(n || {}).length;
  return `${(local['kaTechTree.learned'] || []).length} courses ticked, ${c(local['kaTechTree.skills'])} skill levels in the tree` +
    (extd ? `, ${c(extd.levels)} Khan skills, quizzes and tests synced` : '');
};
const showState = async () => {
  const local = {}; LOCAL_KEYS.forEach(k => local[k] = readLocal(k));
  const st = await extGet(['levels']);
  const last = +localStorage.getItem(LAST) || 0;
  bstat.innerHTML = `This browser has ${esc(counts(local, ext ? st : null))}.<br>Last backup saved: <b>${last ? new Date(last).toLocaleString() : 'never'}</b>`;
};

const exportBackup = async () => {
  const data = { format: FORMAT, version: VERSION, exported: new Date().toISOString(), app: ext ? chrome.runtime.getManifest().version : 'page', local: {}, ext: null };
  LOCAL_KEYS.forEach(k => { const v = readLocal(k); if (v != null) data.local[k] = v; });
  if (ext) data.ext = await extGet(EXT_KEYS);
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `khan-tech-tree-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  localStorage.setItem(LAST, Date.now());
  bres.textContent = `Saved ${a.download} to your downloads. Keep it somewhere safe.`;
  showState();
};

const parseBackup = text => {
  let d; try { d = JSON.parse(text); } catch (e) { throw new Error('That file is not a Tech Tree for Khan Academy backup (it is not valid JSON).'); }
  if (!isObj(d) || d.format !== FORMAT) throw new Error('That file is not a Tech Tree for Khan Academy backup.');
  if (+d.version > VERSION) throw new Error('That backup was made by a newer version of the extension. Update the extension first.');
  const l = isObj(d.local) ? d.local : {}, e = isObj(d.ext) ? d.ext : null;
  return {
    local: { learned: clean.learned(l['kaTechTree.learned']), skills: clean.levels(l['kaTechTree.skills']), addons: clean.flags(l['kaTechTree.addons']) },
    ext: e && { levels: clean.levels(e.levels), idmap: clean.strings(e.idmap), pendingRaw: clean.levels(e.pendingRaw), settings: isObj(e.settings) ? e.settings : null, updated: +e.updated || 0 },
    exported: d.exported,
  };
};

const importBackup = async (text, replace) => {
  const b = parseBackup(text);
  if (replace) {
    localStorage.setItem('kaTechTree.learned', JSON.stringify(b.local.learned));
    localStorage.setItem('kaTechTree.skills', JSON.stringify(b.local.skills));
    localStorage.setItem('kaTechTree.addons', JSON.stringify(b.local.addons));
    if (ext) {
      const x = b.ext || { levels: {}, idmap: {}, pendingRaw: {}, settings: null, updated: 0 };
      const set = { levels: x.levels, idmap: x.idmap, pendingRaw: x.pendingRaw, updated: x.updated || null };
      if (x.settings) set.settings = x.settings;
      await extSet(set);
    }
  } else {
    // merge: a course stays ticked if either side has it, and each skill keeps its higher level
    const cur = { learned: clean.learned(readLocal('kaTechTree.learned')), skills: clean.levels(readLocal('kaTechTree.skills')), addons: clean.flags(readLocal('kaTechTree.addons')) };
    localStorage.setItem('kaTechTree.learned', JSON.stringify([...new Set(cur.learned.concat(b.local.learned))]));
    localStorage.setItem('kaTechTree.skills', JSON.stringify(maxMerge(cur.skills, b.local.skills)));
    localStorage.setItem('kaTechTree.addons', JSON.stringify(Object.assign(cur.addons, b.local.addons)));
    if (ext && b.ext) {
      const st = await extGet(EXT_KEYS);
      await extSet(Object.assign(!st.settings && b.ext.settings ? { settings: b.ext.settings } : {}, {
        levels: maxMerge(clean.levels(st.levels), b.ext.levels),
        idmap: Object.assign({}, b.ext.idmap, clean.strings(st.idmap)),
        pendingRaw: maxMerge(clean.levels(st.pendingRaw), b.ext.pendingRaw),
        updated: Math.max(+st.updated || 0, b.ext.updated) || null,
      }));
    }
  }
  return b;
};

document.getElementById('backup').onclick = () => { bmodal.hidden = false; bres.textContent = ''; showState(); };
document.getElementById('bclose').onclick = () => bmodal.hidden = true;
bmodal.addEventListener('pointerdown', e => e.stopPropagation());
bmodal.addEventListener('click', e => { if (e.target === bmodal) bmodal.hidden = true; });
document.getElementById('bsave').onclick = () => exportBackup().catch(e => bres.textContent = 'Could not save the backup: ' + e.message);
const bfile = document.getElementById('bfile');
document.getElementById('bload').onclick = () => { bfile.value = ''; bfile.click(); };
bfile.onchange = async () => {
  const f = bfile.files[0]; if (!f) return;
  const replace = document.querySelector('input[name="bmode"]:checked').value === 'replace';
  try {
    const b = await importBackup(await f.text(), replace);
    bres.textContent = `Restored backup from ${b.exported ? new Date(b.exported).toLocaleString() : f.name}. Reloading…`;
    setTimeout(() => location.reload(), 900);
  } catch (e) { bres.textContent = e.message; }
};
// exposed for tests
window.ktBackup = { parseBackup, importBackup, exportBackup };
})();
