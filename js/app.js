import { PRESETS, render } from './filters.js';
import { removeBackground } from './ai.js';

const $ = id => document.getElementById(id);
const photos = [];
let current;

async function add(files) {
  let failed = 0;
  for (const f of files) {
    try {
      const img = await createImageBitmap(f);
      const p = {img, name: f.name.replace(/\.\w+$/, ''), set: {...PRESETS['Asli']}};
      const pin = document.createElement('button');
      pin.className = 'pin';
      pin.setAttribute('aria-label', 'Edit ' + f.name);
      p.thumb = document.createElement('canvas');
      pin.append(p.thumb);
      pin.onclick = () => open(p);
      render(p, p.thumb, 500);
      photos.push(p);
      $('grid').append(pin);
      $('empty').hidden = true;
    } catch { failed++; }
  }
  if (failed) alert(failed + ' file tidak bisa dibuka. Coba format JPG, PNG, atau WebP.');
}

function sync() {
  $('bg').textContent = current.original ? 'Kembalikan background' : 'Hapus background';
  for (const k of ['b','c','s']) $(k).value = current.set[k];
  for (const el of $('presets').children) {
    const v = PRESETS[el.textContent];
    el.classList.toggle('on', Object.keys(v).every(k => v[k] === current.set[k]));
  }
}
function update() { render(current, $('view'), 1200); render(current, current.thumb, 500); sync(); }
function open(p) { current = p; $('status').textContent = ''; update(); $('editor').showModal(); }

for (const name in PRESETS) {
  const el = document.createElement('button');
  el.textContent = name;
  el.onclick = () => { current.set = {...PRESETS[name]}; update(); };
  $('presets').append(el);
}
for (const k of ['b','c','s'])
  $(k).onchange = e => { current.set[k] = +e.target.value; update(); };

$('all').onclick = () => {
  for (const p of photos) { p.set = {...current.set}; render(p, p.thumb, 500); }
  $('all').textContent = 'Sudah diterapkan';
  setTimeout(() => $('all').textContent = 'Terapkan ke semua', 1500);
};
$('save').onclick = () => {
  const out = document.createElement('canvas');
  const name = current.name;
  const cut = Boolean(current.original);
  render(current, out, 4096);
  out.toBlob(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + (cut ? '-edit.png' : '-edit.jpg');
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, cut ? 'image/png' : 'image/jpeg', .92);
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
    render(p, p.thumb, 500);
    if (current === p) { update(); $('status').textContent = ''; }
  } catch (e) {
    console.error(e);
    $('status').textContent = 'Gagal menghapus background. Cek internet atau coba foto yang lebih kecil.';
  } finally {
    $('bg').disabled = false;
  }
};
