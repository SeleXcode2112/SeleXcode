const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: {
      type: String,
      required: [true, 'Project summary is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'Full-Stack Development',
        'Web Development',
        'UI/UX Design',
        'E-commerce',
        'Dashboard',
        'Creative Design',
        'Full-Stack',
        'Frontend',
        'Backend',
        'Mobile',
        'Other',
      ],
      default: 'Full-Stack Development',
    },
    primaryCategory: {
      type: String,
      default: '',
      trim: true,
    },
    categories: {
      type: [String],
      default: [],
    },
    projectType: {
      type: String,
      default: 'Original Application',
      trim: true,
    },
    status: {
      type: String,
      default: 'Full-Stack Build',
      trim: true,
    },
    previewTheme: {
      type: String,
      default: 'ecommerce',
      trim: true,
    },
    techStack: {
      type: [String],
      default: [],
    },
    features: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    mobileImageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
    },
    repoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

projectSchema.pre('validate', function ensureSlug() {
  if (!this.slug && this.title) {
    this.slug = String(this.title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

module.exports = mongoose.model('Project', projectSchema);
