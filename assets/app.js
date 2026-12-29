window.BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
window.DIVISIONS_8 = ['ঢাকা', 'চট্টগ্রাম', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'সিলেট', 'রংপুর', 'ময়মনসিংহ'];

window.STORAGE_KEYS = {
  CUSTOM_DONORS: 'bloodbd_custom_donors_v1',
  OVERRIDES: 'bloodbd_donor_overrides_v1',
  DELETED_IDS: 'bloodbd_deleted_ids_v1',
  REQUESTS: 'bloodbd_requests_v1',
  ADMIN_PASS: 'bloodbd_admin_pass_v1',
  CUSTOM_ADMINS: 'bloodbd_custom_admins_v1',
  ADMIN_OVERRIDES: 'bloodbd_admin_overrides_v1',
  DELETED_ADMIN_IDS: 'bloodbd_deleted_admin_ids_v1',
  CUSTOM_ARTICLES: 'bloodbd_custom_articles_v1',
  DELETED_ARTICLE_IDS: 'bloodbd_deleted_article_ids_v1',
  SHEET_CACHE: 'bloodbd_sheet_cache_v1'
};

window.DEFAULT_ADMIN_PASS = 'BloodBD#2026';

window.DEFAULT_AVATAR_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='64' fill='%23fee2e2'/%3E%3Ccircle cx='64' cy='48' r='22' fill='%23c81e1e'/%3E%3Cpath d='M24 114c4-24 20-36 40-36s36 12 40 36' fill='%23c81e1e'/%3E%3C/svg%3E";

// =========================================================
// ADSTERRA & MONETAG RESPONSIVE AD ENGINE (ZERO CLIPPING)
// =========================================================
window.ADSTERRA_UNITS = {
  b728x90:  { key: '4409a9ea4232d768e48296b7a2497d55', w: 728, h: 90 },
  b468x60:  { key: '98e7055fb3da966688c5fff18e1b2374', w: 468, h: 60 },
  b320x50:  { key: 'cca9854f08bc87e38a104f5ac755c088', w: 320, h: 50 },
  b300x250: { key: '365edf9e54f8e0c28e1d8c8b79176d49', w: 300, h: 250 },
  b160x600: { key: 'ea1fdaf8b21eb7d1cd8b272c200a6d3f', w: 160, h: 600 },
  b160x300: { key: 'f6a6162d005bf9c76914a81541301cd4', w: 160, h: 300 }
};

function pickUnitForSlot(slotType) {
  const vw = window.innerWidth || document.documentElement.clientWidth || 360;
  if (slotType === 'leaderboard') {
    if (vw >= 768) return window.ADSTERRA_UNITS.b728x90;
    if (vw >= 500) return window.ADSTERRA_UNITS.b468x60;
    return window.ADSTERRA_UNITS.b320x50;
  }
  if (slotType === 'midbanner') {
    if (vw >= 500) return window.ADSTERRA_UNITS.b468x60;
    return window.ADSTERRA_UNITS.b320x50;
  }
  if (slotType === 'rect') {
    return window.ADSTERRA_UNITS.b300x250;
  }
  if (slotType === 'sky600') {
    return vw >= 1024 ? window.ADSTERRA_UNITS.b160x600 : null;
  }
  if (slotType === 'sky300') {
    return vw >= 1024 ? window.ADSTERRA_UNITS.b160x300 : null;
  }
  if (slotType === 'rail600') {
    return vw >= 1480 ? window.ADSTERRA_UNITS.b160x600 : null;
  }
  if (slotType === 'rail300') {
    return vw >= 1480 ? window.ADSTERRA_UNITS.b160x300 : null;
  }
  return window.ADSTERRA_UNITS.b300x250;
}

function buildAdIframe(unit) {
  const ifr = document.createElement('iframe');
  ifr.width = String(unit.w);
  ifr.height = String(unit.h);
  ifr.scrolling = 'no';
  ifr.setAttribute('frameborder', '0');
  ifr.setAttribute('loading', 'lazy');
  ifr.style.width = unit.w + 'px';
  ifr.style.height = unit.h + 'px';
  ifr.style.maxWidth = '100%';
  ifr.style.border = '0';
  ifr.style.overflow = 'hidden';
  ifr.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;align-items:center;width:${unit.w}px;height:${unit.h}px;}</style></head><body><script>atOptions={'key':'${unit.key}','format':'iframe','height':${unit.h},'width':${unit.w},'params':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/${unit.key}"><\/script></body></html>`;
  return ifr;
}

