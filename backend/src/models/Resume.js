const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      default: '',
      trim: true,
    },
    filename: {
      type: String,
      trim: true,
      default: 'Solomon-Tareke-CV.pdf',
    },
    contentType: {
      type: String,
      trim: true,
      default: 'application/pdf',
    },
    fileData: {
      type: Buffer,
      default: null,
    },
    fileSize: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
