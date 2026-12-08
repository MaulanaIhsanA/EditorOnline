const P = (o) => ({b:100,c:100,s:100,auto:false,warm:0,fade:0,grain:0,vig:0,green:0,curve:0,red:0,sharp:0,bloom:0,shadow:0,high:0,stamp:false, ...o});
// Racikan sendiri, bukan simulasi resmi kamera mana pun
export const GROUPS = {};
export const PRESETS = {};
[
  ['Dasar','Asli',{}],
  ['Dasar','Otomatis',{auto:true,s:108}],
  ['Dasar','Cerah',{auto:true,b:112,s:118}],
  ['Dasar','Jernih',{auto:true,sharp:70,c:108}],
  ['Dasar','Lembut',{b:108,c:88,fade:14}],
  ['Dasar','Pekat',{c:118,s:122}],
  ['Dasar','Angkat bayangan',{shadow:45,high:-15}],
  ['Dasar','Redam terang',{high:-40,c:105}],
  ['Rangefinder','Rangefinder',{auto:true,curve:75,c:108,s:72,red:45,warm:5,vig:48,sharp:60,grain:12}],
  ['Rangefinder','RF Klasik',{auto:true,curve:55,s:85,red:30,warm:8,vig:35}],
  ['Rangefinder','RF Jalanan',{auto:true,curve:90,s:65,red:40,vig:55,sharp:80,grain:22}],
  ['Rangefinder','RF Senja',{curve:60,warm:22,s:90,red:35,vig:40}],
  ['Rangefinder','RF Pagi',{curve:35,warm:-8,s:82,shadow:20,vig:22}],
  ['Rangefinder','RF Merah',{curve:60,s:45,red:90,vig:40}],
  ['Rangefinder','RF Lembut',{curve:30,s:80,fade:20,bloom:30,vig:25}],
  ['Rangefinder','RF Kontras',{auto:true,curve:100,c:112,s:78,vig:45,sharp:70}],
  ['Rangefinder','RF Vintage',{curve:45,s:68,warm:16,fade:26,grain:24,vig:38}],
  ['Rangefinder','RF Dingin',{curve:70,s:70,warm:-16,green:4,vig:42}],
  ['Rangefinder','RF Potret',{curve:35,s:88,warm:10,shadow:18,vig:30,bloom:15}],
  ['Rangefinder','RF Malam',{curve:65,b:108,shadow:25,warm:-10,bloom:35,grain:30,vig:50}],
  ['Film','Film hijau',{auto:true,c:106,s:92,warm:-6,green:12,fade:10,grain:18}],
  ['Film','Slide pekat',{auto:true,c:118,s:130,vig:20,grain:8}],
  ['Film','Negatif hangat',{warm:14,fade:16,grain:20,shadow:15}],
  ['Film','Negatif pastel',{b:108,c:86,s:85,fade:24,grain:14}],
  ['Film','Hangat 90an',{b:104,s:112,warm:24,fade:18,grain:28,vig:18}],
  ['Film','Emas sore',{warm:28,green:6,s:115,curve:25}],
  ['Film','Bioskop malam',{warm:-18,bloom:40,grain:32,shadow:15}],
  ['Film','Kedaluwarsa',{green:14,warm:8,fade:34,grain:40,vig:30}],
  ['Film','Chrome klasik',{curve:40,s:70,c:108,fade:6}],
  ['Film','Hutan',{green:10,warm:-8,s:90,curve:35}],
  ['Digicam','Digicam flash',{auto:true,b:112,c:112,s:118,warm:-8,fade:6,sharp:90,bloom:45,grain:16,vig:22,stamp:true}],
  ['Digicam','Digicam 2000an',{b:106,s:122,warm:10,green:4,fade:12,sharp:70,bloom:25,grain:24,stamp:true}],
  ['Digicam','Digicam biru',{b:108,warm:-22,s:112,sharp:80,grain:20,stamp:true}],
  ['Digicam','Digicam pink',{b:110,warm:8,green:-10,fade:14,bloom:40,sharp:60,stamp:true}],
  ['Digicam','Pesta malam',{b:114,c:122,vig:55,sharp:80,grain:30,stamp:true}],
  ['Digicam','Saku perak',{b:108,c:95,s:88,warm:-6,bloom:30,sharp:90,grain:12,stamp:true}],
  ['Digicam','HP jadul',{b:106,c:92,s:78,warm:-10,green:8,fade:22,grain:45}],
  ['Digicam','Webcam lawas',{c:90,s:70,green:10,fade:20,grain:55,sharp:100}],
  ['Hitam putih','Mono klasik',{auto:true,s:0,curve:80,sharp:50,c:112,vig:30,grain:32}],
  ['Hitam putih','Mono lembut',{s:0,c:90,fade:20,shadow:20}],
  ['Hitam putih','Mono pekat',{auto:true,s:0,c:135,curve:60,vig:40}],
  ['Hitam putih','Mono koran',{s:0,c:120,fade:18,grain:60}],
  ['Hitam putih','Mono terang',{s:0,b:118,high:-10,c:95}],
  ['Hitam putih','Mono gelap',{s:0,b:88,curve:70,vig:60}],
  ['Hitam putih','Mono perak',{s:0,curve:40,sharp:80,bloom:20}],
  ['Hitam putih','Mono lawas',{s:0,fade:38,grain:36,vig:35}],
  ['Sinema','Sinema teduh',{curve:45,warm:-14,green:6,s:86,vig:30}],
  ['Sinema','Sinema gurun',{warm:26,s:82,curve:40,high:-15}],
  ['Sinema','Neon kota',{s:135,warm:-14,green:-12,bloom:50,curve:35}],
  ['Sinema','Drama',{curve:95,s:78,vig:55,sharp:60}],
  ['Sinema','Mimpi',{b:108,fade:22,bloom:70}],
  ['Sinema','Musim gugur',{warm:30,green:-6,s:108,curve:30,vig:20}],
  ['Sinema','Laut',{warm:-24,green:8,s:112,curve:20}],
  ['Sinema','Sakura',{b:108,warm:6,green:-12,fade:18,bloom:30}],
].forEach(([group, name, o]) => {
  PRESETS[name] = P(o);
  (GROUPS[group] ??= []).push(name);
});

