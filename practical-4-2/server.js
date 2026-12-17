const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs/promises');
const { randomUUID } = require('crypto');
const { detectImageFormat } = require('./utils/magicBytes');
const { processImage } = require('./services/mediaService');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const UPLOADS = path.join(ROOT, 'uploads');
const MANIFEST = path.join(UPLOADS, 'manifest.json');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 }
});

async function readManifest() {
  try { return JSON.parse(await fs.readFile(MANIFEST, 'utf8')); }
  catch (err) { if (err.code === 'ENOENT') return []; throw err; }
}
async function writeManifest(items) {
  const temp = MANIFEST + '.tmp';
  await fs.writeFile(temp, JSON.stringify(items, null, 2));
  await fs.rename(temp, MANIFEST);
}

app.use(express.static(path.join(ROOT, 'public')));
app.use('/uploads', express.static(UPLOADS));
app.get('/api/images', async (req, res, next) => {
  try { res.json((await readManifest()).sort((a,b) => b.createdAt.localeCompare(a.createdAt))); }
  catch (e) { next(e); }
});
app.post('/api/images', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Выберите изображение' });
    const format = detectImageFormat(req.file.buffer);
    if (!format) return res.status(400).json({ error: 'Файл не является допустимым изображением (JPEG, PNG или WebP)' });
    let result;
    try {
      result = await processImage(req.file.buffer, {
        originalFormat: format, watermarkText: req.body.watermark,
        quality: req.body.quality
      });
    } catch (e) {
      if (e.message && /unsupported|Input|image|corrupt|VipsOperation/i.test(e.message)) {
        return res.status(400).json({ error: 'Изображение повреждено или не поддерживается' });
      }
      throw e;
    }
    const items = await readManifest();
    const record = {
      id: result.id, originalFormat: result.originalFormat,
      originalSize: result.originalSize, processedSize: result.processedSize,
      savingsPercent: result.savingsPercent, width: result.width, height: result.height,
      thumbUrl: result.thumbUrl, fullUrl: result.fullUrl, createdAt: new Date().toISOString()
    };
    items.push(record);
    await writeManifest(items);
    res.status(201).json(record);
  } catch (e) { next(e); }
});
app.delete('/api/images/:id', async (req, res, next) => {
  try {
    if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) return res.status(404).json({ error: 'Изображение не найдено' });
    const items = await readManifest();
    const found = items.find(x => x.id === req.params.id);
    if (!found) return res.status(404).json({ error: 'Изображение не найдено' });
    await Promise.all([
      fs.rm(path.join(UPLOADS, `${found.id}-thumb.webp`), { force: true }),
      fs.rm(path.join(UPLOADS, `${found.id}-full.webp`), { force: true })
    ]);
    await writeManifest(items.filter(x => x.id !== found.id));
    res.json({ success: true });
  } catch (e) { next(e); }
});
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Файл превышает лимит 5 МБ' });
    return res.status(400).json({ error: 'Ошибка загрузки: ' + err.code });
  }
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});
async function start() {
  await fs.mkdir(UPLOADS, { recursive: true });
  try { await fs.access(MANIFEST); } catch { await fs.writeFile(MANIFEST, '[]'); }
  app.listen(PORT, () => console.log(`Media pipeline listening on http://localhost:${PORT}`));
}
if (require.main === module) start();
module.exports = { app, start };
