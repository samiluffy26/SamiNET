const User = require('../models/User');
const Content = require('../models/Content');
const Episode = require('../models/Episode');
const Review = require('../models/Review');
const Watchlist = require('../models/Watchlist');

// @desc    Obtener estadísticas del sistema
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getSystemStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalContent = await Content.countDocuments();
    const totalReviews = await Review.countDocuments();
    const totalEpisodes = await Episode.countDocuments();

    // Usuarios por mes (últimos 12 meses)
    const usersByMonth = await User.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().setMonth(new Date().getMonth() - 12))
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Contenido más visto
    const topContent = await Content.find()
      .sort('-views')
      .limit(10)
      .select('title views type rating');

    // Contenido por tipo
    const contentByType = await Content.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 }
        }
      }
    ]);

    // Reviews por rating
    const reviewsByRating = await Review.aggregate([
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalContent,
          totalReviews,
          totalEpisodes
        },
        usersByMonth,
        topContent,
        contentByType: contentByType.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        reviewsByRating: reviewsByRating.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener todos los usuarios
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, role, sort = '-createdAt' } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) query.role = role;

    const skip = (page - 1) * limit;

    const users = await User.find(query)
      .select('-password -refreshTokens')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      data: users,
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

// @desc    Obtener usuario por ID
// @route   GET /api/admin/users/:userId
// @access  Private/Admin
exports.getUserById = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select('-password -refreshTokens')
      .populate('watchlist', 'title poster type');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // Estadísticas del usuario
    const reviewsCount = await Review.countDocuments({ userId });
    const watchlistCount = await Watchlist.countDocuments({ userId });

    res.status(200).json({
      success: true,
      data: {
        user,
        stats: {
          reviewsCount,
          watchlistCount,
          watchHistoryCount: user.watchHistory.length
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar usuario
// @route   PUT /api/admin/users/:userId
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { name, email, role, verified } = req.body;

    const fieldsToUpdate = {};
    if (name) fieldsToUpdate.name = name;
    if (email) fieldsToUpdate.email = email;
    if (role) fieldsToUpdate.role = role;
    if (verified !== undefined) fieldsToUpdate.verified = verified;

    const user = await User.findByIdAndUpdate(
      userId,
      fieldsToUpdate,
      { new: true, runValidators: true }
    ).select('-password -refreshTokens');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar usuario
// @route   DELETE /api/admin/users/:userId
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // No permitir eliminar al propio usuario admin
    if (userId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'No puedes eliminar tu propia cuenta'
      });
    }

    // Eliminar reviews, watchlist, etc del usuario
    await Review.deleteMany({ userId });
    await Watchlist.deleteMany({ userId });
    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear contenido
// @route   POST /api/admin/content
// @access  Private/Admin
exports.createContent = async (req, res, next) => {
  try {
    const contentData = {
      ...req.body,
      createdBy: req.user._id
    };

    const content = await Content.create(contentData);

    res.status(201).json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar contenido
// @route   PUT /api/admin/content/:contentId
// @access  Private/Admin
exports.updateContent = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    const content = await Content.findByIdAndUpdate(
      contentId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar contenido
// @route   DELETE /api/admin/content/:contentId
// @access  Private/Admin
exports.deleteContent = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    const content = await Content.findById(contentId);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Eliminar episodios, reviews, watchlist asociados
    await Episode.deleteMany({ contentId });
    await Review.deleteMany({ contentId });
    await Watchlist.deleteMany({ contentId });
    await content.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Contenido eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear episodio
// @route   POST /api/admin/content/:contentId/episodes
// @access  Private/Admin
exports.createEpisode = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    // Verificar que el contenido existe
    const content = await Content.findById(contentId);
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Verificar que sea series o anime
    if (content.type === 'movie') {
      return res.status(400).json({
        success: false,
        message: 'No se pueden agregar episodios a películas'
      });
    }

    const episode = await Episode.create({
      ...req.body,
      contentId
    });

    res.status(201).json({
      success: true,
      data: episode
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar episodio
// @route   PUT /api/admin/episodes/:episodeId
// @access  Private/Admin
exports.updateEpisode = async (req, res, next) => {
  try {
    const { episodeId } = req.params;

    const episode = await Episode.findByIdAndUpdate(
      episodeId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!episode) {
      return res.status(404).json({
        success: false,
        message: 'Episodio no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: episode
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar episodio
// @route   DELETE /api/admin/episodes/:episodeId
// @access  Private/Admin
exports.deleteEpisode = async (req, res, next) => {
  try {
    const { episodeId } = req.params;

    const episode = await Episode.findById(episodeId);

    if (!episode) {
      return res.status(404).json({
        success: false,
        message: 'Episodio no encontrado'
      });
    }

    await episode.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Episodio eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener todas las reviews
// @route   GET /api/admin/reviews
// @access  Private/Admin
exports.getAllReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, sort = '-createdAt' } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find()
      .populate('userId', 'name email avatar')
      .populate('contentId', 'title poster type')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments();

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

// @desc    Marcar contenido como trending
// @route   PUT /api/admin/content/:contentId/trending
// @access  Private/Admin
exports.toggleTrending = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    const content = await Content.findById(contentId);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    content.trending = !content.trending;
    await content.save();

    res.status(200).json({
      success: true,
      data: {
        trending: content.trending
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Marcar contenido como featured
// @route   PUT /api/admin/content/:contentId/featured
// @access  Private/Admin
exports.toggleFeatured = async (req, res, next) => {
  try {
    const { contentId } = req.params;

    const content = await Content.findById(contentId);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    content.featured = !content.featured;
    await content.save();

    res.status(200).json({
      success: true,
      data: {
        featured: content.featured
      }
    });
  } catch (error) {
    next(error);
  }
};