// Piksel diolah manual agar hasilnya sama di semua browser (termasuk Safari)
export function render(p, canvas, maxSide) {
  const k = Math.min(1, maxSide / Math.max(p.img.width, p.img.height));
  const w = canvas.width = Math.max(1, Math.round(p.img.width * k));
  const h = canvas.height = Math.max(1, Math.round(p.img.height * k));
  const {b, c, s, auto, warm, fade, grain, vig, green, curve, red, sharp, bloom, stamp, shadow, high} = p.set;
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(p.img, 0, 0, w, h);
  if (bloom) {
    // Pendar lampu: salinan kecil yang buram ditumpuk dengan mode screen
    const soft = document.createElement('canvas');
    soft.width = Math.max(1, w >> 5);
    soft.height = Math.max(1, h >> 5);
    soft.getContext('2d').drawImage(canvas, 0, 0, soft.width, soft.height);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = bloom / 200;
    ctx.drawImage(soft, 0, 0, w, h);
    ctx.restore();
  }
  const data = ctx.getImageData(0, 0, w, h), d = data.data;
  let lo = 0, range = 255;
  if (auto) {
    // Auto level: regangkan rentang terang-gelap, abaikan 0,5% ekstrem
    const hist = new Array(256).fill(0);
    for (let i = 0; i < d.length; i += 4)
      if (d[i+3] > 200) hist[Math.round(.299*d[i] + .587*d[i+1] + .114*d[i+2])]++;
    const cut = hist.reduce((x, y) => x + y, 0) * .005;
    let hi = 255, n = 0;
    while (lo < 255 && (n += hist[lo]) <= cut) lo++;
    n = 0;
    while (hi > 0 && (n += hist[hi]) <= cut) hi--;
    if (hi - lo > 30) range = hi - lo; else lo = 0;
  }
  const tone = new Float32Array(256);
  for (let v = 0; v < 256; v++) {
    const t = ((v - lo) * 255 / range * b/100 - 128) * c/100 + 128;
    const u = Math.min(1, Math.max(0, t / 255));
    tone[v] = t + (u*u*(3 - 2*u) - u) * 255 * curve/100 + shadow * (1-u) * (1-u) + high * u * u;
  }
  // Grain pakai angka acak berbenih tetap agar tidak berubah tiap render
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - .5;
  const cell = Math.max(1, Math.round(Math.max(w, h) / 1400));
  const gw = Math.ceil(w / cell);
  const noise = Float32Array.from({length: gw * Math.ceil(h / cell)}, rand);
  const lift = fade * .6, keep = 1 - lift / 255;
  for (let i = 0, n = 0; i < d.length; i += 4, n++) {
    const px = n % w, py = (n / w) | 0;
    const r = tone[d[i]], g = tone[d[i+1]], bl = tone[d[i+2]];
    const l = .299*r + .587*g + .114*bl;
    const dx = px / w - .5, dy = py / h - .5;
    const shade = 1 - vig / 100 * (dx*dx + dy*dy) * 1.6;
    const gr = noise[((py / cell) | 0) * gw + ((px / cell) | 0)] * grain;
    const mono = s === 0 ? 0 : 1;
    // Pertahankan warna merah agar tetap pekat
    const sat = (s + (r > g * 1.25 && r > bl * 1.25 ? red : 0)) / 100;
    d[i]   = ((l + (r - l) * sat + warm * mono) * keep + lift) * shade + gr;
    d[i+1] = ((l + (g - l) * sat + green * mono) * keep + lift) * shade + gr;
    d[i+2] = ((l + (bl - l) * sat - warm * mono) * keep + lift) * shade + gr;
  }
  if (sharp) {
    const src = d.slice(), row = w * 4, k = sharp / 400;
    for (let y = 1; y < h - 1; y++)
      for (let i = y * row + 4; i < (y + 1) * row - 4; i++) {
        if (i % 4 === 3) continue;
        d[i] = src[i] + k * (4 * src[i] - src[i-4] - src[i+4] - src[i-row] - src[i+row]);
      }
  }
  ctx.putImageData(data, 0, 0);
  if (stamp && p.date) {
    const t = new Date(p.date), two = n => String(n).padStart(2, '0');
    const size = Math.round(Math.min(w, h) * .045);
    ctx.font = `bold ${size}px monospace`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ff9a2e';
    ctx.fillText(`'${two(t.getFullYear() % 100)} ${two(t.getMonth() + 1)} ${two(t.getDate())}`, w - size, h - size);
  }
}
