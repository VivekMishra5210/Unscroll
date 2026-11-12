// Screenshot pipeline: status-bar crop, unreadable blur, metadata stripped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { processImage } from '../scripts/process-screenshots.mjs';

// A fake 100×200 phone screenshot: black "status bar" stripe, white body with a black/white checker "text" area.
async function fakeShot() {
  const W = 100, H = 200, px = Buffer.alloc(W * H * 3, 255);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    const statusBar = y < 8;
    const text = y >= 100 && y < 140 && x >= 20 && x < 80 && (x + y) % 2 === 0;
    if (statusBar || text) px[i] = px[i + 1] = px[i + 2] = 0;
  }
  return sharp(px, { raw: { width: W, height: H, channels: 3 } })
    .withMetadata({ exif: { IFD0: { Make: 'TestPhone', Model: 'SecretModel' } } })
    .png().toBuffer();
}

test('crops the status bar from portrait screenshots by default', async () => {
  const out = await processImage(await fakeShot());
  const m = await sharp(out).metadata();
  assert.equal(m.width, 100);
  assert.equal(m.height, 192); // 4% of 200 removed
  const { data } = await sharp(out).raw().toBuffer({ resolveWithObject: true });
  assert.ok(data[0] > 200, 'top row is no longer the black status bar');
});

test('strips EXIF and other metadata', async () => {
  const input = await fakeShot();
  assert.ok((await sharp(input).metadata()).exif, 'fixture has EXIF');
  const m = await sharp(await processImage(input)).metadata();
  assert.equal(m.exif, undefined);
  assert.equal(m.icc, undefined);
});

test('blurred boxes are smoothed so the checker "text" pattern is gone', async () => {
  const out = await processImage(await fakeShot(), { blur: [{ x: 20, y: 50, w: 60, h: 20, why: 'email' }], crop: {} });
  const { data, info } = await sharp(out).greyscale().raw().toBuffer({ resolveWithObject: true });
  // In the original, neighbouring pixels in the text area alternate 0/255. After blurring they're close.
  let maxJump = 0;
  for (let y = 110; y < 130; y++) for (let x = 30; x < 70; x++) {
    const i = y * info.width + x;
    maxJump = Math.max(maxJump, Math.abs(data[i] - data[i + 1]));
  }
  assert.ok(maxJump < 60, `neighbouring pixels still differ by ${maxJump}`);
});

test('landscape screenshots are not cropped unless asked', async () => {
  const land = await sharp({ create: { width: 200, height: 100, channels: 3, background: '#fff' } }).png().toBuffer();
  const m = await sharp(await processImage(land)).metadata();
  assert.deepEqual([m.width, m.height], [200, 100]);
});
