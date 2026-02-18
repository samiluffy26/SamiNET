const Review = require('../models/Review');
const Content = require('../models/Content');

// @desc    Crear review
// @route   POST /api/reviews/:contentId
// @access  Private
exports.createReview = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const { rating, comment } = req.body;

    // Verificar que el contenido existe
    const content = await Content.findById(contentId);
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Verificar si el usuario ya dejó una review
    const existingReview = await Review.findOne({
      userId: req.user._id,
      contentId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'Ya has dejado una review para este contenido'
      });
    }

    // Crear review
    const review = await Review.create({
      userId: req.user._id,
      contentId,
      rating,
      comment
    });

    // Actualizar rating del contenido
    await updateContentRating(contentId);

    const populatedReview = await Review.findById(review._id)
      .populate('userId', 'name avatar')
      .populate('contentId', 'title poster');

    res.status(201).json({
      success: true,
      data: populatedReview
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar review
// @route   PUT /api/reviews/:reviewId
// @access  Private
exports.updateReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;

    let review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review no encontrada'
      });
    }

    // Verificar que el usuario es el dueño
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'No autorizado para editar esta review'
      });
    }

    // Actualizar
    const fieldsToUpdate = {};
    if (rating) fieldsToUpdate.rating = rating;
    if (comment) fieldsToUpdate.comment = comment;

    review = await Review.findByIdAndUpdate(
      reviewId,
      fieldsToUpdate,
      { new: true, runValidators: true }
    )
      .populate('userId', 'name avatar')
      .populate('contentId', 'title poster');

    // Actualizar rating del contenido
    await updateContentRating(review.contentId);

    res.status(200).json({
      success: true,
      data: review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar review
// @route   DELETE /api/reviews/:reviewId
// @access  Private
exports.deleteReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review no encontrada'
      });
    }

    // Verificar que el usuario es el dueño o es admin
    if (
      review.userId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'No autorizado para eliminar esta review'
      });
    }

    const contentId = review.contentId;
    await review.deleteOne();

    // Actualizar rating del contenido
    await updateContentRating(contentId);

    res.status(200).json({
      success: true,
      message: 'Review eliminada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like review
// @route   POST /api/reviews/:reviewId/like
// @access  Private
exports.likeReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review no encontrada'
      });
    }

    // Verificar si ya dio like
    const alreadyLiked = review.likedBy.includes(req.user._id);
    const alreadyDisliked = review.dislikedBy.includes(req.user._id);

    if (alreadyLiked) {
      // Remove like
      review.likedBy = review.likedBy.filter(
        id => id.toString() !== req.user._id.toString()
      );
      review.likes -= 1;
    } else {
      // Add like
      review.likedBy.push(req.user._id);
      review.likes += 1;

      // Remove dislike si existe
      if (alreadyDisliked) {
        review.dislikedBy = review.dislikedBy.filter(
          id => id.toString() !== req.user._id.toString()
        );
        review.dislikes -= 1;
      }
    }

    await review.save();

    res.status(200).json({
      success: true,
      data: {
        likes: review.likes,
        dislikes: review.dislikes,
        userLiked: !alreadyLiked,
        userDisliked: false
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Dislike review
// @route   POST /api/reviews/:reviewId/dislike
// @access  Private
exports.dislikeReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review no encontrada'
      });
    }

    // Verificar si ya dio dislike
    const alreadyDisliked = review.dislikedBy.includes(req.user._id);
    const alreadyLiked = review.likedBy.includes(req.user._id);

    if (alreadyDisliked) {
      // Remove dislike
      review.dislikedBy = review.dislikedBy.filter(
        id => id.toString() !== req.user._id.toString()
      );
      review.dislikes -= 1;
    } else {
      // Add dislike
      review.dislikedBy.push(req.user._id);
      review.dislikes += 1;

      // Remove like si existe
      if (alreadyLiked) {
        review.likedBy = review.likedBy.filter(
          id => id.toString() !== req.user._id.toString()
        );
        review.likes -= 1;
      }
    }

    await review.save();

    res.status(200).json({
      success: true,
      data: {
        likes: review.likes,
        dislikes: review.dislikes,
        userLiked: false,
        userDisliked: !alreadyDisliked
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener reviews de un contenido
// @route   GET /api/reviews/content/:contentId
// @access  Public
exports.getContentReviews = async (req, res, next) => {
  try {
    const { contentId } = req.params;
    const { sort = '-createdAt', limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const reviews = await Review.find({ contentId })
      .populate('userId', 'name avatar')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments({ contentId });

    // Calcular estadísticas de ratings
    const stats = await Review.aggregate([
      { $match: { contentId: mongoose.Types.ObjectId(contentId) } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
          ratings: {
            $push: '$rating'
          }
        }
      }
    ]);

    // Contar por rating (1-5 estrellas)
    const ratingDistribution = await Review.aggregate([
      { $match: { contentId: mongoose.Types.ObjectId(contentId) } },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: reviews,
      stats: stats[0] || {
        averageRating: 0,
        totalReviews: 0
      },
      ratingDistribution: ratingDistribution.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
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

// Helper function: Actualizar rating del contenido
const updateContentRating = async (contentId) => {
  try {
    const stats = await Review.aggregate([
      { $match: { contentId: mongoose.Types.ObjectId(contentId) } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' }
        }
      }
    ]);

    const averageRating = stats[0]?.averageRating || 0;

    await Content.findByIdAndUpdate(contentId, {
      rating: Math.round(averageRating * 10) / 10 // Redondear a 1 decimal
    });
  } catch (error) {
    console.error('Error actualizando rating:', error);
  }
};

const mongoose = require('mongoose');