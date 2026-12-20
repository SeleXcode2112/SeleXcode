const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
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
    return { url: '', filename: '', isCustom: false, hasFile: false, updatedAt: null };
  }
  const isExternal = /^https?:\/\//i.test(doc.url || '');
  return {
    // Omit multi-MB base64 data URIs from metadata JSON; /cv/download serves the PDF file.
    url: isExternal ? doc.url : '',
    filename: doc.filename,
    isCustom: true,
    hasFile: true,
    updatedAt: doc.updatedAt,
  };
}

function buildBinaryPayload(doc) {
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
    const doc = await Resume.findOne().sort({ updatedAt: -1 }).lean();
    return res.json({
      success: true,
      data: serializeResumeMeta(doc),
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
    if (!doc || !doc.url) {
      throw new ApiError(404, 'No custom CV uploaded yet.');
    }

    if (/^https?:\/\//i.test(doc.url)) {
      setNoCacheHeaders(res);
      return res.redirect(302, doc.url);
    }

    const payload = buildBinaryPayload(doc);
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
    const doc = await Resume.create({ url, filename });

    if (/^data:/i.test(doc.url)) {
      try {
        cachedBinaryCv = buildBinaryPayload(doc);
      } catch {
        cachedBinaryCv = null;
      }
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
      data: { url: '', filename: '', isCustom: false, hasFile: false, updatedAt: null },
    });
  })
);

module.exports = router;
