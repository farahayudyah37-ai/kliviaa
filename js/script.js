/* =========================================================
   KLIVIA - SCRIPT UTAMA
   Mengatur navigasi, data layanan, autentikasi, pemesanan,
   antrean, serta interaksi halaman lainnya.
   ========================================================= */

/* ====== Data ====== */
const CATEGORIES = [
  {id:'umum', img:'assets/images/stetoskop.png',  name:'Pemeriksaan Umum',      sub:'Pelayanan kesehatan dasar',  icon:'bx-plus-medical', cta:'Ambil Nomor Antrean', desc:'Pemeriksaan kesehatan umum untuk mengetahui kondisi kesehatan Anda dan menangani keluhan awal.'},
  {id:'gigi', img:'assets/images/gigi.png',  name:'Kesehatan Gigi & Mulut',sub:'Perawatan gigi yang lebih sehat', icon:'bx-donate-heart', cta:'Ambil Nomor Antrean', desc:'Pelayanan pemeriksaan, perawatan, dan pemeliharaan kesehatan gigi dan mulut.'},
  {id:'lab', img:'assets/images/lab.png',   name:'Laboratorium Medis',    sub:'Hasil pemeriksaan lebih akurat', icon:'bx-test-tube', cta:'Pesan Pemeriksaan', desc:'Pelayanan pemeriksaan sampel darah, urine, dan sampel lainnya untuk membantu diagnosis.'},
  {id:'vaksin', img:'assets/images/suntik.png',name:'Vaksinasi',             sub:'Lindungi diri dan keluarga', icon:'bx-injection',    cta:'Buat Jadwal Vaksinasi', desc:'Pelayanan pemberian vaksin untuk membantu melindungi tubuh dari penyakit tertentu.'}
];
const CAT_TIPS = {
  umum:  ['Bawa kartu identitas atau kartu BPJS', 'Catat keluhan dan sejak kapan dirasakan', 'Datang 10 menit sebelum jadwal'],
  gigi:  ['Sikat gigi sebelum datang', 'Beri tahu dokter jika punya alergi obat', 'Hindari makan berat 1 jam sebelum tindakan'],
  lab:   ['Ikuti arahan puasa dari petugas bila diperlukan', 'Minum air putih secukupnya', 'Bawa hasil pemeriksaan sebelumnya'],
  vaksin:['Pastikan kondisi sedang sehat, tidak demam', 'Bawa buku atau kartu vaksin', 'Tunggu sekitar 15 menit setelah vaksinasi']
};
const DEFAULT_SERVICES = [
  /* Pemeriksaan Umum */
  {id:'umum',   cat:'umum',  name:'Konsultasi Dokter Umum',      sub:'Konsultasi keluhan kesehatan', price:75000,  time:30, icon:'bx-user',        desc:'Pemeriksaan kesehatan dasar untuk menjaga kondisi tubuh.'},
  {id:'tensi',  cat:'umum',  name:'Pemeriksaan Tekanan Darah',   sub:'Cek tekanan darah Anda',       price:30000,  time:10, icon:'bx-pulse',       desc:'Mengukur tekanan darah untuk mendeteksi hipertensi.'},
  {id:'suhu',   cat:'umum',  name:'Pemeriksaan Suhu Tubuh',      sub:'Cek suhu tubuh',               price:20000,  time:5,  icon:'bxs-thermometer', desc:'Memeriksa suhu tubuh untuk mengenali demam.'},
  {id:'dasar',  cat:'umum',  name:'Pemeriksaan Kesehatan Dasar', sub:'Pemeriksaan fisik umum',       price:100000, time:30, icon:'bx-clipboard',   desc:'Pemeriksaan fisik umum untuk memantau kesehatan.'},
  /* Gigi & Mulut */
  {id:'konsgigi',cat:'gigi', name:'Konsultasi Dokter Gigi',      sub:'Konsultasi kesehatan gigi',    price:100000, time:30, icon:'bx-user',        desc:'Konsultasi keluhan gigi dan mulut bersama dokter gigi.'},
  {id:'scaling',cat:'gigi',  name:'Pembersihan Karang Gigi',     sub:'Scaling gigi',                 price:150000, time:30, icon:'bx-donate-heart', popular:true, desc:'Membersihkan karang gigi dan plak untuk menjaga kesehatan gigi dan gusi Anda.'},
  {id:'tambal', cat:'gigi',  name:'Penambalan Gigi',             sub:'Tambal gigi berlubang',        price:175000, time:45, icon:'bx-donate-heart', desc:'Menutup gigi berlubang agar tidak makin parah.'},
  {id:'cabut',  cat:'gigi',  name:'Pencabutan Gigi',             sub:'Cabut gigi',                   price:200000, time:45, icon:'bx-cut',         desc:'Pencabutan gigi yang sudah tidak dapat dipertahankan.'},
  /* Laboratorium */
  {id:'darah',  cat:'lab',   name:'Pemeriksaan Darah Lengkap',   sub:'Cek darah lengkap',            price:250000, time:20, icon:'bx-test-tube',   desc:'Pemeriksaan darah untuk deteksi dini berbagai penyakit.'},
  {id:'gula',   cat:'lab',   name:'Pemeriksaan Gula Darah',      sub:'Cek kadar gula',               price:50000,  time:15, icon:'bx-droplet',     desc:'Memeriksa kadar gula darah untuk mengenali risiko diabetes.'},
  {id:'kolesterol',cat:'lab',name:'Pemeriksaan Kolesterol',     sub:'Cek kolesterol',               price:80000,  time:15, icon:'bx-heart',       desc:'Memeriksa kadar kolesterol dalam darah.'},
  {id:'asamurat',cat:'lab',  name:'Pemeriksaan Asam Urat',       sub:'Cek asam urat',                price:50000,  time:15, icon:'bx-test-tube',   desc:'Memeriksa kadar asam urat dalam darah.'},
  /* Vaksinasi */
  {id:'imunanak',cat:'vaksin',name:'Imunisasi Anak',             sub:'Vaksin untuk anak',            price:150000, time:20, icon:'bx-child',       desc:'Imunisasi rutin untuk melindungi kesehatan anak.'},
  {id:'flu',    cat:'vaksin',name:'Vaksin Influenza',            sub:'Vaksin flu',                   price:200000, time:15, icon:'bx-injection',   desc:'Vaksin untuk melindungi tubuh dari virus influenza.'},
  {id:'hepatitis',cat:'vaksin',name:'Vaksin Hepatitis',          sub:'Vaksin hepatitis',             price:250000, time:15, icon:'bx-injection',   desc:'Vaksin untuk melindungi tubuh dari virus hepatitis.'},
  {id:'vaksindewasa',cat:'vaksin',name:'Vaksinasi Dewasa',       sub:'Vaksin untuk dewasa',          price:225000, time:15, icon:'bx-shield-plus', desc:'Vaksinasi lanjutan untuk menjaga kekebalan orang dewasa.'}
];
const DOCTORS = {
  umum:['dr. Andi Pratama','dr. Sari Lestari'], gigi:['drg. Rina Wijaya','drg. Budi Santoso'],
  lab:['dr. Maya Putri, Sp.PK'], vaksin:['dr. Dewi Anggraini']
};
const TIMES = ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00'];

