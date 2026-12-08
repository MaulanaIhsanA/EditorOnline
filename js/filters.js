const P = (o) => ({b:100,c:100,s:100,auto:false,warm:0,fade:0,grain:0,vig:0,green:0,curve:0,red:0,sharp:0,bloom:0,stamp:false, ...o});
// Racikan sendiri yang terinspirasi karakter kamera, bukan simulasi resmi
export const PRESETS = {
  'Asli': P(),
  'Otomatis': P({s:108,auto:true}),
  'Film hijau': P({c:106,s:92,warm:-6,green:12,fade:10,grain:18,auto:true}),
  'Slide pekat': P({c:118,s:130,vig:20,grain:8,auto:true}),
  'Rangefinder': P({curve:75,c:108,s:72,red:45,warm:5,vig:48,sharp:60,grain:12,auto:true}),
  'Digicam flash': P({b:112,c:112,s:118,warm:-8,fade:6,sharp:90,bloom:45,grain:16,vig:22,stamp:true,auto:true}),
  'Digicam 2000an': P({b:106,s:122,warm:10,green:4,fade:12,sharp:70,bloom:25,grain:24,stamp:true}),
  'Mono klasik': P({curve:80,sharp:50,c:112,s:0,vig:30,grain:32,auto:true}),
  'HP jadul': P({b:106,c:92,s:78,warm:-10,green:8,fade:22,grain:45}),
  'Hangat 90an': P({b:104,s:112,warm:24,fade:18,grain:28,vig:18}),
  'Dingin': P({c:108,s:90,warm:-24,fade:8}),
  'Lembut': P({b:108,c:88,s:92,fade:14})
};

// Piksel diolah manual agar hasilnya sama di semua browser (termasuk Safari)
export function render(p, canvas, maxSide) {
  const k = Math.min(1, maxSide / Math.max(p.img.width, p.img.height));
  const w = canvas.width = Math.max(1, Math.round(p.img.width * k));
  const h = canvas.height = Math.max(1, Math.round(p.img.height * k));
  const {b, c, s, auto, warm, fade, grain, vig, green, curve, red, sharp, bloom, stamp} = p.set;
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
    tone[v] = t + (u*u*(3 - 2*u) - u) * 255 * curve/100;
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
  if (stamp) {
    const t = new Date(p.date || Date.now()), two = n => String(n).padStart(2, '0');
    const size = Math.round(Math.min(w, h) * .045);
    ctx.font = `bold ${size}px monospace`;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ff9a2e';
    ctx.fillText(`'${two(t.getFullYear() % 100)} ${two(t.getMonth() + 1)} ${two(t.getDate())}`, w - size, h - size);
  }
}
