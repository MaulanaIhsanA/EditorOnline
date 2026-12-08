import { PRESETS, GROUPS, render } from './filters.js';
import { readMeta } from './meta.js';
import { removeBackground } from './ai.js';

const $ = id => document.getElementById(id);
const photos = [];
let current;

async function add(files) {
  let failed = 0;
  for (const f of files) {
    try {
      const img = await createImageBitmap(f);
      const meta = await readMeta(f);
      const p = {img, date: meta.date, meta, name: f.name.replace(/\.\w+$/, ''), set: {...PRESETS['Asli']}};
      const pin = document.createElement('button');
      pin.className = 'pin';
      pin.setAttribute('aria-label', 'Edit ' + f.name);
      pin.dataset.name = f.name.toLowerCase();
      p.thumb = document.createElement('canvas');
      pin.append(p.thumb);
      pin.onclick = () => open(p);
      render(p, p.thumb, 900);
      photos.push(p);
      $('grid').append(pin);
      $('empty').hidden = true;
    } catch (e) { console.error(e); failed++; }
  }
  if (failed) alert(failed + ' file tidak bisa dibuka. Coba format JPG, PNG, atau WebP.');
}

function showInfo() {
  const { date, camera, lat, lon } = current.meta;
  const text = [date && new Date(date).toLocaleDateString('id-ID', {dateStyle: 'medium'}), camera].filter(Boolean).join(' · ');
  const hasGps = Number.isFinite(lat) && Number.isFinite(lon);
  $('info').textContent = text || (hasGps ? '' : 'Foto ini tidak punya info tanggal atau lokasi.');
  $('map').hidden = !hasGps;
  if (hasGps) $('map').href = `https://www.google.com/maps?q=${lat},${lon}`;
}
function sync() {
  $('bg').textContent = current.original ? 'Kembalikan background' : 'Hapus background';
  for (const k of ['b','c','s','shadow','high','warm','fade','grain','vig']) $(k).value = current.set[k];
  for (const el of $('presets').children) {
    const v = PRESETS[el.dataset.name];
    el.classList.toggle('on', Object.keys(v).every(k => v[k] === current.set[k]));
  }
}
function update() { render(current, $('view'), 2400); render(current, current.thumb, 900); sync(); }
let group = 'Dasar';
function showGroup(name) {
  group = name;
  for (const t of $('tabs').children) t.classList.toggle('on', t.textContent === name);
  const manual = name === 'Atur';
  $('sliders').hidden = !manual;
  $('presets').hidden = manual;
  for (const el of $('presets').children) el.hidden = !GROUPS[name]?.includes(el.dataset.name);
  $('presets').scrollLeft = 0;
  if (!manual) previews();
}
function previews() {
  const small = document.createElement('canvas');
  const k = 160 / Math.max(current.img.width, current.img.height);
  small.width = Math.max(1, current.img.width * k);
  small.height = Math.max(1, current.img.height * k);
  small.getContext('2d').drawImage(current.img, 0, 0, small.width, small.height);
  for (const el of $('presets').children)
    if (!el.hidden) render({img: small, set: PRESETS[el.dataset.name]}, el.firstChild, 160);
}
function open(p) { current = p; showInfo(); showGroup(group); $('status').textContent = ''; update(); $('editor').showModal(); }

for (const name in PRESETS) {
  const el = document.createElement('button');
  el.dataset.name = name;
  el.append(document.createElement('canvas'), name);
  el.onclick = () => { current.set = {...PRESETS[name]}; update(); };
  $('presets').append(el);
}
for (const k of ['b','c','s','shadow','high','warm','fade','grain','vig'])
  $(k).onchange = e => { current.set[k] = +e.target.value; update(); };

$('all').onclick = () => {
  for (const p of photos) { p.set = {...current.set}; render(p, p.thumb, 900); }
  $('all').textContent = 'Sudah diterapkan';
  setTimeout(() => $('all').textContent = 'Terapkan ke semua', 1500);
};
$('save').onclick = () => {
  const out = document.createElement('canvas');
  const name = current.name;
  const cut = Boolean(current.original);
  const { width, height } = current.img;
  const safe = Math.sqrt(16e6 / (width * height));
  render(current, out, Math.max(width, height) * Math.min(1, safe));
  out.toBlob(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + (cut ? '-edit.png' : '-edit.jpg');
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, cut ? 'image/png' : 'image/jpeg', .97);
};
$('close').onclick = () => $('editor').close();
$('file').onchange = e => { add([...e.target.files]); e.target.value = ''; };
addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('drag'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('drag'); });
addEventListener('drop', e => {
  e.preventDefault();
  document.body.classList.remove('drag');
  add([...e.dataTransfer.files]);
});

$('bg').onclick = async () => {
  const p = current;
  if (p.original) {
    p.img = p.original;
    p.original = null;
    return update();
  }
  $('bg').disabled = true;
  $('status').textContent = 'Memproses. Pertama kali agak lama karena model diunduh.';
  try {
    const result = await removeBackground(p.img);
    p.original = p.img;
    p.img = result;
    render(p, p.thumb, 900);
    if (current === p) { update(); $('status').textContent = ''; }
  } catch (e) {
    console.error(e);
    $('status').textContent = 'Gagal menghapus background. Cek internet atau coba foto yang lebih kecil.';
  } finally {
    $('bg').disabled = false;
  }
};

$('search').oninput = e => {
  const q = e.target.value.toLowerCase();
  for (const pin of $('grid').children) pin.hidden = !pin.dataset.name.includes(q);
};

for (const name of [...Object.keys(GROUPS), 'Atur']) {
  const t = document.createElement('button');
  t.textContent = name;
  t.onclick = () => showGroup(name);
  $('tabs').append(t);
}
// Tahan foto untuk membandingkan dengan aslinya
$('view').onpointerdown = () => render({...current, set: PRESETS['Asli']}, $('view'), 1600);
$('view').onpointerup = $('view').onpointerleave = $('view').onpointercancel = e => {
  if (e.type === 'pointerup' || e.buttons) render(current, $('view'), 2400);
};
$('view').oncontextmenu = e => e.preventDefault();