/* ====== Penyimpanan & helper ====== */
const KEY_CTR = 'klivia_nomor';
const KEY = 'klivia_antrean', KEY_SVC = 'klivia_layanan', KEY_USERS = 'klivia_pengguna', KEY_SESSION = 'klivia_sesi';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const rupiah = n => 'Rp' + Number(n).toLocaleString('id-ID');
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = d => { const x = new Date(typeof d === 'string' ? d + 'T00:00:00' : d); return isNaN(x) ? String(d) : x.toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric'}); };
const readJSON = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

const loadQueue = () => { const v = readJSON(KEY, []); return Array.isArray(v) ? v.map(b => ({status: 'Menunggu', ...b})) : []; };
const saveQueue = list => writeJSON(KEY, list);
const loadUsers = () => { const v = readJSON(KEY_USERS, []); return Array.isArray(v) ? v : []; };
const saveUsers = list => writeJSON(KEY_USERS, list);
const loadServices = () => { const v = readJSON(KEY_SVC, null); return Array.isArray(v) ? v : DEFAULT_SERVICES.map(s => ({...s})); };
const saveServices = list => writeJSON(KEY_SVC, list);
let SERVICES = loadServices();
const getService = id => SERVICES.find(s => s.id === id);
// Kode antrean berdasarkan kategori layanan
const QUEUE_PREFIX = {
  umum: 'A',
  gigi: 'B',
  lab: 'C',
  vaksin: 'D'
};

const getBookingCategory = booking => booking.kategori ||
  (SERVICES.find(s => s.name === booking.layanan)?.cat) || 'umum';

const getQueueNumber = booking => {
  const category = getBookingCategory(booking);
  const prefix = QUEUE_PREFIX[category] || 'A';
  const raw = String(booking.no || '').replace(/^[A-D]/i, '');

  return prefix + (raw.match(/\d+/)?.[0] || '001').padStart(3, '0');
};
const sortQ = (a, b) => (a.tanggal + a.waktu + a.no).localeCompare(b.tanggal + b.waktu + b.no);

/* Nomor antrean memakai penghitung yang hanya naik, sehingga nomor yang dibatalkan tidak dipakai ulang */
function nextQueueNo(prefix, tgl, list, cat) {
  const ctr = readJSON(KEY_CTR, {}), k = tgl + '|' + prefix;
  const used = list.filter(b => b.tanggal === tgl && getBookingCategory(b) === cat)
    .map(b => parseInt(getQueueNumber(b).slice(1), 10) || 0);
  ctr[k] = Math.max(ctr[k] || 0, ...used) + 1;
  writeJSON(KEY_CTR, ctr);
  return prefix + String(ctr[k]).padStart(3, '0');
}

/* Estimasi tunggu dihitung dari durasi layanan antrean di depan (kategori & tanggal sama) */
function estimateWait(b, all) {
  if (b.status !== 'Menunggu') return null;
  return all.filter(x => x.id !== b.id && x.tanggal === b.tanggal &&
      getBookingCategory(x) === getBookingCategory(b) && x.status !== 'Selesai' && sortQ(x, b) < 0)
    .reduce((sum, x) => sum + ((SERVICES.find(s => s.name === x.layanan) || {}).time || 10), 0);
}
const art = c => c.img ? `<img src="${c.img}" alt="" loading="lazy" onerror="this.outerHTML='<i class=&quot;bx ${c.icon}&quot;></i>'">` : `<i class="bx ${c.icon}"></i>`;

const statusClass = s => s === 'Selesai' ? 'status-done' : s === 'Sedang Dilayani' ? 'status-serving' : 'status-waiting';
const statusIcon = s => s === 'Selesai' ? 'bx-check-circle' : s === 'Sedang Dilayani' ? 'bx-loader-circle' : 'bx-time-five';

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
  document.body.appendChild(t); setTimeout(() => t.remove(), 2500);
}
/* tampilkan / hapus pesan galat pada satu kolom form */
function fieldError(form, name, msg) {
  const el = $(`.error[data-for="${name}"]`, form); if (el) el.textContent = msg;
  const inp = form.elements[name]; if (!inp) return;
  const box = inp.closest('.field'); if (box) box.classList.toggle('invalid', !!msg);
  inp.setAttribute('aria-invalid', !!msg);
}
/* jalankan semua aturan; kembalikan kolom pertama yang salah */
function validateForm(form, rules) {
  let first = null;
  Object.keys(rules).forEach(n => {
    const msg = rules[n](form.elements[n].value.trim(), form); fieldError(form, n, msg);
    if (msg && !first) first = form.elements[n];
  });
  return first;
}
const bindBlur = (form, rules) => Object.keys(rules).forEach(n =>
  form.elements[n].addEventListener('blur', () => fieldError(form, n, rules[n](form.elements[n].value.trim(), form))));

