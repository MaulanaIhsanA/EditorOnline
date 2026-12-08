export const PRESETS = {
  'Asli': {b:100,c:100,s:100,auto:false},
  'Otomatis': {b:100,c:100,s:108,auto:true},
  'Cerah': {b:112,c:105,s:125,auto:true},
  'Lembut': {b:108,c:90,s:90,auto:false},
  'Hitam putih': {b:100,c:115,s:0,auto:true}
};
// Piksel diolah manual agar hasilnya sama di semua browser (termasuk Safari)
export function render(p, canvas, maxSide) {
  const k = Math.min(1, maxSide / Math.max(p.img.width, p.img.height));
  const w = canvas.width = Math.max(1, Math.round(p.img.width * k));
  const h = canvas.height = Math.max(1, Math.round(p.img.height * k));
  const ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.drawImage(p.img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h), d = data.data;
  const {b, c, s, auto} = p.set;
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
  for (let i = 0; i < d.length; i += 4) {
    const r = tone[d[i]], g = tone[d[i+1]], bl = tone[d[i+2]];
    const y = .299*r + .587*g + .114*bl;
    d[i]   = y + (r  - y) * s/100;
    d[i+1] = y + (g  - y) * s/100;
    d[i+2] = y + (bl - y) * s/100;
  }
  ctx.putImageData(data, 0, 0);
}
