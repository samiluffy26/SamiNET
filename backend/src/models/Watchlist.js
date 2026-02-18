const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Content',
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['watching', 'completed', 'plan-to-watch', 'on-hold', 'dropped'],
    default: 'plan-to-watch'
  },
  progress: {
    currentEpisode: {
      type: Number,
      default: 0
    },
    totalEpisodes: {
      type: Number,
      default: 0
    },
    lastWatchedAt: {
      type: Date
    }
  },
  notes: {
    type: String,
    maxlength: [500, 'Las notas no pueden exceder 500 caracteres']
  }
}, {
  timestamps: true
});

// Un usuario solo puede tener un contenido una vez en su watchlist
watchlistSchema.index({ userId: 1, contentId: 1 }, { unique: true });

// Índice para búsquedas rápidas
watchlistSchema.index({ userId: 1, status: 1, addedAt: -1 });

module.exports = mongoose.model('Watchlist', watchlistSchema);