/* ====== Akun: admin bawaan, sesi, penjaga halaman ====== */
(function seedAdmin() {
  const users = loadUsers();
  if (!users.some(u => u.role === 'admin')) {
    users.push({id: 'u-admin', role: 'admin', nama: 'Administrator', username: 'admin', telp: '', password: 'admin123', dibuat: Date.now()});
    saveUsers(users);
  }
})();
function currentUser() {
  const s = readJSON(KEY_SESSION, null); if (!s) return null;
  const u = loadUsers().find(x => x.id === s.id);
  if (!u) localStorage.removeItem(KEY_SESSION);
  return u || null;
}
const ME = currentUser();
const logout = () => { localStorage.removeItem(KEY_SESSION); location.href = 'index.html'; };
const bookHref = id => ME && ME.role === 'admin' ? 'admin.html#layanan' : 'pemesanan.html?layanan=' + id;

/* data-access pada <body>: public | guest (hanya tamu) | user | admin */
const BLOCKED = (function guard() {
  const access = document.body.dataset.access || 'public';
  const here = (location.pathname.split('/').pop() || 'index.html') + location.search;
  const toLogin = () => { location.replace('login.html?next=' + encodeURIComponent(here)); return true; };
  if (access === 'guest' && ME) { location.replace(ME.role === 'admin' ? 'admin.html' : 'index.html'); return true; }
  if (access === 'user') { if (!ME) return toLogin(); if (ME.role === 'admin') { location.replace('admin.html'); return true; } }
  if (access === 'admin') { if (!ME) return toLogin(); if (ME.role !== 'admin') { location.replace('index.html'); return true; } }
  return false;
})();

/* ====== Umum: navigasi menurut peran, tombol akun, tahun ====== */
(function initCommon() {
  if (BLOCKED) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const nav = $('#mainNav');
  const links = ME && ME.role === 'admin'
    ? [['index.html', 'Beranda'], ['layanan.html', 'Layanan'], ['admin.html', 'Dashboard Admin']]
    : [['index.html', 'Beranda'], ['layanan.html', 'Layanan'], ['pemesanan.html', 'Pemesanan'], ['antrean.html', 'Antrean']];
  nav.innerHTML = links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('');
  $$('a', nav).forEach(a => a.classList.toggle('active', a.getAttribute('href') === page));

  const act = $('#headerActions');

if (!ME) {
    act.innerHTML = '<a class="btn btn-sm" href="login.html"><i class="bx bx-log-in"></i> Masuk</a>';
} else {
    act.innerHTML = (ME.role === 'user' ? '<a class="btn btn-sm hide-sm" href="pemesanan.html"><i class="bx bx-calendar-check"></i> Buat Janji</a>' : '') +
        `<span class="user-chip">
            <i class="bx bxs-user-circle"></i>
            <span>
                <b>${esc(ME.nama.split(' ')[0])}</b>
                <small>${ME.role === 'admin' ? 'Admin' : 'Pengguna'}</small>
            </span>
        </span>
        <button id="logoutBtn" type="button">
            <i class="bx bx-log-out"></i>
            Keluar
        </button>`;

    $('#logoutBtn').addEventListener('click', logout);
}
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  const btn = $('#navToggle');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
})();