window._NATIVE_MOUNTED = false;
function mountNativeAd(el) {
  if (!el) return;
  if (!window._NATIVE_MOUNTED) {
    window._NATIVE_MOUNTED = true;
    el.className = 'ad-native-wrap';
    const cDiv = document.createElement('div');
    cDiv.id = 'container-77631aaa708e55de31f1d43614c4fcd6';
    const sTag = document.createElement('script');
    sTag.async = true;
    sTag.setAttribute('fetchpriority', 'high');
    sTag.setAttribute('data-cfasync', 'false');
    sTag.src = 'https://bauval.org/21/77631aaa708e55de31f1d43614c4fcd6';
    el.appendChild(sTag);
    el.appendChild(cDiv);
  } else {
    const unit = pickUnitForSlot('rect');
    if (unit) el.appendChild(buildAdIframe(unit));
  }
}

function renderAllAds(rootEl = document) {
  if (window.NO_ADS_PAGE) return;
  const slots = rootEl.querySelectorAll('[data-ad-slot]');
  slots.forEach(el => {
    if (el.dataset.adLoaded === '1') return;
    el.dataset.adLoaded = '1';
    const slotType = el.dataset.adSlot;
    if (slotType === 'native') {
      mountNativeAd(el);
      return;
    }
    const unit = pickUnitForSlot(slotType);
    if (!unit) {
      el.style.display = 'none';
      return;
    }
    el.appendChild(buildAdIframe(unit));
  });
}

function initMonetagScripts() {
  if (window.NO_ADS_PAGE) return;
  if (window._MONETAG_LOADED) return;
  window._MONETAG_LOADED = true;

  // Monetag Vignette Banner only (Push & In-Page Push disabled)
  (function(s){
    s.dataset.zone = '12496680';
    s.src = 'https://n6wxm.com/vignette.min.js';
  })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));
}

// =========================================================
// HELPERS & SAFETY
// =========================================================
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function safeUrl(url, allowDataImg = false) {
  if (!url) return '';
  const u = String(url).trim();
  if (/^https?:\/\//i.test(u)) return u;
  if (allowDataImg && /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);/i.test(u)) return u;
  if (!/^[a-z]+:/i.test(u) && !u.startsWith('//')) return u;
  return '';
}

function tryNextImg(img) {
  const list = (img.dataset.fallbacks || '').split(',').map(s => s.trim()).filter(Boolean);
  const idx = parseInt(img.dataset.fbIdx || '0', 10);
  if (idx < list.length) {
    img.dataset.fbIdx = String(idx + 1);
    img.src = list[idx];
  } else {
    img.onerror = null;
    img.style.display = 'none';
  }
}

function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { t.style.display = 'none'; }, 3200);
}

function toggleMobileMenu() {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('open');
}

// =========================================================
// GOOGLE SHEET AUTO-SAVE & SYNC ENGINE
// =========================================================
function getSheetApiUrl() {
  const u = (window.SHEET_API_URL || '').trim();
  if (!u || !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(u)) return '';
  return u;
}

function isSheetEnabled() {
  return Boolean(getSheetApiUrl());
}

window._SHEET_STATE = {
  status: isSheetEnabled() ? 'loading' : 'disabled', // disabled | loading | ok | error
  lastError: '',
  lastSyncedAt: '',
  hasData: false,
  data: null,
  signature: ''
};

// Load cached Sheet snapshot immediately so pages render with 0ms delay
(function loadInitialSheetCache() {
  if (!isSheetEnabled()) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SHEET_CACHE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.data && typeof parsed.data === 'object') {
        window._SHEET_STATE.data = parsed.data;
        window._SHEET_STATE.hasData = true;
        window._SHEET_STATE.lastSyncedAt = parsed.syncedAt || '';
        window._SHEET_STATE.signature = JSON.stringify(parsed.data);
      }
    }
  } catch (e) {}
})();

