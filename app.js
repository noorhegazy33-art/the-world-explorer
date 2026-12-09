/* ============================================================
   الجزء 1 من 3: الإعدادات العامة والصوت وفيديو المعلم
   ============================================================ */

const $ = id => document.getElementById(id);

let currentLang = localStorage.getItem('lang') || 'ar';
let userName = localStorage.getItem('name') || '';
let selectedCountry = null;
let hovered = null;
let countryFeatures = [];
let activeType = 'all';
const labelEls = [];

// أنواع الأماكن: الأيقونة ولون الدبوس
const TYPE_META = {
  history: { icon: '🏛️', color: '#ffc400' },
  modern:  { icon: '🏙️', color: '#4fc3f7' },
  nature:  { icon: '🏞️', color: '#66bb6a' }
};
const lmType = lm => (TYPE_META[lm.type] ? lm.type : 'history');

const langInfo = () => LANGS.find(l => l.code === currentLang) || LANGS[0];
const t = key => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
const pick = obj => obj[currentLang] || obj.en;
const countryName = p => p[langInfo().nameField] || p.NAME_EN || p.NAME;
const isSmall = () => window.innerWidth < 600;

/* ---------------- الصوت ---------------- */
let voicesList = [];
let speakToken = 0;

function voicesFor(lang) {
  return voicesList.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(lang));
}

// اختيار أحسن صوت متاح (أو الصوت اللي اختاره المستخدم)
function bestVoice(lang) {
  const list = voicesFor(lang);
  const saved = localStorage.getItem('voice-' + lang);
  const savedVoice = list.find(v => v.voiceURI === saved);
  if (savedVoice) return savedVoice;
  const score = v => {
    const n = v.name.toLowerCase();
    let s = 0;
    if (n.includes('natural')) s += 4;
    if (n.includes('online')) s += 2;
    if (n.includes('google')) s += 3;
    if (!v.localService) s += 1;
    return s;
  };
  return list.sort((a, b) => score(b) - score(a))[0] || null;
}

function fillVoiceSelect() {
  const sel = $('voice-select');
  if (!sel) return;
  sel.innerHTML = '';
  voicesFor(currentLang).forEach(v => {
    const o = document.createElement('option');
    o.value = v.voiceURI;
    o.textContent = v.name;
    sel.appendChild(o);
  });
  const best = bestVoice(currentLang);
  if (best) sel.value = best.voiceURI;
}

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voicesList = speechSynthesis.getVoices();
  fillVoiceSelect();
}

if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

// onEnd: لما الكلام كله يخلص | onProgress(0..1): كل ما جملة جديدة تبدأ
function speak(text, onEnd, onProgress) {
  if (!('speechSynthesis' in window)) { if (onEnd) onEnd(); return; }
  speechSynthesis.cancel();
  const token = ++speakToken;
  const voice = bestVoice(currentLang);
  const chunks = text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?؟])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  if (!chunks.length) { if (onEnd) onEnd(); return; }

  setTimeout(() => {
    if (token !== speakToken) return;
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = voice ? voice.lang : langInfo().speech;
      if (voice) u.voice = voice;
      u.rate = currentLang === 'ar' ? 0.9 : 0.95;
      u.pitch = 1;
      u.onstart = () => {
        if (token === speakToken && onProgress) onProgress(i / chunks.length);
      };
      if (i === chunks.length - 1) {
        u.onend = () => {
          if (token !== speakToken) return;
          if (onProgress) onProgress(1);
          if (onEnd) onEnd();
        };
      }
      speechSynthesis.speak(u);
    });
  }, 120);
}

function stopSpeaking() {
  speakToken++;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/* ---------------- فيديو المعلم ---------------- */
const imgCache = {};
let mediaToken = 0;
let slides = [];

// بيجيب صور المعلم من Wikimedia Commons (أو من lm.images لو انت حاططها بنفسك)
async function fetchImages(lm) {
  if (lm.images && lm.images.length) return lm.images;
  const q = lm.wiki || lm.name.en;
  if (imgCache[q]) return imgCache[q];
  try {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search'
      + '&gsrnamespace=6&gsrlimit=15&prop=imageinfo&iiprop=url|mime&iiurlwidth=1000'
      + '&format=json&origin=*&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap');
    const data = await (await fetch(url)).json();
    const pages = Object.values((data.query && data.query.pages) || {})
      .sort((a, b) => a.index - b.index);
    const urls = pages
      .map(p => p.imageinfo && p.imageinfo[0])
      .filter(i => i && i.mime === 'image/jpeg')
      .map(i => i.thumburl || i.url)
      .slice(0, 6);
    imgCache[q] = urls;
    return urls;
  } catch (e) {
    return [];
  }
}