/* ====== Halaman Layanan: kategori (4 kotak) / semua layanan / detail kategori ====== */
(function initLayanan() {
  if (BLOCKED) return;
  const grid = $('#categoryGrid'); if (!grid) return;
  const catView = $('#categoryView'), allView = $('#allView'), detailView = $('#detailView'), allList = $('#allList');
  const tabs = document.querySelectorAll('.view-tab'), input = $('#searchInput');
  const getCat = id => CATEGORIES.find(c => c.id === id);
  let view = 'kategori', q = '';

  /* 4 kotak kategori */
  grid.innerHTML = CATEGORIES.map(c => {
    const prices = SERVICES.filter(s => s.cat === c.id).map(s => s.price);
    return `<article class="cat-card" data-cat="${c.id}">
      <span class="cat-card-ico">${art(c)}</span>
      <div class="cat-card-body"><h3>${c.name}</h3><p>${c.desc}</p>
        <div class="cat-card-foot"><span class="price-pill"><i class="bx bxs-purchase-tag"></i> ${prices.length ? 'Mulai ' + rupiah(Math.min(...prices)) : 'Segera hadir'}</span>
        <button class="btn btn-light btn-sm" type="button" data-cat="${c.id}">Detail <i class="bx bx-right-arrow-alt"></i></button></div></div></article>`;
  }).join('');

  /* satu baris layanan */
  const row = (s, withCat) => `<a class="pick" href="${bookHref(s.id)}">
    <span class="pick-ico"><i class="bx ${s.icon}"></i></span>
    <span class="pick-text"><b>${esc(s.name)}${s.popular ? '<span class="badge">Populer</span>' : ''}</b><small>${withCat ? getCat(s.cat).name + ' · ' : ''}${esc(s.sub)}</small></span>
    <span class="pick-price">${rupiah(s.price)}<small>± ${s.time} menit</small></span>
    <i class="bx bx-chevron-right"></i></a>`;

  /* semua layanan (tidak dikelompokkan per kategori) */
  function renderAll() {
    const data = SERVICES.filter(s => s.name.toLowerCase().includes(q) || String(s.sub).toLowerCase().includes(q));
    allList.innerHTML = data.length ? data.map(s => row(s, true)).join('')
      : '<p class="empty">Layanan tidak ditemukan. Coba kata kunci lain.</p>';
  }

  /* detail satu kategori */
  function renderDetail(c) {
    const items = SERVICES.filter(s => s.cat === c.id);
    const prices = items.map(s => s.price), times = items.map(s => s.time);
    const close = String(parseInt(TIMES[TIMES.length - 1], 10) + 1).padStart(2, '0') + ':00';
    const cta = items.length ? `<a class="btn btn-block" href="${bookHref(items[0].id)}"><i class="bx bx-calendar-check"></i> ${c.cta}</a>` : '';
    detailView.innerHTML = `
      <button class="back-link" type="button" id="backBtn"><i class="bx bx-arrow-back"></i> Kembali ke Kategori</button>
      <div class="detail-layout">
        <div class="detail-card">
          <div class="detail-head">
  <span class="cat-card-ico big">
    <img src="${c.img}" alt="${c.name}">
  </span>
            <div><h2 id="detailTitle" tabindex="-1">${c.name}</h2><p>${c.sub}</p></div></div>
          <p class="detail-desc">${c.desc}</p>
          <h3 class="pick-title">Pilihan Layanan</h3>
          <div class="pick-list">${items.length ? items.map(s => row(s, false)).join('') : '<p class="empty">Belum ada layanan pada kategori ini.</p>'}</div>
        </div>
        <aside class="detail-side" aria-label="Informasi ${c.name}">
          <div class="side-art">
            ${c.img ? `<img class="side-art-img" src="${c.img}" alt="" onerror="this.remove()">` : ''}
            <i class="bx ${c.icon} side-art-ico" aria-hidden="true"></i>
            <div class="side-art-text"><span class="side-badge"><i class="bx bxs-badge-check"></i> Layanan Klivia</span><h3>${c.name}</h3><p>${c.sub}</p></div>
          </div>
          ${items.length ? `<div class="side-stats">
            <div><i class="bx bx-list-check"></i><b>${items.length}</b><span>Layanan</span></div>
            <div><i class="bx bxs-purchase-tag"></i><b>${rupiah(Math.min(...prices))}</b><span>Mulai dari</span></div>
            <div><i class="bx bx-time-five"></i><b>${Math.min(...times)}-${Math.max(...times)}</b><span>Menit</span></div></div>` : ''}
          <div class="side-tips"><h3><i class="bx bx-bulb"></i> Persiapan Sebelum Datang</h3>
            <ul>${(CAT_TIPS[c.id] || []).map(t => `<li><i class="bx bx-check-circle"></i>${t}</li>`).join('')}</ul>
            <p class="side-hours"><i class="bx bx-calendar"></i> Jam layanan ${TIMES[0]} - ${close} WIB</p></div>
          ${cta}
        </aside>
      </div>`;
    $('#backBtn', detailView).addEventListener('click', () => go({view: 'kategori'}, true));
  }

  /* atur tampilan */
  function go(st, push) {
    const c = st.cat && getCat(st.cat);
    view = c ? 'detail' : (st.view === 'semua' ? 'semua' : 'kategori');
    if (st.q !== undefined) q = st.q;
    if (push) {
      const url = c ? `?cat=${c.id}` : (view === 'semua' ? '?view=semua' : location.pathname);
      history.pushState({cat: c ? c.id : null, view}, '', url);
    }
    catView.hidden = view !== 'kategori'; allView.hidden = view !== 'semua'; detailView.hidden = view !== 'detail';
    tabs.forEach(t => t.classList.toggle('active', t.dataset.view === (view === 'semua' ? 'semua' : 'kategori')));
    if (view === 'semua') renderAll();
    if (c) { renderDetail(c); $('#detailTitle').focus({preventScroll: true}); }
    if (view !== 'semua' && input.value) { input.value = ''; q = ''; }
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('.cat-card'); if (card) go({cat: card.dataset.cat}, true);
  });
  tabs.forEach(t => t.addEventListener('click', () => { input.value = ''; q = ''; go({view: t.dataset.view}, true); }));
  input.addEventListener('input', () => {
    q = input.value.trim().toLowerCase();
    if (view !== 'semua') go({view: 'semua'}, true);
    renderAll();
  });
  const fromUrl = () => { const p = new URLSearchParams(location.search); return {cat: p.get('cat'), view: p.get('view')}; };
  window.addEventListener('popstate', () => go(fromUrl(), false));
  go(fromUrl(), false);
})();

