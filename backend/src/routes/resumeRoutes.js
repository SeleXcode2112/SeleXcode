const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { uploadCvPdf } = require('../middleware/uploadMiddleware');
const Resume = require('../models/Resume');
const ContactInfo = require('../models/ContactInfo');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

let cachedBinaryCv = null;

function setNoCacheHeaders(res) {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    Pragma: 'no-cache',
    Expires: '0',
  });
}

function sanitizeFilename(name) {
  const cleaned = String(name || 'Solomon-Tareke-CV.pdf')
    .replace(/["\r\n/\\]/g, '_')
    .trim();
  return cleaned || 'Solomon-Tareke-CV.pdf';
}

function serializeResumeMeta(doc) {
  if (!doc) {
    return { url: '', filename: '', isCustom: false, hasFile: false, fileSize: 0, updatedAt: null };
  }
  const isExternal = /^https?:\/\//i.test(doc.url || '');
  return {
    url: isExternal ? doc.url : '',
    filename: doc.filename,
    isCustom: true,
    hasFile: true,
    fileSize: Number(doc.fileSize) || 0,
    updatedAt: doc.updatedAt,
  };
}

function extractBinaryBuffer(rawField) {
  if (!rawField) return null;
  if (Buffer.isBuffer(rawField)) return rawField;
  if (rawField.buffer && Buffer.isBuffer(rawField.buffer)) return rawField.buffer;
  if (ArrayBuffer.isView(rawField)) {
    return Buffer.from(rawField.buffer, rawField.byteOffset, rawField.byteLength);
  }
  return null;
}

function resolveResumeBinary(doc) {
  if (!doc) return null;
  const binBuffer = extractBinaryBuffer(doc.fileData);
  if (binBuffer && binBuffer.length > 0) {
    return {
      version: String(doc.updatedAt || ''),
      contentType: doc.contentType || 'application/pdf',
      buffer: binBuffer,
      filename: sanitizeFilename(doc.filename),
    };
  }

  const match = String(doc.url || '').match(/^data:([^;]+);base64,(.+)$/i);
  if (!match) {
    throw new ApiError(400, 'Stored CV format is invalid.');
  }
  return {
    version: String(doc.updatedAt || ''),
    contentType: match[1] || 'application/pdf',
    buffer: Buffer.from(match[2], 'base64'),
    filename: sanitizeFilename(doc.filename),
  };
}

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    setNoCacheHeaders(res);

    // Avoid pulling multi-MB binary/base64 blobs from MongoDB if server RAM cache already matches
    const metaDoc = await Resume.findOne().sort({ updatedAt: -1 }).select('-fileData').lean();
    if (!metaDoc) {
      cachedBinaryCv = null;
      return res.json({ success: true, data: serializeResumeMeta(null) });
    }

    const isExternal = /^https?:\/\//i.test(metaDoc.url || '');
    const version = String(metaDoc.updatedAt || '');
    if (!isExternal && (!cachedBinaryCv || cachedBinaryCv.version !== version)) {
      const fullDoc = await Resume.findById(metaDoc._id).lean();
      if (fullDoc) {
        try {
          cachedBinaryCv = resolveResumeBinary(fullDoc);
        } catch {
          cachedBinaryCv = null;
        }
      }
    }

    return res.json({
      success: true,
      data: serializeResumeMeta(metaDoc),
    });
  })
);

router.get(
  '/download',
  asyncHandler(async (req, res) => {
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');

    if (cachedBinaryCv && (!req.query.v || req.query.v === cachedBinaryCv.version)) {
      res.set({
        'Cache-Control': req.query.v ? 'public, max-age=31536000, immutable' : 'no-store',
        'Content-Type': cachedBinaryCv.contentType,
        'Content-Disposition': `attachment; filename="${cachedBinaryCv.filename}"`,
        'Content-Length': cachedBinaryCv.buffer.length,
      });
      return res.send(cachedBinaryCv.buffer);
    }

    const doc = await Resume.findOne().sort({ updatedAt: -1 }).lean();
    if (!doc || (!doc.fileData && !doc.url)) {
      throw new ApiError(404, 'No custom CV uploaded yet.');
    }

    if (/^https?:\/\//i.test(doc.url || '')) {
      setNoCacheHeaders(res);
      return res.redirect(302, doc.url);
    }

    const payload = resolveResumeBinary(doc);
    cachedBinaryCv = payload;

    res.set({
      'Cache-Control': req.query.v ? 'public, max-age=31536000, immutable' : 'no-store',
      'Content-Type': payload.contentType,
      'Content-Disposition': `attachment; filename="${payload.filename}"`,
      'Content-Length': payload.buffer.length,
    });
    return res.send(payload.buffer);
  })
);

router.put(
  '/file',
  protect,
  requireAdmin,
  uploadCvPdf,
  asyncHandler(async (req, res) => {
    setNoCacheHeaders(res);
    const buffer = req.file?.buffer;
    if (!buffer || buffer.length === 0) {
      throw new ApiError(400, 'Please choose a valid PDF file to upload.');
    }
    if (buffer.subarray(0, 4).toString('utf8') !== '%PDF') {
      throw new ApiError(400, 'Uploaded file must be a valid PDF document.');
    }

    const filename = sanitizeFilename(req.body?.filename || req.file?.originalname || req.query.filename);
    cachedBinaryCv = null;
    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });

    const doc = await Resume.create({
      url: '',
      filename,
      contentType: req.file?.mimetype || 'application/pdf',
      fileData: buffer,
      fileSize: buffer.length,
    });

    cachedBinaryCv = {
      version: String(doc.updatedAt || ''),
      contentType: doc.contentType,
      buffer,
      filename: sanitizeFilename(doc.filename),
    };

    return res.json({
      success: true,
      data: serializeResumeMeta(doc),
    });
  })
);

router.put(
  '/',
  protect,
  requireAdmin,
  asyncHandler(async (req, res) => {
    setNoCacheHeaders(res);
    const url = String(req.body?.url || '').trim();
    const filename = sanitizeFilename(req.body?.filename);

    if (!url) {
      throw new ApiError(400, 'Please upload a PDF file or provide a valid CV URL.');
    }

    cachedBinaryCv = null;
    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });

    let docPayload = { url, filename, contentType: 'application/pdf', fileData: null, fileSize: 0 };
    if (/^data:/i.test(url)) {
      const match = url.match(/^data:([^;]+);base64,(.+)$/i);
      if (!match) {
        throw new ApiError(400, 'Uploaded CV format is invalid.');
      }
      const binary = Buffer.from(match[2], 'base64');
      docPayload = {
        url: '',
        filename,
        contentType: match[1] || 'application/pdf',
        fileData: binary,
        fileSize: binary.length,
      };
    }

    const doc = await Resume.create(docPayload);
    if (docPayload.fileData) {
      cachedBinaryCv = {
        version: String(doc.updatedAt || ''),
        contentType: docPayload.contentType,
        buffer: docPayload.fileData,
        filename: sanitizeFilename(doc.filename),
      };
    }

    return res.json({
      success: true,
      data: serializeResumeMeta(doc),
    });
  })
);

router.delete(
  '/',
  protect,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    setNoCacheHeaders(res);
    cachedBinaryCv = null;
    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });
    return res.json({
      success: true,
      data: serializeResumeMeta(null),
    });
  })
);

module.exports = router;