function closeVideo() {
  mediaToken++;
  slides = [];
  $('video-box').classList.add('hidden');
  $('video-stage').innerHTML = '';
  $('video-progress').firstElementChild.style.width = '0%';
}

async function startVideo(lm, text) {
  const token = ++mediaToken;
  const stage = $('video-stage');
  stage.innerHTML = '';
  slides = [];
  $('video-progress').firstElementChild.style.width = '0%';
  $('video-caption').textContent = TYPE_META[lmType(lm)].icon + ' ' + pick(lm.name);
  $('video-box').classList.remove('hidden');

  // لو المعلم له فيديو جاهز
  if (lm.video) {
    const v = document.createElement('video');
    v.src = lm.video;
    v.muted = true;
    v.loop = true;
    v.autoplay = true;
    v.playsInline = true;
    stage.appendChild(v);
    return;
  }

  const fb = document.createElement('div');
  fb.className = 'video-fallback';
  fb.textContent = TYPE_META[lmType(lm)].icon;
  stage.appendChild(fb);

  const urls = await fetchImages(lm);
  if (token !== mediaToken || !urls.length) return;

  // مدة تقريبية للصورة الواحدة حسب طول الكلام (للحركة بس)
  const total = text.length * (currentLang === 'ar' ? 75 : 65);
  const perSlide = Math.max(4000, total / urls.length);

  stage.innerHTML = '';
  slides = urls.map(u => {
    const img = document.createElement('img');
    img.src = u;
    img.alt = '';
    img.style.setProperty('--dur', (perSlide * 1.3 / 1000) + 's');
    stage.appendChild(img);
    return img;
  });
  showSlide(0);
}

function showSlide(i) {
  slides.forEach((s, k) => s.classList.toggle('active', k === i));
}

// بتتنادى مع تقدم الكلام: بتحرك شريط التقدم وتبدل الصورة
function onSpeechProgress(f) {
  $('video-progress').firstElementChild.style.width = Math.round(f * 100) + '%';
  if (slides.length) showSlide(Math.min(slides.length - 1, Math.floor(f * slides.length)));
}

/* ======================== نهاية الجزء 1 من 3 ======================== */
/* ============================================================
   الجزء 2 من 3: الكرة الأرضية واختيار الدولة والمعالم
   ============================================================ */

/* ---------------- الكرة الأرضية ---------------- */
// لو مكتبة الكرة ماتحمّلتش، الواجهة تفضل شغالة والخطأ يظهر على الشاشة
function globeStub() {
  const p = new Proxy(function () {}, {
    get: (t, k) => k === 'controls' ? () => ({})
      : k === 'renderer' ? () => ({ setPixelRatio() {} })
      : () => p,
    apply: () => p
  });
  return p;
}
if (typeof Globe !== 'function' && window.showErr) {
  showErr('مكتبة الكرة globe.gl ماتحمّلتش (الإنترنت أو الموقع محجوب).');
}

const globe = (typeof Globe === 'function' ? Globe()(document.getElementById('globe')) : globeStub())
  .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
  .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
  .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
  // أسماء الدول
  .htmlLat(d => d.lat)
  .htmlLng(d => d.lng)
  .htmlAltitude(0.01)
  .htmlElement(d => {
    const el = document.createElement('div');
    el.className = 'country-label';
    el.textContent = countryName(d.props);
    labelEls.push({ el, props: d.props });
    return el;
  })
  // دبابيس المعالم (اللون حسب النوع)
  .pointLat('lat')
  .pointLng('lng')
  .pointColor(d => TYPE_META[lmType(d)].color)
  .pointAltitude(0.03)
  .pointRadius(0.35)
  .pointLabel(d => TYPE_META[lmType(d)].icon + ' <b>' + pick(d.name) + '</b>')
  .onPointClick(d => openLandmark(d));

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.5;

// كل المعالم كدبابيس
globe.pointsData(
  Object.entries(LANDMARKS).flatMap(([code, list]) => list.map(lm => ({ ...lm, code })))
);