/* ====== Halaman Masuk / Daftar ====== */
(function initAuth() {
  if (BLOCKED) return;
  const loginForm = $('#loginForm'), regForm = $('#registerForm'); if (!loginForm) return;
  const tabs = $$('.auth-tab');
  function showForm(name) {
    loginForm.hidden = name !== 'login'; regForm.hidden = name !== 'register';
    tabs.forEach(t => { const on = t.dataset.form === name; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); });
  }
  tabs.forEach(t => t.addEventListener('click', () => showForm(t.dataset.form)));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => showForm(b.dataset.go)));
  if (location.hash === '#daftar') showForm('register');
  let last = null; try { last = localStorage.getItem('klivia_user_terakhir'); } catch {}   /* sudah pernah masuk: cukup isi kata sandi */
  if (last) { loginForm.elements.username.value = last; loginForm.elements.password.focus(); }
  if (new URLSearchParams(location.search).get('next')) $('#nextNote').hidden = false;

  /* tujuan setelah masuk: hanya halaman internal yang dikenal */
  const nextParam = new URLSearchParams(location.search).get('next') || '';
  const safeNext = /^(index|layanan|pemesanan|antrean|admin)\.html(\?[\w=&%.-]*)?$/.test(nextParam) ? nextParam : '';
  function enter(user) {
    writeJSON(KEY_SESSION, {id: user.id}); localStorage.setItem('klivia_user_terakhir', user.username);
    if (user.role === 'admin') location.href = safeNext.startsWith('admin') ? safeNext : 'admin.html';
    else location.href = safeNext && !safeNext.startsWith('admin') ? safeNext : 'index.html';
  }

  /* masuk */
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const u = loginForm.elements.username.value.trim().toLowerCase(), p = loginForm.elements.password.value;
    const alertBox = $('#loginAlert'); alertBox.textContent = '';
    if (!u || !p) { alertBox.textContent = 'Username dan kata sandi wajib diisi.'; return; }
    const user = loadUsers().find(x => x.username.toLowerCase() === u && x.password === p);
    if (!user) { alertBox.textContent = 'Username atau kata sandi salah.'; return; }
    enter(user);
  });

  /* daftar (khusus pengguna) */
  const rules = {
    nama: v => !v ? 'Nama lengkap wajib diisi.' : (!/^[A-Za-z .'-]{3,}$/.test(v) ? 'Gunakan huruf saja, minimal 3 karakter.' : ''),
    username: v => !v ? 'Username wajib diisi.' : (!/^[A-Za-z0-9_]{4,20}$/.test(v) ? 'Username 4-20 karakter: huruf, angka, atau garis bawah.'
      : (loadUsers().some(x => x.username.toLowerCase() === v.toLowerCase()) ? 'Username sudah dipakai. Jika itu akun Anda, silakan masuk.' : '')),
    telp: v => !v ? 'Nomor telepon wajib diisi.' : (!/^08\d{8,11}$/.test(v) ? 'Format salah. Awali dengan 08, panjang 10-13 digit.' : ''),
    password: v => v.length < 6 ? 'Kata sandi minimal 6 karakter.' : '',
    konfirmasi: (v, f) => v !== f.elements.password.value ? 'Konfirmasi kata sandi tidak sama.' : ''
  };
  bindBlur(regForm, rules);
  regForm.addEventListener('submit', e => {
    e.preventDefault();
    const bad = validateForm(regForm, rules); if (bad) { bad.focus(); return; }
    const f = regForm.elements, users = loadUsers();
    const user = {id: 'u' + Date.now().toString(36), role: 'user', nama: f.nama.value.trim(), username: f.username.value.trim(),
      telp: f.telp.value.trim(), password: f.password.value, dibuat: Date.now()};
    users.push(user); saveUsers(users); enter(user);
  });
})();

/* ====== Halaman Pemesanan (pengguna): form dinamis + validasi + localStorage ====== */
(function initPemesanan() {
  if (BLOCKED) return;
  const form = $('#bookingForm'); if (!form) return;
  const f = form.elements;
  SERVICES.forEach(s => f.layanan.add(new Option(`${s.name} - ${rupiah(s.price)}`, s.id)));
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  f.tanggal.min = today.toISOString().slice(0, 10);
  f.nama.value = ME.nama; f.telp.value = ME.telp || '';

  /* jam yang sudah lewat pada hari ini tidak bisa dipilih */
  const slotPassed = (tgl, t) => {
    if (tgl !== f.tanggal.min) return false;
    const [h, m] = t.split(':').map(Number), n = new Date();
    return h * 60 + m <= n.getHours() * 60 + n.getMinutes();
  };
  function fillTimes() {
    const cur = f.waktu.value; f.waktu.length = 1;
    TIMES.forEach(t => {
      const past = slotPassed(f.tanggal.value, t);
      const o = new Option(t + ' WIB' + (past ? ' (lewat)' : ''), t); o.disabled = past; f.waktu.add(o);
    });
    if (cur && !slotPassed(f.tanggal.value, cur)) f.waktu.value = cur;
  }
  fillTimes();
  f.tanggal.addEventListener('change', fillTimes);

  function fillDoctors() {
    f.dokter.length = 1; const s = getService(f.layanan.value);
    f.dokter.disabled = !s;
    if (s && DOCTORS[s.cat]) DOCTORS[s.cat].forEach(d => f.dokter.add(new Option(d, d)));
  }
  f.layanan.addEventListener('change', fillDoctors);
  const pre = new URLSearchParams(location.search).get('layanan');
  if (pre && getService(pre)) { f.layanan.value = pre; fillDoctors(); }

  const rules = {
    nama: v => !v ? 'Nama lengkap wajib diisi.' : (!/^[A-Za-z .'-]{3,}$/.test(v) ? 'Gunakan huruf saja, minimal 3 karakter.' : ''),
    telp: v => !v ? 'Nomor telepon wajib diisi.' : (!/^08\d{8,11}$/.test(v) ? 'Format salah. Awali dengan 08, panjang 10-13 digit.' : ''),
    layanan: v => v ? '' : 'Pilih salah satu layanan.',
    dokter: v => v ? '' : 'Pilih dokter yang tersedia.',
    tanggal: v => !v ? 'Tanggal kunjungan wajib dipilih.' : (v < f.tanggal.min ? 'Tanggal tidak boleh sebelum hari ini.' : ''),
    waktu: v => !v ? 'Pilih waktu kunjungan.' : (slotPassed(f.tanggal.value, v) ? 'Jam ini sudah lewat. Pilih jam lain.' : ''),
    keluhan: v => v.length < 10 ? 'Jelaskan keluhan minimal 10 karakter.' : ''
  };
  bindBlur(form, rules);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = validateForm(form, rules); if (bad) { bad.focus(); return; }
    const list = loadQueue(), tgl = f.tanggal.value, jam = f.waktu.value, dokter = f.dokter.value;
    /* satu dokter tidak bisa dipesan dua kali pada jam yang sama */
    if (list.some(b => b.dokter === dokter && b.tanggal === tgl && b.waktu === jam && b.status !== 'Selesai')) {
      fieldError(form, 'waktu', 'Jadwal dokter pada jam ini sudah terisi. Pilih jam lain.'); f.waktu.focus(); return;
    }
    const s = getService(f.layanan.value);
    if (!confirm(`Kirim pemesanan ${s.name} dengan ${dokter} pada ${fmtDate(tgl)} pukul ${jam} WIB?`)) return;
    const prefix = QUEUE_PREFIX[s.cat] || 'A';
    list.push({
      no: nextQueueNo(prefix, tgl, list, s.cat),
      kategori: s.cat,
      id: Date.now(),
      userId: ME.id,
      nama: f.nama.value.trim(),
      telp: f.telp.value.trim(),
      layanan: s.name,
      dokter,
      tanggal: tgl,
      waktu: jam,
      keluhan: f.keluhan.value.trim(),
      status: 'Menunggu'
    });
    saveQueue(list);
    location.href = 'antrean.html';
  });
})();

