'use strict';

const seedGuides = [
  {
    id: 'jp-bow',
    title: 'A bow can say a thousand things',
    region: 'Japan',
    category: 'Greetings',
    label: 'Greeting with respect',
    description: 'Bowing is a common greeting and a way to show thanks, apology, or respect. The depth and duration can vary with the relationship and situation.',
    context: 'There is no single bow for every occasion. In everyday settings, a small nod may be enough; follow the other person’s lead rather than trying to calculate an exact angle.',
    tip: 'A gentle nod and attentive posture are a good start. A warm verbal greeting is welcome too.',
    source: 'General cultural introduction'
  },
  {
    id: 'in-hospitality',
    title: 'Hospitality and the shared meal',
    region: 'India',
    category: 'Dining',
    label: 'Food & hospitality',
    description: 'In many Indian households, offering food or a second helping is a gesture of warmth. Meals may be shared, and practices differ widely between families and communities.',
    context: 'India has enormous regional, religious, and personal diversity. Some people eat with their hands, some use cutlery, and dietary practices vary. Never assume one custom represents everyone.',
    tip: 'Accept or politely decline with appreciation. Ask your host how they prefer the meal to be shared, and check dietary needs before bringing food.',
    source: 'General cultural introduction'
  },
  {
    id: 'maori-greeting',
    title: 'The hongi: a greeting of connection',
    region: 'Aotearoa New Zealand',
    category: 'Greetings',
    label: 'A meaningful greeting',
    description: 'The hongi is a traditional Māori greeting in which people gently press noses and sometimes foreheads. It can express connection and the sharing of breath.',
    context: 'It is culturally significant and is not a casual greeting to initiate without invitation. Practices and protocols can differ by iwi, setting, and occasion.',
    tip: 'Wait for your Māori host to guide the greeting. A respectful verbal greeting is appropriate if you are unsure.',
    source: 'General cultural introduction'
  },
  {
    id: 'thailand-feet',
    title: 'Mindful gestures in shared spaces',
    region: 'Thailand',
    category: 'Social customs',
    label: 'Body language',
    description: 'In Thai cultural contexts, the head is often treated with respect and the feet are generally considered the lowest part of the body. Pointing feet toward people or sacred objects may be impolite.',
    context: 'Norms vary by setting and individual. Be especially attentive in temples, homes, and formal spaces.',
    tip: 'Avoid touching someone’s head and be mindful of where your feet point when seated. Observe local cues.',
    source: 'General cultural introduction'
  },
  {
    id: 'france-meals',
    title: 'Taking time at the table',
    region: 'France',
    category: 'Dining',
    label: 'Dining rhythm',
    description: 'Meals in France can be social occasions where conversation and taking time are valued. In some settings, the meal follows several courses.',
    context: 'Dining habits differ between households, regions, and casual or formal occasions. There is no need to imitate every perceived rule.',
    tip: 'Follow the host’s pace, greet people when joining, and enjoy the conversation without rushing.',
    source: 'General cultural introduction'
  },
  {
    id: 'ghana-greetings',
    title: 'Make room for a proper greeting',
    region: 'Ghana',
    category: 'Greetings',
    label: 'Everyday courtesy',
    description: 'In many Ghanaian settings, greeting people before moving into a request or conversation is an important courtesy.',
    context: 'Ghana is home to many languages and communities, so greetings and expectations vary. Age, relationship, and setting can shape the interaction.',
    tip: 'Begin with a friendly hello and ask how someone is doing. Take your cue from the people around you.',
    source: 'General cultural introduction'
  },
  {
    id: 'kr-shoes',
    title: 'Shoes off, welcome in',
    region: 'South Korea',
    category: 'Social customs',
    label: 'At someone’s home',
    description: 'Removing shoes before entering many homes is a common practice in South Korea. Some traditional restaurants and other indoor spaces may also have shoe-removal areas.',
    context: 'Look for a shoe rack or a change in floor level, and follow the host’s lead. Not every venue follows the same practice.',
    tip: 'Wear clean, easy-to-remove shoes and check whether indoor slippers are provided.',
    source: 'General cultural introduction'
  },
  {
    id: 'mx-festival',
    title: 'Join celebrations with curiosity',
    region: 'Mexico',
    category: 'Traditions',
    label: 'Community celebrations',
    description: 'Public celebrations and family traditions can carry deep local meaning. Día de Muertos, for example, is a remembrance tradition with regional expressions and family practices.',
    context: 'Avoid treating a living tradition as a costume or a generic spectacle. The meaning, practices, and timing can differ across communities.',
    tip: 'Learn from local cultural organizations and hosts. Ask before photographing private or sacred moments.',
    source: 'General cultural introduction'
  },
  {
    id: 'sa-dress',
    title: 'Dress with place and occasion in mind',
    region: 'Saudi Arabia',
    category: 'Dress',
    label: 'Respectful dress',
    description: 'Expectations around dress vary by location, venue, and occasion. Modest clothing is often a considerate choice when visiting religious or formal spaces.',
    context: 'Rules and norms can change, and visitors should check current local guidance for the specific destination and venue.',
    tip: 'Research the venue before visiting, carry a light layer if useful, and follow posted requirements.',
    source: 'General cultural introduction'
  },
  {
    id: 'br-space',
    title: 'Read the room and the relationship',
    region: 'Brazil',
    category: 'Communication',
    label: 'Social interaction',
    description: 'Warm, expressive conversation and gestures are common in some Brazilian social settings, but personal preferences and regional styles vary.',
    context: 'Brazil is culturally diverse. Do not assume everyone enjoys close physical contact or the same conversational style.',
    tip: 'Start with a friendly greeting, notice the other person’s comfort, and let them set the tone.',
    source: 'General cultural introduction'
  }
];

