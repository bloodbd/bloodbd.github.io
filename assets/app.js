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
  ARTICLE_OVERRIDES: 'bloodbd_article_overrides_v1',
  DELETED_ARTICLE_IDS: 'bloodbd_deleted_article_ids_v1'
};

window.DEFAULT_ADMIN_PASS = 'BloodBD#2026';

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
  if (slotType === 'rect') return window.ADSTERRA_UNITS.b300x250;
  if (slotType === 'sky600') return vw >= 1024 ? window.ADSTERRA_UNITS.b160x600 : null;
  if (slotType === 'sky300') return vw >= 1024 ? window.ADSTERRA_UNITS.b160x300 : null;
  if (slotType === 'rail600') return vw >= 1480 ? window.ADSTERRA_UNITS.b160x600 : null;
  if (slotType === 'rail300') return vw >= 1480 ? window.ADSTERRA_UNITS.b160x300 : null;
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
// HELPERS & SAFE ESCAPING
// =========================================================
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function sanitizeImageSrc(src) {
  const s = String(src || '').trim();
  if (!s) return 'assets/l3.jpg';
  if (/^(https?:\/\/|assets\/|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(s)) return s;
  return 'assets/l3.jpg';
}

function safeJsonParse(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    return fallback;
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

function formatBn(n) {
  return Number(n || 0).toLocaleString('bn-BD');
}

// =========================================================
// DYNAMIC DONORS, ADMINS & ARTICLES STORES
// =========================================================
function getAllDonors() {
  if (window._CACHED_DONORS) return window._CACHED_DONORS;
  const overrides = safeJsonParse(STORAGE_KEYS.OVERRIDES, {});
  const deleted = new Set(safeJsonParse(STORAGE_KEYS.DELETED_IDS, []));
  const custom = safeJsonParse(STORAGE_KEYS.CUSTOM_DONORS, []);
  const raw = window.EMBEDDED_DONORS || [];
  const d64 = window.DISTRICTS_64 || {};

  const base = [];
  for (let i = 0; i < raw.length; i++) {
    const r = raw[i];
    if (deleted.has(r[0])) continue;
    const ov = overrides[r[0]] || {};
    const dist = ov.district || r[4];
    base.push({
      id: r[0],
      name: ov.name || r[1],
      group: ov.group || r[2],
      phone: ov.phone || r[3],
      district: dist,
      districtBn: d64[dist] || r[5],
      area: ov.area || r[6],
      address: ov.address !== undefined ? ov.address : r[7],
      available: ov.available !== undefined ? ov.available : (r[8] === 1),
      lastDonate: ov.lastDonate || ''
    });
  }
  const cleanCustom = custom.filter(d => !deleted.has(d.id)).map(d => {
    const ov = overrides[d.id] || {};
    return { ...d, ...ov };
  });
  window._CACHED_DONORS = [...cleanCustom, ...base];
  return window._CACHED_DONORS;
}

function getAllAdmins() {
  const baseRaw = Array.isArray(window.EMBEDDED_ADMINS) ? window.EMBEDDED_ADMINS : [
    {
      id: 1,
      name: 'Blood BD প্রধান অ্যাডমিন',
      role: 'প্রতিষ্ঠাতা ও প্রধান পরিচালক',
      group: 'O+',
      district: 'Dhaka',
      districtBn: 'ঢাকা',
      phone: '',
      whatsapp: '',
      email: '',
      photo: 'assets/l3.jpg',
      bio: 'লগইন করার পর এই প্রোফাইলটি এডিট করে আপনার আসল নাম, ছবি ও যোগাযোগের তথ্য যুক্ত করুন।'
    }
  ];
  const overrides = safeJsonParse(STORAGE_KEYS.ADMIN_OVERRIDES, {});
  const deleted = new Set(safeJsonParse(STORAGE_KEYS.DELETED_ADMIN_IDS, []));
  const custom = safeJsonParse(STORAGE_KEYS.CUSTOM_ADMINS, []);

  const mergedBase = baseRaw
    .filter(a => !deleted.has(a.id))
    .map(a => ({ ...a, ...(overrides[a.id] || {}) }));
  const mergedCustom = custom
    .filter(a => !deleted.has(a.id))
    .map(a => ({ ...a, ...(overrides[a.id] || {}) }));

  return [...mergedBase, ...mergedCustom];
}

function getAllArticles() {
  const baseRaw = Array.isArray(window.BLOG_ARTICLES) ? window.BLOG_ARTICLES : [];
  const overrides = safeJsonParse(STORAGE_KEYS.ARTICLE_OVERRIDES, {});
  const deleted = new Set(safeJsonParse(STORAGE_KEYS.DELETED_ARTICLE_IDS, []));
  const custom = safeJsonParse(STORAGE_KEYS.CUSTOM_ARTICLES, []);

  const mergedCustom = custom
    .filter(b => !deleted.has(b.id))
    .map(b => ({ ...b, ...(overrides[b.id] || {}) }));
  const mergedBase = baseRaw
    .filter(b => !deleted.has(b.id))
    .map(b => ({ ...b, ...(overrides[b.id] || {}) }));

  return [...mergedCustom, ...mergedBase];
}

function updateDynamicCounts() {
  const hasDonorData = Array.isArray(window.EMBEDDED_DONORS) || localStorage.getItem(STORAGE_KEYS.CUSTOM_DONORS);
  if (hasDonorData) {
    const donors = getAllDonors();
    const total = donors.length;
    const avail = donors.filter(d => d.available).length;
    const totalStr = formatBn(total);
    const availStr = formatBn(avail);

    document.querySelectorAll('[data-donor-count]').forEach(el => {
      el.textContent = totalStr;
    });
    document.querySelectorAll('[data-donor-avail]').forEach(el => {
      el.textContent = availStr;
    });
    const heroTotal = document.getElementById('heroTotalDonors');
    if (heroTotal) heroTotal.textContent = totalStr;
    const statTotal = document.getElementById('statTotal');
    if (statTotal) statTotal.textContent = totalStr;
    const statAvail = document.getElementById('statAvail');
    if (statAvail) statAvail.textContent = availStr;
  }

  const hasBlogData = Array.isArray(window.BLOG_ARTICLES) || localStorage.getItem(STORAGE_KEYS.CUSTOM_ARTICLES);
  if (hasBlogData) {
    const artTotalStr = formatBn(getAllArticles().length);
    document.querySelectorAll('[data-article-count]').forEach(el => {
      el.textContent = artTotalStr;
    });
  }
}

// =========================================================
// HEADER & FOOTER CHROME (ADMIN IN TOP MENU ONLY, LOGOS)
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
            <img src="assets/l3.jpg" alt="Blood BD" class="brand-logo-img" />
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

  const donorCountText = (Array.isArray(window.EMBEDDED_DONORS)) ? formatBn(getAllDonors().length) : '';
  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      ${isAdminPage ? '' : `<div class="container"><div class="ad-box" data-ad-slot="leaderboard"></div></div>`}
      <footer>
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="footer-brand">
                <img src="assets/l1.jpg" alt="Blood BD Logo" class="footer-logo-img" />
              </a>
              <p style="font-size:14px;color:#94a3b8;margin-top:8px;">বাংলাদেশের ৬৪ জেলার স্বেচ্ছাসেবী রক্তদাতা, সকল সরকারি-বেসরকারি হাসপাতাল, ব্লাড ব্যাংক এবং ২৪/৭ জরুরি অ্যাম্বুলেন্স সেবার পূর্ণাঙ্গ ও দ্রুতগতির প্ল্যাটফর্ম।</p>
            </div>
            <div>
              <h4>জরুরি ডিরেক্টরি</h4>
              <ul class="footer-links">
                <li><a href="search.html">রক্তদাতা অনুসন্ধান${donorCountText ? ` (<span data-donor-count>${donorCountText}</span>)` : ''}</a></li>
                <li><a href="hospitals.html">৬৪ জেলার হাসপাতাল, ব্লাড ব্যাংক ও অ্যাম্বুলেন্স</a></li>
                <li><a href="emergency.html">জরুরি রক্তের অনুরোধ পোস্ট করুন</a></li>
                <li><a href="register.html">নতুন রক্তদাতা রেজিস্ট্রেশন</a></li>
              </ul>
            </div>
            <div>
              <h4>সচেতনতা ও তথ্য</h4>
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
}

function getRequests() {
  if (!localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
    const initialReqs = [
      {
        id: 101,
        patient: 'সাজ্জাদ হোসেন (থ্যালাসেমিয়া)',
        group: 'O-',
        bags: 2,
        hospital: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (ওয়ার্ড ২১২)',
        district: 'Dhaka',
        districtBn: 'ঢাকা',
        phone: '01711223344',
        when: 'আজ বিকাল ৫টার মধ্যে',
        createdAt: 'আজ'
      },
      {
        id: 102,
        patient: 'রাবেয়া খাতুন (সিজারিয়ান অপারেশন)',
        group: 'B+',
        bags: 1,
        hospital: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল',
        district: 'Chattogram',
        districtBn: 'চট্টগ্রাম',
        phone: '01819445566',
        when: 'আগামীকাল সকাল ৯টা',
        createdAt: 'আজ'
      },
      {
        id: 103,
        patient: 'তানভীর আহমেদ (ডেঙ্গু প্লাটিলেট)',
        group: 'A+',
        bags: 1,
        hospital: 'ইবনে সিনা হাসপাতাল, ধানমন্ডি',
        district: 'Dhaka',
        districtBn: 'ঢাকা',
        phone: '01912778899',
        when: 'জরুরি ভিত্তিতে',
        createdAt: 'আজ'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(initialReqs));
  }
  return safeJsonParse(STORAGE_KEYS.REQUESTS, []);
}

function saveRequests(reqs) {
  localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(reqs));
}

function districtOptionsHtml(selected = '') {
  const d64 = window.DISTRICTS_64 || {};
  const keys = Object.keys(d64).sort();
  let html = `<option value="">সকল জেলা (৬৪ জেলা)</option>`;
  for (const k of keys) {
    html += `<option value="${escapeHtml(k)}" ${selected === k ? 'selected' : ''}>${escapeHtml(d64[k])} (${escapeHtml(k)})</option>`;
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
          <a href="donor.html?id=${d.id}" class="donor-name">${escapeHtml(d.name)}</a>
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
        <a href="donor.html?id=${d.id}" class="btn btn-outline btn-sm">বিস্তারিত</a>
      </div>
    </div>
  `;
}

function renderAdminCard(a) {
  const imgSrc = sanitizeImageSrc(a.photo);
  const phoneClean = String(a.phone || '').replace(/[^0-9+]/g, '');
  const waClean = String(a.whatsapp || a.phone || '').replace(/[^0-9]/g, '');
  const waNum = waClean.startsWith('01') ? '88' + waClean : waClean;
  return `
    <div class="admin-team-card">
      <div class="admin-avatar-wrap">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(a.name)}" class="admin-avatar" onerror="this.onerror=null;this.src='assets/l3.jpg';" />
        ${a.group ? `<span class="admin-bg-badge">${escapeHtml(a.group)}</span>` : ''}
      </div>
      <h3 class="admin-card-name">${escapeHtml(a.name)}</h3>
      <div class="admin-card-role">${escapeHtml(a.role || 'অ্যাডমিন')}</div>
      ${a.districtBn || a.district ? `<div class="donor-meta">📍 ${escapeHtml(a.districtBn || a.district)}</div>` : ''}
      ${a.phone ? `<div class="donor-meta">📞 <strong>${escapeHtml(a.phone)}</strong></div>` : ''}
      ${a.email ? `<div class="donor-meta">✉️ ${escapeHtml(a.email)}</div>` : ''}
      ${a.bio ? `<p class="admin-card-bio">${escapeHtml(a.bio)}</p>` : ''}
      <div class="admin-card-actions">
        ${phoneClean ? `<a href="tel:${escapeHtml(phoneClean)}" class="btn btn-primary btn-sm">📞 কল</a>` : ''}
        ${waNum ? `<a href="https://wa.me/${escapeHtml(waNum)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">💬 WhatsApp</a>` : ''}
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
        <span class="blog-cat">${escapeHtml(b.cat)} • ${escapeHtml(b.time || '৫ মিনিট পাঠ')}</span>
        <a href="article.html?id=${b.id}" style="display:block;font-size:17px;font-weight:800;line-height:1.4;margin-bottom:8px;color:#0f172a;">${escapeHtml(b.title)}</a>
        <p style="font-size:14px;color:var(--muted);">${escapeHtml(b.summary)}</p>
      </div>
      <a href="article.html?id=${b.id}" class="btn btn-outline btn-sm" style="align-self:flex-start;">সম্পূর্ণ আর্টিকেল পড়ুন →</a>
    </article>
  `;
}