/* ====== Halaman Antrean (pengguna): hanya antrean milik sendiri ====== */
(function initAntrean() {
  if (BLOCKED) return;
  const ticket = $('#ticket'); if (!ticket) return;
  const tbody = $('#queueList');

  function render() {
    const all = loadQueue(), list = all.filter(b => b.userId === ME.id);
    const last = list[list.length - 1];
    $('#waitingCount').textContent = list.filter(b => b.status === 'Menunggu').length;

    const wait = last ? estimateWait(last, all) : null;
    const waitTxt = !last ? '' : last.status === 'Selesai' ? 'Sudah selesai' : last.status === 'Sedang Dilayani' ? 'Sedang dilayani' : wait === 0 ? 'Anda berikutnya' : `± ${wait} menit`;
    ticket.innerHTML = last ? `
      <div class="latest-ticket"><div class="ticket-number">${esc(getQueueNumber(last))}</div>
        <span class="status-pill ${statusClass(last.status)}"><i class="bx ${statusIcon(last.status)}"></i>${esc(last.status)}</span>
        <div class="latest-ticket-meta"><span>${esc(last.nama)}</span><b>${esc(last.layanan)}</b></div>
        <small>Jadwal: ${esc(fmtDate(last.tanggal))} · ${esc(last.waktu)} WIB · ${esc(last.dokter)}</small>
        <p>Estimasi waktu tunggu: <strong>${waitTxt}</strong></p>
      </div>` : `
      <div class="ticket-empty"><div class="ticket-number">---</div><p>Belum ada nomor antrean.</p><a class="btn btn-sm" href="pemesanan.html">Buat Janji Temu</a></div>`;

    tbody.innerHTML = list.length ? list.slice().reverse().map(b => `<tr>
      <td><strong class="table-queue-no">${esc(getQueueNumber(b))}</strong></td>
      <td>${esc(b.nama)}</td>
      <td>${esc(b.layanan)}<small class="table-sub">${esc(b.dokter)}</small></td>
      <td>${esc(fmtDate(b.tanggal))}<small class="table-sub">${esc(b.waktu)} WIB</small></td>
      <td><span class="status-pill ${statusClass(b.status)}"><i class="bx ${statusIcon(b.status)}"></i>${esc(b.status)}</span></td>
      <td>${b.status === 'Menunggu' ? `<button class="del" type="button" data-delete="${esc(b.id)}">Batalkan</button>` : '<span class="table-sub">-</span>'}</td></tr>`).join('')
      : '<tr><td colspan="6" class="table-empty">Riwayat antrean masih kosong. Silakan buat janji temu terlebih dahulu.</td></tr>';
  }

  tbody.addEventListener('click', e => {
    const btn = e.target.closest('[data-delete]'); if (!btn) return;
    const item = loadQueue().find(x => String(x.id) === btn.dataset.delete && x.userId === ME.id);
    if (!item || !confirm(`Batalkan antrean ${item.no}?`)) return;
    saveQueue(loadQueue().filter(x => String(x.id) !== btn.dataset.delete));
    render(); toast('Antrean dibatalkan');
  });
  $('#clearAll').addEventListener('click', () => {
    if (loadQueue().some(b => b.userId === ME.id) && confirm('Hapus semua riwayat pemesanan Anda?')) {
      saveQueue(loadQueue().filter(b => b.userId !== ME.id)); render(); toast('Riwayat dihapus');
    }
  });
  window.addEventListener('storage', e => { if (e.key === KEY) render(); }); /* status diubah admin di tab lain */
  render();
})();