const checklistSeed = [
  'I looked up local customs from sources connected to the community.',
  'I checked whether advice differs by region, religion, generation, or setting.',
  'I learned a polite local greeting or phrase.',
  'I checked dress expectations for the places I plan to visit.',
  'I considered dietary needs and table customs before sharing a meal.',
  'I will ask before photographing people, ceremonies, or sacred spaces.',
  'I will observe first and follow my host’s lead when unsure.',
  'I will avoid treating one person as a spokesperson for an entire culture.'
];

const activities = [
  {
    q: 'You are invited into a home and notice the host doing something unfamiliar before a meal. What is a thoughtful response?',
    a: 'Pause and observe, then politely ask your host what they recommend. Customs vary even within a country, so curiosity is better than assumption.'
  },
  {
    q: 'A local custom seems unusual to you. How can you respond respectfully?',
    a: 'Remember that your own habits are culturally shaped too. Seek context from trustworthy local voices and avoid judging a practice from first impressions.'
  },
  {
    q: 'You want to photograph a colorful community celebration. What should you do first?',
    a: 'Ask permission, check whether photography is welcome, and respect any restricted or private moments. A public event is not blanket consent.'
  },
  {
    q: 'A guide says “everyone in this country does this.” What should you remember?',
    a: 'Treat broad claims cautiously. Communities, regions, families, and individuals differ. Look for multiple local perspectives.'
  }
];

const VALID_VIEWS = ['home', 'explore', 'checklist', 'favorites', 'activity'];

const ICONS = {
  heartOutline: '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.8-9.3-9.3A5.3 5.3 0 0 1 12 6.8a5.3 5.3 0 0 1 9.3 4.4c-1.8 4.5-9.3 9.3-9.3 9.3Z"/></svg>',
  heartFilled: '<svg class="ico-svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.8-9.3-9.3A5.3 5.3 0 0 1 12 6.8a5.3 5.3 0 0 1 9.3 4.4c-1.8 4.5-9.3 9.3-9.3 9.3Z"/></svg>',
  pin: '<svg class="ico-svg sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
};

function cloneValue(val) {
  return typeof structuredClone === 'function'
    ? structuredClone(val)
    : JSON.parse(JSON.stringify(val));
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return cloneValue(fallback);
    const parsed = JSON.parse(raw);
    return parsed ?? cloneValue(fallback);
  } catch {
    return cloneValue(fallback);
  }
}

let guides = load('etiqora_guides', seedGuides);
let favorites = load('etiqora_favorites', []);
let checks = load('etiqora_checks', {});
let activityIndex = Number(safeGet('etiqora_activity') || 0);
if (!Number.isFinite(activityIndex) || activityIndex < 0) activityIndex = 0;
let editingId = null;
let currentView = 'home';
let deferredInstallPrompt = null;
let toastTimer = null;

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch {
    toast('Storage is full or unavailable.');
  }
}

function save() {
  safeSet('etiqora_guides', JSON.stringify(guides));
  safeSet('etiqora_favorites', JSON.stringify(favorites));
  safeSet('etiqora_checks', JSON.stringify(checks));
}

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

