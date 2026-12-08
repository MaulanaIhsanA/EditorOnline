// Model MODNet: paling cocok untuk foto orang
let loading;
async function load() {
  const { pipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
  return pipeline('background-removal', 'Xenova/modnet', { dtype: 'fp32' });
}
export async function removeBackground(bitmap) {
  loading ??= load().catch(e => { loading = null; throw e; });
  const model = await loading;
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext('2d').drawImage(bitmap, 0, 0);
  const out = await model(canvas.toDataURL('image/png'));
  return createImageBitmap((Array.isArray(out) ? out[0] : out).toCanvas());
}
