const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: [true, 'CV file or URL is required'],
      trim: true,
    },
    filename: {
      type: String,
      trim: true,
      default: 'Solomon-Tareke-CV.pdf',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
