const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Por favor proporciona un título'],
    trim: true,
    maxlength: [200, 'El título no puede exceder 200 caracteres']
  },
  description: {
    type: String,
    required: [true, 'Por favor proporciona una descripción'],
    maxlength: [2000, 'La descripción no puede exceder 2000 caracteres']
  },
  type: {
    type: String,
    required: true,
    enum: ['movie', 'series', 'anime']
  },
  genre: [{
    type: String,
    required: true
  }],
  year: {
    type: Number,
    required: true,
    min: 1900,
    max: new Date().getFullYear() + 5
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  duration: String,
  poster: {
    type: String,
    required: true
  },
  backdrop: {
    type: String,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  trailer: String,
  cast: [String],
  director: String,
  originalLanguage: {  // Cambié el nombre del campo
    type: String,
    default: 'Español'
  },
  maturityRating: {
    type: String,
    enum: ['G', 'PG', 'PG-13', '13+', '16+', '18+'],
    default: 'PG'
  },
  views: {
    type: Number,
    default: 0
  },
  trending: {
    type: Boolean,
    default: false
  },
  featured: {
    type: Boolean,
    default: false
  },
  slug: {
    type: String,
    unique: true,
    sparse: true  // Permite valores null/undefined temporalmente
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Crear slug antes de guardar
contentSchema.pre('save', function(next) {
  if (this.isModified('title') && this.title) {
    this.slug = this.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Elimina acentos
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + '-' + Date.now(); // Añade timestamp para unicidad
  }
  next();
});

// Virtual para episodios
contentSchema.virtual('episodes', {
  ref: 'Episode',
  localField: '_id',
  foreignField: 'contentId'
});

// Virtual para reviews
contentSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'contentId'
});

// Índices simples (sin text index)
contentSchema.index({ type: 1, genre: 1 });
contentSchema.index({ trending: -1, views: -1 });
contentSchema.index({ title: 1 });
contentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Content', contentSchema);