const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const Resume = require('../models/Resume');
const ContactInfo = require('../models/ContactInfo');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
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

router.put(
  '/',
  protect,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const url = String(req.body?.url || '').trim();
    const filename = String(req.body?.filename || '').trim() || 'Solomon-Tareke-CV.pdf';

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
    await Resume.deleteMany({});
    await ContactInfo.deleteMany({ type: 'cv' });
    return res.json({
      success: true,
      data: { url: '', filename: '', isCustom: false, updatedAt: null },
    });
  })
);

module.exports = router;
