const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['work', 'education', 'certification'],
      default: 'work',
    },
    role: {
      type: String,
      required: [true, 'Role or degree is required'],
      trim: true,
    },
    organization: {
      type: String,
      required: [true, 'Company or institution is required'],
      trim: true,
    },
    location: {
      type: String,
      default: '',
      trim: true,
    },
    period: {
      type: String,
      required: [true, 'Time period is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    credentialUrl: {
      type: String,
      default: '',
      trim: true,
    },
    credentialId: {
      type: String,
      default: '',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Experience', experienceSchema);
