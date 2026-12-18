const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const Resume = require('../models/Resume');
const ContactInfo = require('../models/ContactInfo');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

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

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    setNoCacheHeaders(res);
    const doc = await Resume.findOne().sort({ updatedAt: -1 });
    if (!doc) {
      return res.json({
        success: true,
        data: { url: '', filename: '', isCustom: false, updatedAt: null },
      });
    }
    return res.json({
      success: true,
      data: {
        url: doc.url,
        filename: doc.filename,
        isCustom: true,
        updatedAt: doc.updatedAt,
      },
    });
  })
);

router.get(
  '/download',
  asyncHandler(async (_req, res) => {
    setNoCacheHeaders(res);
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');

    const doc = await Resume.findOne().sort({ updatedAt: -1 });
    if (!doc || !doc.url) {
      throw new ApiError(404, 'No custom CV uploaded yet.');
    }

    if (/^https?:\/\//i.test(doc.url)) {
      return res.redirect(302, doc.url);
    }

    const match = doc.url.match(/^data:([^;]+);base64,(.+)$/i);
    if (!match) {
      throw new ApiError(400, 'Stored CV format is invalid.');
    }

    const contentType = match[1] || 'application/pdf';
    const buffer = Buffer.from(match[2], 'base64');
    const filename = sanitizeFilename(doc.filename);

    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': buffer.length,
    });
    return res.send(buffer);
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

    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });
    const doc = await Resume.create({ url, filename });

    return res.json({
      success: true,
      data: {
        url: doc.url,
        filename: doc.filename,
        isCustom: true,
        updatedAt: doc.updatedAt,
      },
    });
  })
);

router.delete(
  '/',
  protect,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    setNoCacheHeaders(res);
    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });
    return res.json({
      success: true,
      data: { url: '', filename: '', isCustom: false, updatedAt: null },
    });
  })
);

module.exports = router;