function navigate(view, { updateHash = true } = {}) {
  const target = VALID_VIEWS.includes(view) ? view : 'home';
  currentView = target;

  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === target));
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === target));

  const titles = {
    home: 'A little more understanding.',
    explore: 'Explore with curiosity.',
    checklist: 'Practice thoughtful habits.',
    favorites: 'Your saved field notes.',
    activity: 'Learn something new today.'
  };
  document.getElementById('pageTitle').textContent = titles[target] || 'Etiqora';

  if (updateHash && location.hash !== '#' + target) {
    try {
      history.replaceState(null, '', '#' + target);
    } catch {
      // ignore on restricted origins
    }
  }

  if (target === 'explore') renderGuides();
  if (target === 'checklist') renderChecklist();
  if (target === 'favorites') renderFavorites();

  window.scrollTo({ top: 0, behavior: 'auto' });
}

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => navigate(btn.dataset.view));
});

function card(g) {
  const fav = favorites.includes(g.id);
  const safeId = esc(g.id);
  return `
    <article class="guide-card">
      <div class="card-top">
        <span class="tag">${esc(g.category)}</span>
        <button class="fav ${fav ? 'on' : ''}" type="button" onclick="toggleFavorite('${safeId}')" aria-label="${fav ? 'Remove from' : 'Add to'} favorites" aria-pressed="${fav}">
          ${fav ? ICONS.heartFilled : ICONS.heartOutline}
        </button>
      </div>
      <h3>${esc(g.title)}</h3>
      <div class="region">${ICONS.pin}<span>${esc(g.region)} · ${esc(g.label || 'Field note')}</span></div>
      <p>${esc(g.description)}</p>
      <div class="card-actions">
        <button class="text-btn" type="button" onclick="showDetail('${safeId}')">Read field note <span aria-hidden="true">→</span></button>
        <span class="small-muted">${g.custom ? 'Your guide' : 'Etiqora guide'}</span>
      </div>
    </article>`;
}

function renderHome() {
  document.getElementById('statGuides').textContent = guides.length;
  document.getElementById('statDone').textContent = checklistSeed.filter((_, i) => Boolean(checks[i])).length;
  document.getElementById('statFav').textContent = guides.filter(g => favorites.includes(g.id)).length;
  document.getElementById('featuredGrid').innerHTML = guides.slice(0, 3).map(card).join('');
}

function renderGuides() {
  const region = document.getElementById('regionFilter');
  const old = region.value;
  const regions = [...new Set(guides.map(g => g.region))].sort();
  region.innerHTML = '<option value="">All regions</option>' +
    regions.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join('');
  region.value = regions.includes(old) ? old : '';

  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  const r = region.value;
  const c = document.getElementById('categoryFilter').value;

  const hasFilter = Boolean(q || r || c);
  const clearBtn = document.getElementById('clearFiltersBtn');
  if (clearBtn) clearBtn.style.display = hasFilter ? 'inline-flex' : 'none';

  const result = guides.filter(g =>
    (!r || g.region === r) &&
    (!c || g.category === c) &&
    (!q || [g.title, g.region, g.category, g.label, g.description, g.context, g.tip].join(' ').toLowerCase().includes(q))
  );

  document.getElementById('guideGrid').innerHTML = result.length
    ? result.map(card).join('')
    : '<div class="empty">No guides match that search. Try another keyword or add your own field note.</div>';
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('regionFilter').value = '';
  document.getElementById('categoryFilter').value = '';
  renderGuides();
}

function renderFavorites() {
  const gs = guides.filter(g => favorites.includes(g.id));
  document.getElementById('favoritesGrid').innerHTML = gs.length
    ? gs.map(card).join('')
    : '<div class="empty">No favorites yet. Tap the heart icon on any guide to save it here.</div>';
}

function toggleFavorite(id) {
  const exists = favorites.includes(id);
  favorites = exists ? favorites.filter(x => x !== id) : [...favorites, id];
  save();
  renderHome();
  renderGuides();
  renderFavorites();
  toast(exists ? 'Removed from favorites' : 'Added to favorites');
}

