const fs = require('fs');
const zlib = require('zlib');

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}
function makeConceptDPng(size) {
  const wLogo = size * 0.58;
  const hLogo = wLogo * (100 / 150);
  const ox = (size - wLogo) / 2;
  const oy = (size - hLogo) / 2;
  const sc = wLogo / 150;
  const raw = Buffer.alloc(size * (1 + size * 4));
  let p = 0;
  for (let py = 0; py < size; py++) {
    raw[p++] = 0;
    const vy = (py - oy) / sc;
    for (let px = 0; px < size; px++) {
      const vx = (px - ox) / sc;
      let cov = 0;
      if (vy >= 0 && vy <= 100) {
        if ((vx >= 0 && vx <= 25) || (vx >= 0 && vx <= 75 && vy <= 23) || (vx >= 0 && vx <= 60 && vy >= 42 && vy <= 64)) {
          cov = 1;
        } else {
          const xl = 122 - 0.34 * vy;
          const xr = 150 - 0.34 * vy;
          const d = Math.min(vx - xl, xr - vx) * sc;
          if (d >= 0.5) cov = 1;
          else if (d > -0.5) cov = d + 0.5;
        }
      }
      const v = Math.round(cov * 255);
      raw[p++] = v; raw[p++] = v; raw[p++] = v; raw[p++] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

['dist', 'public'].forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.writeFileSync(`${dir}/icon-192.png`, makeConceptDPng(192));
    fs.writeFileSync(`${dir}/icon-512.png`, makeConceptDPng(512));
  }
});
if (fs.existsSync('assets')) {
  const icon1024 = makeConceptDPng(1024);
  fs.writeFileSync('assets/icon.png', icon1024);
  fs.writeFileSync('assets/adaptive-icon.png', icon1024);
  fs.writeFileSync('assets/splash.png', icon1024);
}
console.log('Generated FX Fundamentals Pro PNG icons.');
