const multer = require('multer');
const ApiError = require('../utils/ApiError');

const MAX_CV_BYTES = 6 * 1024 * 1024;

const cvUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_CV_BYTES,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = /\.pdf$/i.test(file.originalname || '');
    if (!isPdfMime && !isPdfExt) {
      return cb(new ApiError(400, 'Please upload a valid PDF file (.pdf).'));
    }
    return cb(null, true);
  },
});

module.exports = {
  uploadCvPdf: cvUpload.single('file'),
};