function saveSheetCache(data) {
  const clean = {
    donors: Array.isArray(data.donors) ? data.donors : [],
    requests: Array.isArray(data.requests) ? data.requests : [],
    admins: Array.isArray(data.admins) ? data.admins : [],
    articles: Array.isArray(data.articles) ? data.articles : [],
    changes: Array.isArray(data.changes) ? data.changes : []
  };
  const sig = JSON.stringify(clean);
  const changed = sig !== window._SHEET_STATE.signature;
  window._SHEET_STATE.data = clean;
  window._SHEET_STATE.hasData = true;
  window._SHEET_STATE.signature = sig;
  window._SHEET_STATE.status = 'ok';
  window._SHEET_STATE.lastError = '';
  window._SHEET_STATE.lastSyncedAt = new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
  window._CACHED_DONORS = null;
  try {
    localStorage.setItem(STORAGE_KEYS.SHEET_CACHE, JSON.stringify({
      data: clean,
      syncedAt: window._SHEET_STATE.lastSyncedAt
    }));
  } catch (e) {}
  return changed;
}

function getSheetDerivedMaps() {
  const d = window._SHEET_STATE.data || { donors: [], requests: [], admins: [], articles: [], changes: [] };
  const donorOverrides = {};
  const donorDeleted = new Set();
  const adminOverrides = {};
  const adminDeleted = new Set();
  const articleDeleted = new Set();
  const requestDeleted = new Set();

  (d.changes || []).forEach(c => {
    const t = String(c.type || '');
    const id = String(c.targetId || '');
    if (!id) return;
    let val = null;
    try { val = c.valueJson ? JSON.parse(c.valueJson) : null; } catch (e) {}
    if (t === 'donor_override' && val && typeof val === 'object') donorOverrides[id] = { ...(donorOverrides[id] || {}), ...val };
    else if (t === 'donor_delete') donorDeleted.add(id);
    else if (t === 'admin_override' && val && typeof val === 'object') adminOverrides[id] = val;
    else if (t === 'admin_delete') adminDeleted.add(id);
    else if (t === 'article_delete') articleDeleted.add(id);
    else if (t === 'request_delete') requestDeleted.add(id);
  });

  return { data: d, donorOverrides, donorDeleted, adminOverrides, adminDeleted, articleDeleted, requestDeleted };
}

function safeJsonParse(str, fallback) {
  try {
    const v = JSON.parse(str);
    return v === null || v === undefined ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

window._SHEET_LISTENERS = [];
function onSheetSynced(fn) {
  if (typeof fn === 'function') window._SHEET_LISTENERS.push(fn);
}

function notifySheetListeners(changed) {
  updateDynamicCounts();
  window._SHEET_LISTENERS.forEach(fn => {
    try { fn(changed, window._SHEET_STATE); } catch (e) {}
  });
}

async function syncFromSheet(forceNotify = false) {
  const url = getSheetApiUrl();
  if (!url) {
    window._SHEET_STATE.status = 'disabled';
    return false;
  }
  try {
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}action=getAll&t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'follow'
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (!json || json.ok !== true || !json.data) {
      throw new Error((json && json.error) || 'Invalid Sheet response');
    }
    const changed = saveSheetCache(json.data);
    notifySheetListeners(changed);
    return true;
  } catch (err) {
    window._SHEET_STATE.status = 'error';
    window._SHEET_STATE.lastError = String((err && err.message) || err || 'Network error');
    notifySheetListeners(false);
    return false;
  }
}

async function sheetPost(payload) {
  const url = getSheetApiUrl();
  if (!url) return { ok: false, error: 'SHEET_DISABLED' };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const json = await res.json();
  return json || { ok: false, error: 'Empty response' };
}

function readLocalLegacyData() {
  return {
    customDonors: safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_DONORS), []),
    donorOverrides: safeJsonParse(localStorage.getItem(STORAGE_KEYS.OVERRIDES), {}),
    donorDeleted: safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_IDS), []),
    customAdmins: safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ADMINS), []),
    adminOverrides: safeJsonParse(localStorage.getItem(STORAGE_KEYS.ADMIN_OVERRIDES), {}),
    adminDeleted: safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_ADMIN_IDS), []),
    customArticles: safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ARTICLES), []),
    articleDeleted: safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_ARTICLE_IDS), []),
    requests: safeJsonParse(localStorage.getItem(STORAGE_KEYS.REQUESTS), [])
  };
}