// حساب مركز الدولة (أكبر قطعة أرض فيها)
function getCenter(geom) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  let best = null, bestArea = -1;
  polys.forEach(p => {
    let minX = 180, maxX = -180, minY = 90, maxY = -90;
    p[0].forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
    const area = (maxX - minX) * (maxY - minY);
    if (area > bestArea) {
      bestArea = area;
      best = { lng: (minX + maxX) / 2, lat: (minY + maxY) / 2 };
    }
  });
  return best;
}

const capColor = d =>
  d === selectedCountry ? 'rgba(255, 196, 0, 0.5)'
  : d === hovered ? 'rgba(255, 196, 0, 0.35)'
  : 'rgba(255, 255, 255, 0.05)';

function refreshColors() {
  globe.polygonCapColor(d => capColor(d));
}

fetch('https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
  .then(res => res.json())
  .then(data => {
    countryFeatures = data.features.filter(f => f.properties.ADM0_A3 !== 'ATA');
    countryFeatures.forEach(f => { f._center = getCenter(f.geometry); });

    globe
      .polygonsData(countryFeatures)
      .polygonCapColor(d => capColor(d))
      .polygonSideColor(() => 'rgba(0, 0, 0, 0)')
      .polygonStrokeColor(() => 'rgba(255, 255, 255, 0.4)')
      .polygonLabel(({ properties }) => '<b style="font-size:16px">' + countryName(properties) + '</b>')
      .onPolygonHover(polygon => { hovered = polygon; refreshColors(); })
      .onPolygonClick(polygon => selectCountry(polygon));

    globe.htmlElementsData(
      countryFeatures.map(f => ({ lat: f._center.lat, lng: f._center.lng, props: f.properties }))
    );
  })
  .catch(err => { if (window.showErr) showErr('تعذر تحميل خريطة الدول: ' + err.message); });

/* ---------------- اختيار دولة ومعلم ---------------- */
function selectCountry(feature, speakName = true) {
  if (selectedCountry !== feature) activeType = 'all';
  selectedCountry = feature;
  refreshColors();
  globe.controls().autoRotate = false;
  globe.pointOfView(
    { lat: feature._center.lat, lng: feature._center.lng, altitude: isSmall() ? 2.2 : 1.4 },
    1000
  );
  renderInfo(feature);
  $('info').classList.remove('hidden');
  if (speakName) { closeVideo(); speak(countryName(feature.properties)); }
}

function openLandmark(lm) {
  const feature = countryFeatures.find(f => f.properties.ADM0_A3 === lm.code);
  if (feature) selectCountry(feature, false);
  globe.pointOfView({ lat: lm.lat, lng: lm.lng, altitude: 0.5 }, 1200);

  const text = pick(lm.name) + '. ' + pick(lm.desc);
  startVideo(lm, text);
  speak(text, () => setTimeout(closeVideo, 600), onSpeechProgress);
}

function renderInfo(feature) {
  const code = feature.properties.ADM0_A3;
  $('country-name').textContent = countryName(feature.properties);
  $('lm-title').textContent = t('landmarks');
  $('stop-btn').textContent = t('stop');

  const list = $('lm-list');
  const filterBox = $('type-filter');
  list.innerHTML = '';
  filterBox.innerHTML = '';
  const all = LANDMARKS[code] || [];

  if (!all.length) {
    const p = document.createElement('p');
    p.className = 'none';
    p.textContent = t('none');
    list.appendChild(p);
    return;
  }

  // أزرار الفلترة (بتظهر لو في الدولة أكتر من نوع)
  const types = Object.keys(TYPE_META).filter(tp => all.some(l => lmType(l) === tp));
  if (activeType !== 'all' && !types.includes(activeType)) activeType = 'all';

  if (types.length > 1) {
    ['all', ...types].forEach(tp => {
      const b = document.createElement('button');
      b.className = 'chip' + (activeType === tp ? ' active' : '');
      b.textContent = tp === 'all' ? t('typeAll') : TYPE_META[tp].icon + ' ' + t('type_' + tp);
      b.onclick = () => { activeType = tp; renderInfo(feature); };
      filterBox.appendChild(b);
    });
  } else {
    activeType = 'all';
  }

  const items = activeType === 'all' ? all : all.filter(l => lmType(l) === activeType);

  items.forEach(lm => {
    const card = document.createElement('div');
    card.className = 'lm-card';
    const h = document.createElement('h4');
    h.textContent = TYPE_META[lmType(lm)].icon + ' ' + pick(lm.name);
    const p = document.createElement('p');
    p.textContent = pick(lm.desc);
    const s = document.createElement('span');
    s.textContent = t('listen');
    card.append(h, p, s);
    card.onclick = () => openLandmark({ ...lm, code });
    list.appendChild(card);
  });
}

/* ======================== نهاية الجزء 2 من 3 ======================== */
/* ============================================================
   الجزء 3 من 3: اللغة والواجهة والأحداث والتشغيل
   ============================================================ */

/* ---------------- اللغة والواجهة ---------------- */
function applyUI() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  $('w-title').textContent = t('title');
  $('w-choose').textContent = t('choose');
  $('name-input').placeholder = t('namePlaceholder');
  $('start-btn').textContent = t('start');
  $('hint').textContent = t('hint');
  $('s-title').textContent = t('settings');
  $('s-lang-label').textContent = t('language');
  $('s-name-label').textContent = t('yourName');
  $('s-close').textContent = t('close');
  $('s-voice-label').textContent = t('voice');
  $('voice-test').textContent = t('testVoice');
  fillVoiceSelect();

  // تحديث أسماء الدول على الكرة
  labelEls.forEach(({ el, props }) => { el.textContent = countryName(props); });

  // تحديث اللوحة المفتوحة
  if (selectedCountry) renderInfo(selectedCountry);

  // تمييز الزر النشط
  document.querySelectorAll('#lang-buttons button').forEach(b => {
    b.classList.toggle('active', b.dataset.code === currentLang);
  });
  $('lang-select').value = currentLang;
}

