// Baca EXIF di browser; foto tanpa metadata menghasilkan objek kosong
export async function readMeta(file) {
  try {
    const { default: exifr } = await import('https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.esm.mjs');
    const info = await exifr.parse(file, ['DateTimeOriginal', 'Make', 'Model']).catch(() => null);
    const gps = await exifr.gps(file).catch(() => null);
    return {
      date: info?.DateTimeOriginal instanceof Date ? info.DateTimeOriginal.getTime() : null,
      camera: [info?.Make, info?.Model].filter(Boolean).join(' '),
      lat: gps?.latitude,
      lon: gps?.longitude
    };
  } catch (e) {
    console.warn(e);
    return {};
  }
}