// =========================================================
// DATA ACCESSORS (SHEET-FIRST + LOCAL FALLBACK)
// =========================================================
function getAllDonors() {
  if (window._CACHED_DONORS) return window._CACHED_DONORS;
  const raw = window.EMBEDDED_DONORS || [];
  const d64 = window.DISTRICTS_64 || {};
  const useSheet = isSheetEnabled() && window._SHEET_STATE.hasData;

  let custom = [];
  let overrides = {};
  let deleted = new Set();

  if (useSheet) {
    const m = getSheetDerivedMaps();
    custom = (m.data.donors || []).map(d => ({
      id: String(d.id),
      name: String(d.name || ''),
      group: String(d.group || ''),
      phone: String(d.phone || ''),
      district: String(d.district || ''),
      districtBn: d64[d.district] || d.districtBn || String(d.district || ''),
      area: String(d.area || ''),
      address: String(d.address || ''),
      lastDonate: String(d.lastDonate || ''),
      available: d.available === true || d.available === 1 || String(d.available) === '1' || String(d.available).toLowerCase() === 'true',
      fromSheet: true
    }));
    overrides = m.donorOverrides;
    deleted = m.donorDeleted;
  } else {
    overrides = safeJsonParse(localStorage.getItem(STORAGE_KEYS.OVERRIDES), {});
    deleted = new Set(safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_IDS), []).map(String));
    custom = safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_DONORS), []);
  }

  const base = [];
  for (let i = 0; i < raw.length; i++) {
    const r = raw[i];
    if (deleted.has(String(r[0]))) continue;
    const ov = overrides[String(r[0])] || {};
    base.push({
      id: r[0],
      name: ov.name || r[1],
      group: ov.group || r[2],
      phone: ov.phone || r[3],
      district: ov.district || r[4],
      districtBn: d64[ov.district || r[4]] || r[5],
      area: ov.area || r[6],
      address: ov.address !== undefined ? ov.address : r[7],
      available: ov.available !== undefined ? Boolean(ov.available) : (r[8] === 1),
      lastDonate: ov.lastDonate || '',
      fromSheet: false
    });
  }

  // Deduplicate by phone favoring newest custom donor
  const seenSheetIds = new Set();
  const cleanCustom = [];
  for (const c of custom) {
    const cid = String(c.id);
    if (deleted.has(cid) || seenSheetIds.has(cid)) continue;
    seenSheetIds.add(cid);
    cleanCustom.push(c);
  }
  cleanCustom.reverse();

  window._CACHED_DONORS = [...cleanCustom, ...base];
  return window._CACHED_DONORS;
}

function getAllArticles() {
  const base = window.BLOG_ARTICLES || [];
  const useSheet = isSheetEnabled() && window._SHEET_STATE.hasData;
  let custom = [];
  let deleted = new Set();

  if (useSheet) {
    const m = getSheetDerivedMaps();
    custom = (m.data.articles || []).map(a => ({
      id: String(a.id),
      cat: String(a.cat || ''),
      time: String(a.time || ''),
      title: String(a.title || ''),
      summary: String(a.summary || ''),
      sections: Array.isArray(a.sections) ? a.sections : safeJsonParse(a.sectionsJson, []),
      fromSheet: true
    })).reverse();
    deleted = m.articleDeleted;
  } else {
    deleted = new Set(safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_ARTICLE_IDS), []).map(String));
    custom = safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ARTICLES), []);
  }

  const list = [];
  custom.forEach(a => {
    if (!deleted.has(String(a.id))) {
      list.push({ ...a, isCustom: true });
    }
  });
  base.forEach(a => {
    if (!deleted.has(String(a.id))) {
      list.push({ ...a, isCustom: false });
    }
  });
  return list;
}

function getAllAdmins() {
  const base = window.DEFAULT_ADMINS || [];
  const useSheet = isSheetEnabled() && window._SHEET_STATE.hasData;
  let custom = [];
  let overrides = {};
  let deleted = new Set();

  if (useSheet) {
    const m = getSheetDerivedMaps();
    custom = (m.data.admins || []).map(a => ({ ...a, id: String(a.id), fromSheet: true }));
    overrides = m.adminOverrides;
    deleted = m.adminDeleted;
  } else {
    overrides = safeJsonParse(localStorage.getItem(STORAGE_KEYS.ADMIN_OVERRIDES), {});
    deleted = new Set(safeJsonParse(localStorage.getItem(STORAGE_KEYS.DELETED_ADMIN_IDS), []).map(String));
    custom = safeJsonParse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ADMINS), []);
  }

  const merged = [];
  custom.forEach(a => {
    if (deleted.has(String(a.id))) return;
    const ov = overrides[String(a.id)] || {};
    merged.push({ ...a, ...ov, isCustom: true });
  });
  base.forEach(a => {
    if (deleted.has(String(a.id))) return;
    const ov = overrides[String(a.id)] || {};
    merged.push({ ...a, ...ov, isCustom: false });
  });
  return merged;
}