function setLang(code) {
  currentLang = code;
  localStorage.setItem('lang', code);
  applyUI();
}

// أزرار اللغات في شاشة الترحيب + قايمة الإعدادات
LANGS.forEach(l => {
  const b = document.createElement('button');
  b.textContent = l.label;
  b.dataset.code = l.code;
  b.onclick = () => setLang(l.code);
  $('lang-buttons').appendChild(b);

  const o = document.createElement('option');
  o.value = l.code;
  o.textContent = l.label;
  $('lang-select').appendChild(o);
});

/* ---------------- الأحداث ---------------- */
function startJourney() {
  const name = $('name-input').value.trim();
  if (!name) {
    $('name-input').focus();
    $('name-input').placeholder = t('enterName');
    return;
  }
  userName = name;
  localStorage.setItem('name', name);
  $('name-edit').value = name;
  $('welcome').classList.add('hidden');
  $('hint').classList.remove('hidden');
  speak(t('greet').replace('{name}', userName));
}

$('start-btn').onclick = startJourney;
$('name-input').addEventListener('keydown', e => { if (e.key === 'Enter') startJourney(); });

$('settings-btn').onclick = () => $('settings').classList.toggle('hidden');
$('s-close').onclick = () => $('settings').classList.add('hidden');
$('lang-select').onchange = e => setLang(e.target.value);
$('voice-select').onchange = e => localStorage.setItem('voice-' + currentLang, e.target.value);
$('voice-test').onclick = () => speak(t('greet').replace('{name}', userName || ''));
$('name-edit').onchange = e => {
  const v = e.target.value.trim();
  if (v) { userName = v; localStorage.setItem('name', v); }
};

$('info-close').onclick = () => {
  $('info').classList.add('hidden');
  stopSpeaking();
  closeVideo();
  selectedCountry = null;
  refreshColors();
};
$('stop-btn').onclick = () => { stopSpeaking(); closeVideo(); };
$('video-close').onclick = () => { stopSpeaking(); closeVideo(); };

/* ---------------- التجاوب مع الشاشات ---------------- */
function resizeGlobe() {
  globe.width(window.innerWidth).height(window.innerHeight);
}
window.addEventListener('resize', resizeGlobe);
window.addEventListener('orientationchange', () => setTimeout(resizeGlobe, 250));
globe.renderer().setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
resizeGlobe();

/* ---------------- تشغيل أولي ---------------- */
$('name-input').value = userName;
$('name-edit').value = userName;
applyUI();

/* ======================== نهاية الجزء 3 من 3 ======================== */