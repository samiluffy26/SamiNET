const User = require('../models/User');
const Content = require('../models/Content');
const Watchlist = require('../models/Watchlist');
const Review = require('../models/Review');

// @desc    Obtener perfil del usuario
// @route   GET /api/user/profile
// @access  Private
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password -refreshTokens')
      .populate('watchlist', 'title poster type rating');

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar perfil
// @route   PUT /api/user/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, email, avatar } = req.body;

    const fieldsToUpdate = {};
    if (name) fieldsToUpdate.name = name;
    if (email) fieldsToUpdate.email = email;
    if (avatar) fieldsToUpdate.avatar = avatar;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      fieldsToUpdate,
      {
        new: true,
        runValidators: true
      }
    ).select('-password -refreshTokens');

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cambiar contraseña
// @route   PUT /api/user/change-password
// @access  Private
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Obtener usuario con password
    const user = await User.findById(req.user._id).select('+password');

    // Verificar password actual
    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Contraseña actual incorrecta'
      });
    }

    // Actualizar password
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Contraseña actualizada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener watchlist del usuario
// @route   GET /api/user/watchlist
// @access  Private
exports.getWatchlist = async (req, res, next) => {
  try {
    const { status, sort = '-addedAt' } = req.query;

    const query = { userId: req.user._id };
    if (status) query.status = status;

    const watchlist = await Watchlist.find(query)
      .populate('contentId', 'title poster type rating year genre')
      .sort(sort);

    res.status(200).json({
      success: true,
      results: watchlist.length,
      data: watchlist
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Agregar contenido a watchlist
// @route   POST /api/user/watchlist/:contentId
// @access  Private
exports.addToWatchlist = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const { status = 'plan-to-watch' } = req.body;

    // Verificar que el contenido existe
    const content = await Content.findById(contentId);
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Verificar si ya está en la watchlist
    const existing = await Watchlist.findOne({
      userId: req.user._id,
      contentId
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'El contenido ya está en tu watchlist'
      });
    }

    // Agregar a watchlist
    const watchlistItem = await Watchlist.create({
      userId: req.user._id,
      contentId,
      status
    });

    const populated = await Watchlist.findById(watchlistItem._id)
      .populate('contentId', 'title poster type rating');

    res.status(201).json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar watchlist item
// @route   PUT /api/user/watchlist/:contentId
// @access  Private
exports.updateWatchlistItem = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const { status, progress, notes } = req.body;

    const fieldsToUpdate = {};
    if (status) fieldsToUpdate.status = status;
    if (progress) fieldsToUpdate.progress = progress;
    if (notes !== undefined) fieldsToUpdate.notes = notes;

    const watchlistItem = await Watchlist.findOneAndUpdate(
      { userId: req.user._id, contentId },
      fieldsToUpdate,
      { new: true, runValidators: true }
    ).populate('contentId', 'title poster type rating');

    if (!watchlistItem) {
      return res.status(404).json({
        success: false,
        message: 'Item no encontrado en watchlist'
      });
    }

    res.status(200).json({
      success: true,
      data: watchlistItem
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar de watchlist
// @route   DELETE /api/user/watchlist/:contentId
// @access  Private
exports.removeFromWatchlist = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    const watchlistItem = await Watchlist.findOneAndDelete({
      userId: req.user._id,
      contentId
    });

    if (!watchlistItem) {
      return res.status(404).json({
        success: false,
        message: 'Item no encontrado en watchlist'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Eliminado de watchlist exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener historial de visualización
// @route   GET /api/user/watch-history
// @access  Private
exports.getWatchHistory = async (req, res, next) => {
  try {
    const { limit = 20, page = 1 } = req.query;

    const user = await User.findById(req.user._id)
      .populate({
        path: 'watchHistory.contentId',
        select: 'title poster type rating'
      });

    // Ordenar por fecha de visualización
    const history = user.watchHistory
      .sort((a, b) => b.watchedAt - a.watchedAt)
      .slice((page - 1) * limit, page * limit);

    res.status(200).json({
      success: true,
      results: history.length,
      data: history
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Agregar al historial
// @route   POST /api/user/watch-history/:contentId
// @access  Private
exports.addToWatchHistory = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const { progress = 0 } = req.body;

    const user = await User.findById(req.user._id);

    // Verificar si ya existe en el historial
    const existingIndex = user.watchHistory.findIndex(
      item => item.contentId.toString() === contentId
    );

    if (existingIndex !== -1) {
      // Actualizar existente
      user.watchHistory[existingIndex].watchedAt = Date.now();
      user.watchHistory[existingIndex].progress = progress;
    } else {
      // Agregar nuevo
      user.watchHistory.push({
        contentId,
        progress,
        watchedAt: Date.now()
      });
    }

    // Mantener solo los últimos 100
    if (user.watchHistory.length > 100) {
      user.watchHistory = user.watchHistory
        .sort((a, b) => b.watchedAt - a.watchedAt)
        .slice(0, 100);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Historial actualizado'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Limpiar historial
// @route   DELETE /api/user/watch-history
// @access  Private
exports.clearWatchHistory = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      $set: { watchHistory: [] }
    });

    res.status(200).json({
      success: true,
      message: 'Historial limpiado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener reviews del usuario
// @route   GET /api/user/reviews
// @access  Private
exports.getUserReviews = async (req, res, next) => {
  try {
    const { sort = '-createdAt', limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ userId: req.user._id })
      .populate('contentId', 'title poster type')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments({ userId: req.user._id });

    res.status(200).json({
      success: true,
      data: reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener estadísticas del usuario
// @route   GET /api/user/stats
// @access  Private
exports.getUserStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    const watchlistCount = await Watchlist.countDocuments({ userId: req.user._id });
    const reviewsCount = await Review.countDocuments({ userId: req.user._id });

    // Contar por tipo en watchlist
    const watchlistByType = await Watchlist.aggregate([
      { $match: { userId: user._id } },
      {
        $lookup: {
          from: 'contents',
          localField: 'contentId',
          foreignField: '_id',
          as: 'content'
        }
      },
      { $unwind: '$content' },
      {
        $group: {
          _id: '$content.type',
          count: { $sum: 1 }
        }
      }
    ]);

    const stats = {
      watchlistCount,
      reviewsCount,
      watchHistoryCount: user.watchHistory.length,
      watchlistByType: watchlistByType.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {})
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};