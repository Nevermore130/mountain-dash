// 从游戏共用的像素数据导出原始尺寸的透明 PNG。导出文件不随小游戏打包。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { fir, broadleaf, meadow, shrub, trailFlag } from '../src/textures.js';
import { mountains, clouds } from '../src/panorama.js';
import { gate, supply, logAtlas } from '../src/courseArt.js';

const output = new URL('../docs/pixels/', import.meta.url);
const sprites = {
  mountains: mountains(),
  clouds: clouds(),
  fir: fir(),
  'snow-fir': fir(true),
  oak: broadleaf(),
  'autumn-oak': broadleaf(true),
  shrub: shrub(),
  grass: meadow(),
  flowers: meadow(true),
  flag: trailFlag(),
  start: gate('START'),
  finish: gate('FINISH'),
  water: supply('water'),
  gel: supply('gel'),
  poles: supply('pole'),
  'jump-atlas': logAtlas(false),
  'slide-atlas': logAtlas(true),
};

// Node 18 也能直接运行，写入无交错 RGBA8 的 PNG 数据块。
function chunk(type, bytes) {
  const result = Buffer.alloc(12 + bytes.length);
  result.writeUInt32BE(bytes.length, 0);
  result.write(type, 4);
  bytes.copy(result, 8);
  let crc = -1;
  for (let i = 4; i < result.length - 4; i++) {
    crc ^= result[i];
    for (let b = 0; b < 8; b++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  result.writeUInt32BE(~crc >>> 0, result.length - 4);
  return result;
}

function png({ width, height, data }) {
  const info = Buffer.alloc(13);
  info.writeUInt32BE(width, 0);
  info.writeUInt32BE(height, 4);
  info[8] = 8;
  info[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw.set(data.subarray(y * stride, (y + 1) * stride), 1 + (stride + 1) * y);
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', info), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

mkdirSync(output, { recursive: true });
for (const [name, sprite] of Object.entries(sprites)) {
  writeFileSync(new URL(name + '.png', output), png(sprite.image));
}
console.log('导出 ' + Object.keys(sprites).length + ' 张像素素材到 ' + output.pathname);