function showDetail(id) {
  const g = guides.find(x => x.id === id);
  if (!g) return;
  const fav = favorites.includes(g.id);
  const safeId = esc(g.id);

  document.getElementById('detailContent').innerHTML = `
    <h2 id="detailTitle" style="font-size:26px;letter-spacing:-.8px;margin:8px 0">${esc(g.title)}</h2>
    <div class="region">${ICONS.pin}<span>${esc(g.region)} · ${esc(g.category)}</span></div>
    <h3>What to know</h3>
    <p>${esc(g.description)}</p>
    <h3>Context matters</h3>
    <p>${esc(g.context || 'Customs vary by community and situation. Ask local people and observe the setting.')}</p>
    <div class="detail-tip">
      <b>Respectful tip</b><br>${esc(g.tip || 'When unsure, observe and politely ask your host.')}
    </div>
    <div class="small-muted">${esc(g.source || 'User-created field note')} · Treat this as a starting point and verify locally.</div>
    <div class="modal-actions">
      <button class="btn" type="button" onclick="toggleFavorite('${safeId}');showDetail('${safeId}')">
        ${fav ? ICONS.heartFilled + ' Saved' : ICONS.heartOutline + ' Save favorite'}
      </button>
      ${g.custom ? `
        <button class="btn secondary" type="button" onclick="openEditor('${safeId}')">Edit guide</button>
        <button class="btn danger" type="button" onclick="deleteGuide('${safeId}')">Delete</button>
      ` : ''}
    </div>`;
  document.getElementById('detailModal').classList.add('show');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('show');
}

function closeAllModals() {
  let closed = false;
  document.querySelectorAll('.modal-backdrop.show').forEach(m => {
    m.classList.remove('show');
    closed = true;
  });
  return closed;
}

function openEditor(id) {
  editingId = id || null;
  const form = document.getElementById('guideForm');
  form.reset();
  const g = guides.find(x => x.id === id);
  document.getElementById('editorTitle').textContent = g ? 'Edit cultural guide' : 'Add a cultural guide';
  if (g) {
    Object.keys(g).forEach(k => {
      if (form.elements[k]) form.elements[k].value = g[k] || '';
    });
  }
  closeModal('detailModal');
  document.getElementById('editorModal').classList.add('show');
}

function openSettings() {
  document.getElementById('settingsModal').classList.add('show');
}

document.getElementById('guideForm').addEventListener('submit', e => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(e.target).entries());
  const data = {
    title: raw.title.trim(),
    region: raw.region.trim(),
    category: raw.category,
    label: raw.label.trim(),
    description: raw.description.trim(),
    context: raw.context.trim(),
    tip: raw.tip.trim()
  };

  if (!data.title || !data.region || !data.description) {
    toast('Please fill in title, region, and description.');
    return;
  }

  const id = editingId || 'custom-' + Date.now();
  const item = { ...data, id, custom: true, source: 'Your field note' };

  if (editingId) {
    guides = guides.map(g => (g.id === editingId ? item : g));
  } else {
    guides.unshift(item);
  }

  save();
  closeModal('editorModal');
  renderAll();
  toast(editingId ? 'Guide updated' : 'Guide added');
  editingId = null;
});

function deleteGuide(id) {
  if (!confirm('Delete this custom guide?')) return;
  guides = guides.filter(g => g.id !== id);
  favorites = favorites.filter(x => x !== id);
  save();
  closeModal('detailModal');
  renderAll();
  toast('Guide deleted');
}

function renderChecklist() {
  document.getElementById('checklistItems').innerHTML = checklistSeed.map((s, i) => {
    const done = Boolean(checks[i]);
    return `
      <label class="checkrow ${done ? 'checked' : ''}">
        <input type="checkbox" ${done ? 'checked' : ''} onchange="setCheck(${i}, this.checked)">
        <span>${esc(s)}</span>
      </label>`;
  }).join('');

  const doneCount = checklistSeed.filter((_, i) => Boolean(checks[i])).length;
  const pct = Math.round((doneCount / checklistSeed.length) * 100);
  document.getElementById('progressLabel').textContent = `${doneCount} of ${checklistSeed.length} completed`;
  document.getElementById('progressBar').style.width = `${pct}%`;
  const track = document.getElementById('progressTrack');
  if (track) track.setAttribute('aria-valuenow', String(pct));
}

function setCheck(i, v) {
  checks[i] = Boolean(v);
  save();
  renderChecklist();
  renderHome();
}

function resetChecklist() {
  if (!confirm('Clear your checklist progress?')) return;
  checks = {};
  save();
  renderChecklist();
  renderHome();
  toast('Checklist reset');
}

function newActivity() {
  activityIndex = (activityIndex + 1) % activities.length;
  safeSet('etiqora_activity', String(activityIndex));
  renderActivity();
}

function renderActivity() {
  const a = activities[activityIndex % activities.length];
  document.getElementById('activityPrompt').textContent = a.q;
  document.getElementById('activityAnswer').textContent = a.a;
  document.getElementById('activityAnswer').classList.remove('show');
}