/* ====== Dashboard Admin: antrean, layanan, pengguna ====== */
(function initAdmin() {
  if (BLOCKED) return;
  const app = $('#adminApp'); if (!app) return;
  const STATUSES = ['Menunggu', 'Sedang Dilayani', 'Selesai'];
  const DEFAULT_ICON = {umum: 'bx-plus-medical', gigi: 'bx-donate-heart', lab: 'bx-test-tube', vaksin: 'bx-injection'};
  const catName = id => (CATEGORIES.find(c => c.id === id) || {name: id}).name;

  /* ---- ringkasan ---- */
  function renderStats() {
    const q = loadQueue(), n = s => q.filter(b => b.status === s).length;
    const items = [['bx-receipt', 'Total Antrean', q.length], ['bx-time-five', 'Menunggu', n('Menunggu')],
      ['bx-loader-circle', 'Sedang Dilayani', n('Sedang Dilayani')], ['bx-check-circle', 'Selesai', n('Selesai')],
      ['bx-group', 'Pengguna', loadUsers().filter(u => u.role === 'user').length]];
    $('#stats').innerHTML = items.map(([i, l, v]) => `<article class="stat"><i class="bx ${i}"></i><div><b>${v}</b><span>${l}</span></div></article>`).join('');
  }

  /* ---- antrean ---- */
  function renderQueue() {
    const term = $('#qSearch').value.trim().toLowerCase(), st = $('#qStatus').value, dt = $('#qDate').value;
    const data = loadQueue().filter(b => (!st || b.status === st) && (!dt || b.tanggal === dt) &&
      (!term || [b.nama, b.no, b.layanan, b.dokter, b.telp].join(' ').toLowerCase().includes(term))).sort(sortQ);
    $('#qCount').textContent = `${data.length} data`;
    $('#adminQueue').innerHTML = data.length ? data.map(b => `<tr>
      <td><strong class="table-queue-no">${esc(getQueueNumber(b))}</strong></td>
      <td>${esc(b.nama)}<small class="table-sub">${esc(b.telp)}</small></td>
      <td>${esc(b.layanan)}<small class="table-sub">${esc(b.dokter)}</small></td>
      <td>${esc(fmtDate(b.tanggal))}<small class="table-sub">${esc(b.waktu)} WIB</small></td>
      <td><span class="cell-note" title="${esc(b.keluhan)}">${esc(b.keluhan)}</span></td>
      <td><label class="sr-only" for="st-${esc(b.id)}">Status ${esc(getQueueNumber(b))}</label>
        <select class="status-select ${statusClass(b.status)}" id="st-${esc(b.id)}" data-id="${esc(b.id)}">
          ${STATUSES.map(s => `<option value="${s}" ${s === b.status ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
      <td><button class="del" type="button" data-delete="${esc(b.id)}">Hapus</button></td></tr>`).join('')
      : '<tr><td colspan="7" class="table-empty">Tidak ada data antrean yang cocok.</td></tr>';
  }
  $('#adminQueue').addEventListener('change', e => {
    const sel = e.target.closest('.status-select'); if (!sel) return;
    const q = loadQueue(), item = q.find(x => String(x.id) === sel.dataset.id); if (!item) return;
    item.status = sel.value; saveQueue(q); renderAll(); toast(`Status ${item.no} diperbarui`);
  });
  $('#adminQueue').addEventListener('click', e => {
    const btn = e.target.closest('[data-delete]'); if (!btn) return;
    const item = loadQueue().find(x => String(x.id) === btn.dataset.delete);
    if (!item || !confirm(`Hapus antrean ${item.no} (${item.nama})?`)) return;
    saveQueue(loadQueue().filter(x => String(x.id) !== btn.dataset.delete)); renderAll(); toast('Antrean dihapus');
  });
  ['qSearch', 'qStatus', 'qDate'].forEach(id => $('#' + id).addEventListener('input', renderQueue));
  $('#qReset').addEventListener('click', () => { $('#qSearch').value = ''; $('#qStatus').value = ''; $('#qDate').value = ''; renderQueue(); });
  $('#callNext').addEventListener('click', () => {
    const q = loadQueue(), next = q.filter(b => b.status === 'Menunggu').sort(sortQ)[0];
    if (!next) { toast('Tidak ada antrean yang menunggu'); return; }
    next.status = 'Sedang Dilayani'; saveQueue(q); renderAll(); toast(`Memanggil ${next.no} - ${next.nama}`);
  });
  $('#clearDone').addEventListener('click', () => {
    const q = loadQueue(), n = q.filter(b => b.status === 'Selesai').length;
    if (!n) { toast('Belum ada antrean yang selesai'); return; }
    if (confirm(`Hapus ${n} antrean berstatus Selesai?`)) { saveQueue(q.filter(b => b.status !== 'Selesai')); renderAll(); toast('Antrean selesai dihapus'); }
  });

  /* ---- layanan ---- */
  function renderServices() {
    const list = SERVICES.slice().sort((a, b) => CATEGORIES.findIndex(c => c.id === a.cat) - CATEGORIES.findIndex(c => c.id === b.cat));
    $('#svcCount').textContent = `${list.length} layanan`;
    $('#adminServices').innerHTML = list.length ? list.map(s => `<tr>
      <td><strong>${esc(s.name)}</strong>${s.popular ? '<span class="badge">Populer</span>' : ''}<small class="table-sub">${esc(s.sub)}</small></td>
      <td>${esc(catName(s.cat))}</td><td>${rupiah(s.price)}</td><td>± ${Number(s.time)} menit</td>
      <td class="row-actions"><button class="btn btn-light btn-sm" type="button" data-edit="${esc(s.id)}"><i class="bx bx-edit"></i> Ubah</button>
        <button class="del" type="button" data-del-svc="${esc(s.id)}">Hapus</button></td></tr>`).join('')
      : '<tr><td colspan="5" class="table-empty">Belum ada layanan. Klik "Tambah Layanan".</td></tr>';
  }
  const dlg = $('#svcDialog'), sform = $('#svcForm'), sf = sform.elements;
  CATEGORIES.forEach(c => sf.kategori.add(new Option(c.name, c.id)));
  const srules = {
    nama: v => v.length < 3 ? 'Nama layanan minimal 3 karakter.' : (v.length > 60 ? 'Maksimal 60 karakter.' : ''),
    kategori: v => v ? '' : 'Pilih kategori layanan.',
    harga: v => /^\d+$/.test(v) && Number(v) >= 1000 ? '' : 'Isi harga dalam rupiah (angka, minimal 1000).',
    durasi: v => /^\d+$/.test(v) && Number(v) >= 5 && Number(v) <= 240 ? '' : 'Durasi 5-240 menit.',
    desc: v => v.length < 10 ? 'Deskripsi minimal 10 karakter.' : ''
  };
  bindBlur(sform, srules);
  function openDialog(s) {
    sform.reset();
    $$('.error', sform).forEach(x => x.textContent = ''); $$('.field', sform).forEach(x => x.classList.remove('invalid'));
    $('#svcTitle').textContent = s ? 'Ubah Layanan' : 'Tambah Layanan';
    sf.svcId.value = s ? s.id : '';
    if (s) { sf.nama.value = s.name; sf.kategori.value = s.cat; sf.sub.value = s.sub || ''; sf.harga.value = s.price; sf.durasi.value = s.time; sf.desc.value = s.desc || ''; sf.populer.checked = !!s.popular; }
    dlg.showModal(); sf.nama.focus();
  }
  $('#addService').addEventListener('click', () => openDialog(null));
  $('#svcCancel').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  sform.addEventListener('submit', e => {
    e.preventDefault();
    const bad = validateForm(sform, srules); if (bad) { bad.focus(); return; }
    const list = loadServices();
    const data = {cat: sf.kategori.value, name: sf.nama.value.trim(), sub: sf.sub.value.trim() || sf.nama.value.trim(),
      price: Number(sf.harga.value), time: Number(sf.durasi.value), desc: sf.desc.value.trim(), popular: sf.populer.checked};
    if (sf.svcId.value) {
      const i = list.findIndex(x => x.id === sf.svcId.value);
      if (i > -1) list[i] = {...list[i], ...data, icon: list[i].cat === data.cat ? list[i].icon : DEFAULT_ICON[data.cat]};
    } else {
      list.push({id: 's' + Date.now().toString(36), icon: DEFAULT_ICON[data.cat] || 'bx-plus-medical', ...data});
    }
    saveServices(list); SERVICES = list; dlg.close(); renderAll(); toast('Layanan disimpan');
  });
  $('#adminServices').addEventListener('click', e => {
    const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del-svc]');
    if (ed) openDialog(getService(ed.dataset.edit));
    if (del) {
      const s = getService(del.dataset.delSvc);
      if (s && confirm(`Hapus layanan "${s.name}"?`)) { SERVICES = loadServices().filter(x => x.id !== s.id); saveServices(SERVICES); renderAll(); toast('Layanan dihapus'); }
    }
  });
  $('#resetServices').addEventListener('click', () => {
    if (confirm('Kembalikan daftar layanan ke data bawaan? Perubahan Anda akan hilang.')) {
      localStorage.removeItem(KEY_SVC); SERVICES = loadServices(); renderAll(); toast('Layanan dikembalikan ke data bawaan');
    }
  });

  /* ---- pengguna ---- */
  function renderUsers() {
    const users = loadUsers().filter(u => u.role === 'user'), q = loadQueue();
    $('#userCount').textContent = `${users.length} pengguna`;
    $('#adminUsers').innerHTML = users.length ? users.map(u => `<tr>
      <td><strong>${esc(u.nama)}</strong></td><td>${esc(u.username)}</td><td>${esc(u.telp)}</td>
      <td>${q.filter(b => b.userId === u.id).length}</td><td>${esc(fmtDate(u.dibuat))}</td>
      <td><button class="del" type="button" data-del-user="${esc(u.id)}">Hapus</button></td></tr>`).join('')
      : '<tr><td colspan="6" class="table-empty">Belum ada pengguna yang mendaftar.</td></tr>';
  }
  $('#adminUsers').addEventListener('click', e => {
    const btn = e.target.closest('[data-del-user]'); if (!btn) return;
    const u = loadUsers().find(x => x.id === btn.dataset.delUser && x.role === 'user');
    if (!u || !confirm(`Hapus akun ${u.nama}? Riwayat antreannya ikut dihapus.`)) return;
    saveUsers(loadUsers().filter(x => x.id !== u.id)); saveQueue(loadQueue().filter(b => b.userId !== u.id)); renderAll(); toast('Akun dihapus');
  });

  /* ---- tab ---- */
  const tabs = $$('.admin-tab'), panels = $$('.admin-panel');
  function showTab(name, push) {
    if (!panels.some(p => p.id === 'panel-' + name)) name = 'antrean';
    tabs.forEach(t => { const on = t.dataset.tab === name; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); });
    panels.forEach(p => p.hidden = p.id !== 'panel-' + name);
    if (push) history.replaceState(null, '', '#' + name);
  }
  tabs.forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab, true)));
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1), false));

  function renderAll() { renderStats(); renderQueue(); renderServices(); renderUsers(); }
  window.addEventListener('storage', e => { if ([KEY, KEY_SVC, KEY_USERS].includes(e.key)) { SERVICES = loadServices(); renderAll(); } });
  showTab(location.hash.slice(1), false); renderAll();
})();

/* ====== Beranda: detail kartu (hover/focus di desktop, tap di perangkat sentuh) ====== */
(function initHomeCards() {
  $$('.card-more, .step-more').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.benefit-card, .flow-steps li');
      const expanded = item.classList.toggle('is-expanded');
      button.setAttribute('aria-expanded', String(expanded));
      if (button.classList.contains('card-more')) {
        button.innerHTML = expanded ? 'Tutup detail <i class="bx bx-chevron-up"></i>' : 'Lihat detail <i class="bx bx-chevron-down"></i>';
      } else button.textContent = expanded ? 'Tutup' : 'Detail';
    });
  });
})();
