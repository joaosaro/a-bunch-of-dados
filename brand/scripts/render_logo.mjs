// Renders the logo family to PNG and builds a review sheet (sizes, mono, reversed, lockups).
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'
const sharp = createRequire(import.meta.url)(process.env.SHARP_PATH)
const L = path.resolve(import.meta.dirname, '../logo'), sheet = process.argv[2]
const r = (f, w, h, color) => { let s = fs.readFileSync(path.join(L, f), 'utf8'); if (color) s = s.replaceAll('currentColor', color)
  return sharp(Buffer.from(s), { density: 600 }).resize(w, h ?? null, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer() }
// exports
for (const s of [16, 32, 48]) fs.writeFileSync(path.join(L, `favicon-${s}.png`), await r(s <= 24 ? 'symbol-small.svg' : 'symbol.svg', s, s))
for (const s of [180, 192, 512]) fs.writeFileSync(path.join(L, `app-icon-${s}.png`), await r('app-icon.svg', s, s))
for (const f of ['symbol', 'lockup-horizontal', 'lockup-stacked', 'wordmark']) fs.writeFileSync(path.join(L, `${f}.png`), await r(`${f}.svg`, 1200))
// favicon.ico with PNG payloads (16, 32, 48)
const pngs = [16, 32, 48].map((s) => fs.readFileSync(path.join(L, `favicon-${s}.png`)))
const head = Buffer.alloc(6 + 16 * pngs.length); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4)
let off = head.length; pngs.forEach((p, i) => { const s = [16, 32, 48][i], o = 6 + 16 * i
  head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(p.length, o + 8); head.writeUInt32LE(off, o + 12); off += p.length })
fs.writeFileSync(path.join(L, 'favicon.ico'), Buffer.concat([head, ...pngs]))
// app copies. The Apple touch icon is flattened: iOS applies its own mask and paints transparent corners black.
const APP = path.resolve(import.meta.dirname, '../../apps/web/public/brand')
for (const f of ['favicon.ico', 'favicon.svg', 'favicon-32.png']) fs.copyFileSync(path.join(L, f), path.join(APP, f))
await sharp(await r('app-icon.svg', 180, 180)).flatten({ background: '#ffffff' }).png().toFile(path.join(APP, 'apple-touch-icon.png'))
// review sheet
if (sheet) {
  const comps = []; let y = 20
  const row = async (items, bg, h) => { comps.push({ input: { create: { width: 1400, height: h, channels: 4, background: bg } }, left: 0, top: y }); let x = 30
    for (const [f, w, hh, c] of items) { const b = await r(f, w, hh, c); const m = await sharp(b).metadata(); comps.push({ input: b, left: x, top: y + Math.round((h - m.height) / 2) }); x += m.width + 40 } y += h + 10 }
  await row([['symbol-small.svg', 16], ['symbol-small.svg', 24], ['symbol.svg', 32], ['symbol.svg', 64], ['symbol.svg', 220], ['symbol-mono.svg', 120, null, '#1f3c6e'], ['app-icon.svg', 120]], '#f4f5f7', 260)
  await row([['symbol-small-reversed.svg', 24], ['symbol-reversed.svg', 64], ['symbol-reversed.svg', 160], ['lockup-horizontal-reversed.svg', 600]], '#1f3c6e', 220)
  await row([['lockup-horizontal.svg', 900]], '#ffffff', 200)
  await row([['lockup-horizontal.svg', 220], ['lockup-horizontal.svg', 140], ['lockup-stacked.svg', 260], ['lockup-horizontal-mono.svg', 420, null, '#1f3c6e']], '#ffffff', 260)
  await sharp({ create: { width: 1400, height: y + 10, channels: 4, background: '#cfd3da' } }).composite(comps).png().toFile(sheet)
}
console.log('ok')
