const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['email', 'phone', 'location', 'availability', 'github', 'linkedin', 'website', 'cv', 'other'],
      default: 'other',
    },
    label: {
      type: String,
      required: [true, 'Label is required'],
      trim: true,
    },
    value: {
      type: String,
      required: [true, 'Contact value is required'],
      trim: true,
    },
    href: {
      type: String,
      trim: true,
      default: '',
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