function updateDynamicCounts() {
  if (window.EMBEDDED_DONORS) {
    const donors = getAllDonors();
    const avail = donors.filter(d => d.available).length;
    const totalBn = donors.length.toLocaleString('bn-BD');
    const availBn = avail.toLocaleString('bn-BD');
    document.querySelectorAll('.js-donor-count').forEach(el => { el.textContent = totalBn; });
    document.querySelectorAll('.js-avail-donor-count').forEach(el => { el.textContent = availBn; });
    const h = document.getElementById('heroTotalDonors'); if (h) h.textContent = totalBn;
    const s = document.getElementById('statTotal'); if (s) s.textContent = totalBn;
    const a = document.getElementById('statAvail'); if (a) a.textContent = availBn;
  }
  if (window.BLOG_ARTICLES) {
    const artBn = getAllArticles().length.toLocaleString('bn-BD');
    document.querySelectorAll('.js-article-count').forEach(el => { el.textContent = artBn; });
  }
}

// =========================================================
// SHARED HEADER, FOOTER (ADMIN IN MENU, REMOVED FROM FOOTER)
// =========================================================
function renderChrome(activePage) {
  const isAdminPage = activePage === 'admin' || window.location.pathname.toLowerCase().endsWith('admin.html');
  if (isAdminPage) {
    window.NO_ADS_PAGE = true;
  }

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <header>
        <div class="container nav-wrap">
          <a href="index.html" class="brand">
            <img src="assets/l3.jpg" alt="Blood BD" class="brand-logo" data-fallbacks="assets/l3.jpeg,assets/l3.JPG,assets/l3.JPEG" onerror="tryNextImg(this)" />
            <span>Blood BD</span>
          </a>
          <button class="mobile-toggle" onclick="toggleMobileMenu()">☰ মেনু</button>
          <nav class="nav-links" id="mainNav">
            <a href="index.html" class="nav-btn ${activePage === 'home' ? 'active' : ''}">হোম</a>
            <a href="search.html" class="nav-btn ${activePage === 'search' ? 'active' : ''}">ডোনার খুঁজুন</a>
            <a href="emergency.html" class="nav-btn ${activePage === 'emergency' ? 'active' : ''}">জরুরি অনুরোধ</a>
            <a href="hospitals.html" class="nav-btn ${activePage === 'hospitals' ? 'active' : ''}">হাসপাতাল ও ব্লাড ব্যাংক</a>
            <a href="blog.html" class="nav-btn ${activePage === 'blog' ? 'active' : ''}">ব্লগ</a>
            <a href="admin.html" class="nav-btn ${activePage === 'admin' ? 'active' : ''}">অ্যাডমিন</a>
            <a href="register.html" class="nav-cta">+ ডোনার হোন</a>
          </nav>
        </div>
      </header>
      ${isAdminPage ? '' : `
        <div class="side-rail side-rail-left"><div class="ad-box" data-ad-slot="rail600"></div></div>
        <div class="side-rail side-rail-right"><div class="ad-box" data-ad-slot="rail300"></div></div>
        <div class="container"><div class="ad-box" data-ad-slot="leaderboard"></div></div>
      `}
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      ${isAdminPage ? '' : `<div class="container"><div class="ad-box" data-ad-slot="leaderboard"></div></div>`}
      <footer>
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                <img src="assets/l2.png" alt="Blood BD" class="footer-logo" data-fallbacks="assets/l2.PNG,assets/l2.jpg,assets/l2.jpeg" onerror="tryNextImg(this)" />
                <span>Blood BD</span>
              </div>
              <p style="font-size:14px;color:#94a3b8;">বাংলাদেশের ৬৪ জেলার স্বেচ্ছাসেবী রক্তদাতা, সকল সরকারি-বেসরকারি হাসপাতাল, ব্লাড ব্যাংক এবং ২৪/৭ জরুরি অ্যাম্বুলেন্স সেবার পূর্ণাঙ্গ ও দ্রুতগতির প্ল্যাটফর্ম।</p>
            </div>
            <div>
              <h4>জরুরি ডিরেক্টরি</h4>
              <ul class="footer-links">
                <li><a href="search.html">রক্তদাতা অনুসন্ধান (<span class="js-donor-count">...</span> জন)</a></li>
                <li><a href="hospitals.html">৬৪ জেলার হাসপাতাল, ব্লাড ব্যাংক ও অ্যাম্বুলেন্স</a></li>
                <li><a href="emergency.html">জরুরি রক্তের অনুরোধ পোস্ট করুন</a></li>
                <li><a href="register.html">নতুন রক্তদাতা রেজিস্ট্রেশন</a></li>
              </ul>
            </div>
            <div>
              <h4>সচেতনতা ও ব্লগ</h4>
              <ul class="footer-links">
                <li><a href="blog.html">রক্তদান বিষয়ক স্বাস্থ্য ব্লগ</a></li>
                <li><a href="article.html?id=1">নিয়মিত রক্তদানের উপকারিতা</a></li>
                <li><a href="article.html?id=2">কোন গ্রুপ কাকে রক্ত দিতে পারবে?</a></li>
              </ul>
            </div>
          </div>
          <div style="border-top:1px solid #1e293b;padding-top:14px;text-align:center;font-size:13px;color:#64748b;">
            © ২০২৬ Blood BD • মানবতার সেবায় স্বেচ্ছায় রক্তদান ও জরুরি স্বাস্থ্য তথ্য
          </div>
        </div>
      </footer>
    `;
  }

  updateDynamicCounts();
  renderAllAds(document);
  initMonetagScripts();
  if (isSheetEnabled() && !window._SHEET_SYNC_STARTED) {
    window._SHEET_SYNC_STARTED = true;
    syncFromSheet(isAdminPage);
  }
}

window.INITIAL_DEMO_REQUESTS = [
  {
    id: '101',
    patient: 'সাজ্জাদ হোসেন (থ্যালাসেমিয়া)',
    group: 'O-',
    bags: 2,
    hospital: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (ওয়ার্ড ২১২)',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    phone: '01711223344',
    when: 'আজ বিকাল ৫টার মধ্যে',
    createdAt: 'নমুনা অনুরোধ'
  },
  {
    id: '102',
    patient: 'রাবেয়া খাতুন (সিজারিয়ান অপারেশন)',
    group: 'B+',
    bags: 1,
    hospital: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    phone: '01819445566',
    when: 'আগামীকাল সকাল ৯টা',
    createdAt: 'নমুনা অনুরোধ'
  },
  {
    id: '103',
    patient: 'তানভীর আহমেদ (ডেঙ্গু প্লাটিলেট)',
    group: 'A+',
    bags: 1,
    hospital: 'ইবনে সিনা হাসপাতাল, ধানমন্ডি',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    phone: '01912778899',
    when: 'জরুরি ভিত্তিতে',
    createdAt: 'নমুনা অনুরোধ'
  }
];

function getRequests() {
  if (isSheetEnabled() && window._SHEET_STATE.hasData) {
    const m = getSheetDerivedMaps();
    const sheetReqs = (m.data.requests || []).map(r => ({
      ...r,
      id: String(r.id),
      bags: Number(r.bags) || 1
    })).reverse();
    return sheetReqs;
  }
  if (!localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(window.INITIAL_DEMO_REQUESTS));
  }
  return safeJsonParse(localStorage.getItem(STORAGE_KEYS.REQUESTS), []);
}

function saveRequests(reqs) {
  localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(reqs));
}

function districtOptionsHtml(selected = '') {
  const d64 = window.DISTRICTS_64 || {};
  const keys = Object.keys(d64).sort();
  let html = `<option value="">সকল জেলা (৬৪ জেলা)</option>`;
  for (const k of keys) {
    html += `<option value="${k}" ${selected === k ? 'selected' : ''}>${d64[k]} (${k})</option>`;
  }
  return html;
}

function groupOptionsHtml(selected = '', includeAll = true) {
  let html = includeAll ? `<option value="">সকল গ্রুপ</option>` : `<option value="">রক্তের গ্রুপ নির্বাচন করুন</option>`;
  for (const g of window.BLOOD_GROUPS) {
    html += `<option value="${g}" ${selected === g ? 'selected' : ''}>${g}</option>`;
  }
  return html;
}

function renderDonorCard(d) {
  const waMsg = encodeURIComponent(`আসসালামু আলাইকুম ${d.name}, Blood BD ওয়েবসাইট থেকে আপনার নম্বর পেলাম। আমাদের জরুরিভাবে ${d.group} রক্তের প্রয়োজন (${d.districtBn})। আপনি কি রক্তদানে সাহায্য করতে পারবেন?`);
  const waPhone = '88' + d.phone;
  return `
    <div class="donor-card">
      <div class="donor-top">
        <div class="blood-badge">${escapeHtml(d.group)}</div>
        <div style="flex:1;min-width:0;">
          <a href="donor.html?id=${encodeURIComponent(d.id)}" class="donor-name">${escapeHtml(d.name)}</a>
          <div class="donor-meta">📍 ${escapeHtml(d.districtBn)} (${escapeHtml(d.district)}) • ${escapeHtml(d.area || d.district)}</div>
          <div class="donor-meta">📞 <strong>${escapeHtml(d.phone)}</strong></div>
          <span class="status-tag ${d.available ? 'status-avail' : 'status-busy'}">
            ${d.available ? '✔ রক্তদানে প্রস্তুত' : '⏳ সাময়িক বিরতিতে'}
          </span>
        </div>
      </div>
      <div class="donor-actions">
        <a href="tel:${escapeHtml(d.phone)}" class="btn btn-primary btn-sm">📞 কল করুন</a>
        <a href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">💬 WhatsApp</a>
        <a href="donor.html?id=${encodeURIComponent(d.id)}" class="btn btn-outline btn-sm">বিস্তারিত</a>
      </div>
    </div>
  `;
}

function renderHospitalCard(h) {
  const catColor = h.category === 'ব্লাড ব্যাংক' ? 'background:#fee2e2;color:#b91c1c;'
    : h.category === 'অ্যাম্বুলেন্স সার্ভিস' ? 'background:#dbeafe;color:#1d4ed8;'
    : h.category === 'সরকারি মেডিকেল কলেজ' ? 'background:#dcfce7;color:#15803d;'
    : 'background:#f1f5f9;color:#334155;';
  const shownServices = h.services.slice(0, 4);
  const extraCount = h.services.length - shownServices.length;
  const callNum = h.emergencyPhone || h.phone;

  return `
    <div class="donor-card">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="blog-cat" style="margin-bottom:0;${catColor}">${escapeHtml(h.category)}</span>
          <span style="font-size:12px;font-weight:700;color:#475569;">📍 ${escapeHtml(h.districtBn)} (${escapeHtml(h.division)})</span>
        </div>
        <a href="hospital.html?id=${h.id}" class="donor-name" style="display:block;margin-bottom:4px;">${escapeHtml(h.name)}</a>
        <p class="donor-meta">🏥 ${escapeHtml(h.area)}</p>
        <p class="donor-meta">📞 ফোন: <strong>${escapeHtml(h.phone)}</strong> ${h.emergencyPhone && h.emergencyPhone !== h.phone ? `• জরুরি: <strong>${escapeHtml(h.emergencyPhone)}</strong>` : ''}</p>
        <div class="facility-row">
          ${h.hasBloodBank ? `<span class="fac-badge fac-bb">🩸 ব্লাড ব্যাংক সুবিধা</span>` : ''}
          ${h.hasAmbulance ? `<span class="fac-badge fac-amb">🚑 ২৪/৭ অ্যাম্বুলেন্স</span>` : ''}
          ${shownServices.map(s => `<span class="fac-badge fac-srv">${escapeHtml(s)}</span>`).join('')}
          ${extraCount > 0 ? `<span class="fac-badge fac-srv">+${extraCount} সেবা</span>` : ''}
        </div>
      </div>
      <div style="display:flex;gap:8px;border-top:1px solid #f1f5f9;padding-top:10px;">
        <a href="tel:${escapeHtml(callNum.replace(/[^0-9+]/g, ''))}" class="btn btn-primary btn-sm" style="flex:1;">📞 জরুরি কল (${escapeHtml(callNum)})</a>
        <a href="hospital.html?id=${h.id}" class="btn btn-outline btn-sm">সব সেবা দেখুন →</a>
      </div>
    </div>
  `;
}

function renderRequestCard(r) {
  const shareMsg = encodeURIComponent(`🚨 জরুরি রক্তের প্রয়োজন!\nরক্তের গ্রুপ: ${r.group}\nরোগী: ${r.patient}\nপরিমাণ: ${r.bags} ব্যাগ\nহাসপাতাল: ${r.hospital} (${r.districtBn})\nসময়: ${r.when}\nযোগাযোগ: ${r.phone}`);
  return `
    <div class="req-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span class="urgent-pill">🚨 জরুরি ${escapeHtml(r.group)} রক্ত (${r.bags} ব্যাগ)</span>
        <small style="color:var(--muted);">${escapeHtml(r.createdAt || 'আজ')}</small>
      </div>
      <h3 style="font-size:16.5px;margin-bottom:6px;">${escapeHtml(r.patient)}</h3>
      <p style="font-size:13.5px;color:#334155;">🏥 <strong>হাসপাতাল:</strong> ${escapeHtml(r.hospital)}</p>
      <p style="font-size:13.5px;color:#334155;">📍 <strong>জেলা:</strong> ${escapeHtml(r.districtBn)} • ⏰ ${escapeHtml(r.when)}</p>
      <p style="font-size:14px;color:#0f172a;margin:6px 0 12px;">📞 <strong>যোগাযোগ:</strong> ${escapeHtml(r.phone)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <a href="tel:${escapeHtml(r.phone)}" class="btn btn-primary btn-sm">📞 কল</a>
        <a href="https://wa.me/?text=${shareMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp শেয়ার</a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${shareMsg}" target="_blank" rel="noopener" class="btn btn-fb btn-sm">FB শেয়ার</a>
      </div>
    </div>
  `;
}

function renderBlogCard(b) {
  return `
    <article class="blog-card">
      <div>
        <span class="blog-cat">${escapeHtml(b.cat)} • ${escapeHtml(b.time)}</span>
        <a href="article.html?id=${encodeURIComponent(b.id)}" style="display:block;font-size:17px;font-weight:800;line-height:1.4;margin-bottom:8px;color:#0f172a;">${escapeHtml(b.title)}</a>
        <p style="font-size:14px;color:var(--muted);">${escapeHtml(b.summary)}</p>
      </div>
      <a href="article.html?id=${encodeURIComponent(b.id)}" class="btn btn-outline btn-sm" style="align-self:flex-start;">সম্পূর্ণ আর্টিকেল পড়ুন →</a>
    </article>
  `;
}

function renderAdminCard(a) {
  const imgSrc = safeUrl(a.photo, true) || window.DEFAULT_AVATAR_SVG;
  const distBn = (window.DISTRICTS_64 && window.DISTRICTS_64[a.district]) || a.districtBn || a.district || '';
  const fbLink = safeUrl(a.facebook, false);
  const emailVal = a.email ? String(a.email).trim() : '';
  const hasContacts = a.phone || fbLink || emailVal;

  return `
    <div class="admin-card">
      <img src="${imgSrc}" alt="${escapeHtml(a.name)}" class="admin-avatar" onerror="this.onerror=null;this.src=window.DEFAULT_AVATAR_SVG;" />
      <span class="admin-role-badge">${escapeHtml(a.role || 'অ্যাডমিন')}</span>
      <h3>${escapeHtml(a.name)}</h3>
      ${distBn ? `<div class="donor-meta" style="margin-top:0;">📍 ${escapeHtml(distBn)}${a.area ? ' • ' + escapeHtml(a.area) : ''}</div>` : (a.area ? `<div class="donor-meta" style="margin-top:0;">📍 ${escapeHtml(a.area)}</div>` : '')}
      ${a.bio ? `<p class="admin-bio">${escapeHtml(a.bio)}</p>` : ''}
      ${hasContacts ? `
        <div class="admin-contacts">
          ${a.phone ? `<a href="tel:${escapeHtml(a.phone)}" class="btn btn-primary btn-sm">📞 ${escapeHtml(a.phone)}</a>` : ''}
          ${fbLink ? `<a href="${escapeHtml(fbLink)}" target="_blank" rel="noopener" class="btn btn-fb btn-sm">Facebook</a>` : ''}
          ${emailVal ? `<a href="mailto:${escapeHtml(emailVal)}" class="btn btn-outline btn-sm">✉️ ইমেইল</a>` : ''}
        </div>
      ` : ''}
    </div>
  `;
}