function revealAnswer() {
  document.getElementById('activityAnswer').classList.add('show');
}

// Export / Import backup (move data cleanly between Windows & Android)
function exportBackup() {
  const payload = {
    app: 'Etiqora',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    guides,
    favorites,
    checks,
    activityIndex
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `etiqora-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Backup exported');
}

function triggerImport() {
  const input = document.getElementById('importFileInput');
  input.value = '';
  input.click();
}

document.getElementById('importFileInput').addEventListener('change', async e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!Array.isArray(data.guides)) {
      throw new Error('Invalid backup format');
    }
    const validGuides = data.guides.filter(g => g && typeof g.id === 'string' && typeof g.title === 'string' && typeof g.region === 'string');
    if (!validGuides.length) throw new Error('No valid guides found');

    guides = validGuides;
    favorites = Array.isArray(data.favorites) ? data.favorites.filter(x => typeof x === 'string') : [];
    checks = data.checks && typeof data.checks === 'object' ? data.checks : {};
    if (Number.isFinite(Number(data.activityIndex))) {
      activityIndex = Math.max(0, Number(data.activityIndex)) % activities.length;
      safeSet('etiqora_activity', String(activityIndex));
    }
    save();
    renderAll();
    closeModal('settingsModal');
    toast('Backup imported successfully');
  } catch {
    toast('Could not import file. Choose a valid Etiqora JSON backup.');
  }
});

function resetAllData() {
  if (!confirm('Reset all Etiqora guides, favorites, and checklist progress to defaults?')) return;
  guides = cloneValue(seedGuides);
  favorites = [];
  checks = {};
  activityIndex = 0;
  save();
  safeSet('etiqora_activity', '0');
  renderAll();
  closeModal('settingsModal');
  toast('Defaults restored');
}

function renderAll() {
  renderHome();
  renderGuides();
  renderChecklist();
  renderFavorites();
  renderActivity();
}

// Filters & Modal Controls
document.getElementById('searchInput').addEventListener('input', renderGuides);
document.getElementById('regionFilter').addEventListener('change', renderGuides);
document.getElementById('categoryFilter').addEventListener('change', renderGuides);

document.querySelectorAll('.modal-backdrop').forEach(m => {
  m.addEventListener('click', e => {
    if (e.target === m) closeModal(m.id);
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeAllModals();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    navigate('explore');
    document.getElementById('searchInput').focus();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
    e.preventDefault();
    openEditor();
  }
});

// PWA Install Prompt
function updateInstallButtons(show) {
  const sideBtn = document.getElementById('installBtnSidebar');
  const heroBtn = document.getElementById('installBtnHero');
  const settingsRow = document.getElementById('settingsInstallRow');
  if (sideBtn) sideBtn.classList.toggle('show', show);
  if (heroBtn) heroBtn.style.display = show ? 'inline-flex' : 'none';
  if (settingsRow) settingsRow.style.display = show ? 'flex' : 'none';
}

async function promptInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if (choice && choice.outcome === 'accepted') {
    toast('Etiqora installed');
  }
  deferredInstallPrompt = null;
  updateInstallButtons(false);
}

['installBtnSidebar', 'installBtnHero', 'installBtnSettings'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', promptInstall);
});

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  updateInstallButtons(true);
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  updateInstallButtons(false);
  toast('Etiqora is ready offline');
});

// Register Service Worker on HTTP/HTTPS origins (skip on file:// in Electron)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Native Android integration via Capacitor (back button & status bar)
function initCapacitorNative() {
  const cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== 'function' || !cap.isNativePlatform()) return;

  const StatusBar = cap.Plugins && cap.Plugins.StatusBar;
  if (StatusBar) {
    StatusBar.setBackgroundColor({ color: '#173f35' }).catch(() => {});
    StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
  }

  const App = cap.Plugins && cap.Plugins.App;
  if (App && typeof App.addListener === 'function') {
    App.addListener('backButton', () => {
      if (closeAllModals()) return;
      if (currentView !== 'home') {
        navigate('home');
      } else {
        App.exitApp();
      }
    });
  }
}

// Support deep links from Electron menu or PWA shortcuts
window.addEventListener('hashchange', () => {
  const view = location.hash.replace('#', '');
  if (VALID_VIEWS.includes(view) && view !== currentView) {
    navigate(view, { updateHash: false });
  }
});

// Initialize
const initialHash = location.hash.replace('#', '');
renderAll();
if (VALID_VIEWS.includes(initialHash)) {
  navigate(initialHash, { updateHash: false });
}
initCapacitorNative();
