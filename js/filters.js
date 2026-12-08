const P = (o) => ({b:100,c:100,s:100,auto:false,warm:0,fade:0,grain:0,vig:0,green:0, ...o});
// Racikan sendiri yang terinspirasi karakter kamera, bukan simulasi resmi
export const PRESETS = {
  'Asli': P(),
  'Otomatis': P({s:108,auto:true}),
  'Film hijau': P({c:106,s:92,warm:-6,green:12,fade:10,grain:18,auto:true}),
  'Slide pekat': P({c:118,s:130,vig:20,grain:8,auto:true}),
  'Rangefinder': P({c:122,s:88,warm:6,vig:38,grain:14,auto:true}),
  'Mono klasik': P({c:128,s:0,vig:30,grain:32,auto:true}),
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
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.drawImage(p.img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h), d = data.data;
  const {b, c, s, auto, warm, fade, grain, vig, green} = p.set;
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
  for (let v = 0; v < 256; v++)
    tone[v] = ((v - lo) * 255 / range * b/100 - 128) * c/100 + 128;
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
    d[i]   = ((l + (r - l) * s/100 + warm * mono) * keep + lift) * shade + gr;
    d[i+1] = ((l + (g - l) * s/100 + green * mono) * keep + lift) * shade + gr;
    d[i+2] = ((l + (bl - l) * s/100 - warm * mono) * keep + lift) * shade + gr;
  }
  ctx.putImageData(data, 0, 0);
}
