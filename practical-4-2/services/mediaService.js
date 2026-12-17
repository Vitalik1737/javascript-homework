const sharp = require('sharp');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs/promises');

function escapeXml(value) {
  return String(value).replace(/[&<>'"]/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&apos;', '"': '&quot;'
  }[ch]));
}

function watermarkSvg(text, width, height) {
  const w = Math.max(1, Math.min(width, 400));
  const h = Math.max(1, Math.min(height, 48));
  const safe = escapeXml(String(text).slice(0, 30));
  const fontSize = Math.max(8, Math.min(18, Math.floor(h * 0.42)));
  return Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" rx="5" fill="rgba(0,0,0,0.48)"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="${fontSize}" fill="white">${safe}</text></svg>`);
}

async function processImage(buffer, options = {}) {
  const id = crypto.randomUUID();
  const uploadsDir = path.resolve(__dirname, '..', 'uploads');
  await fs.mkdir(uploadsDir, { recursive: true });
  const qualityValue = Number(options.quality ?? 80);
  const quality = Number.isInteger(qualityValue) && qualityValue >= 30 && qualityValue <= 95 ? qualityValue : 80;
  const meta = await sharp(buffer, { failOn: 'error' }).rotate().metadata();
  if (!meta.width || !meta.height) throw new Error('Повреждённое изображение');
  const thumbPath = path.join(uploadsDir, `${id}-thumb.webp`);
  const fullPath = path.join(uploadsDir, `${id}-full.webp`);
  await sharp(buffer).rotate().resize(300, 300, { fit: 'cover' }).webp({ quality: 75 }).toFile(thumbPath);
  const base = sharp(buffer).rotate().resize({ width: 1200, withoutEnlargement: true });
  const outMeta = await base.metadata();
  const width = Math.min(meta.width, 1200);
  const height = Math.max(1, Math.round(meta.height * (width / meta.width)));
  let pipeline = sharp(buffer).rotate().resize({ width: 1200, withoutEnlargement: true });
  const watermarkText = String(options.watermarkText || '').slice(0, 30).trim();
  if (watermarkText) {
    const wmWidth = Math.max(1, Math.min(width, 400));
    const wmHeight = Math.max(1, Math.min(height, 48));
    pipeline = pipeline.composite([{ input: watermarkSvg(watermarkText, wmWidth, wmHeight), gravity: 'southeast' }]);
  }
  const info = await pipeline.webp({ quality }).toFile(fullPath);
  const originalSize = buffer.length;
  const totalSize = (await fs.stat(thumbPath)).size + info.size;
  const savingsPercent = originalSize ? Math.round((1 - totalSize / originalSize) * 100) : 0;
  return {
    id, originalFormat: options.originalFormat || 'unknown',
    originalSize, processedSize: totalSize, savingsPercent,
    width: info.width, height: info.height,
    thumbUrl: `/uploads/${id}-thumb.webp`, fullUrl: `/uploads/${id}-full.webp`,
    thumbPath, fullPath
  };
}
module.exports = { processImage };
