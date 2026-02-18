const Content = require('../models/Content');
const Episode = require('../models/Episode');
const Review = require('../models/Review');

// @desc    Obtener todo el contenido
// @route   GET /api/content
// @access  Public
exports.getAllContent = async (req, res, next) => {
  try {
    const {
      type,
      genre,
      year,
      rating,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 20
    } = req.query;

    // Construir query
    const query = {};

    if (type) query.type = type;
    if (genre) query.genre = { $in: genre.split(',') };
    if (year) query.year = parseInt(year);
    if (rating) query.rating = { $gte: parseFloat(rating) };
    if (search) {
      query.$text = { $search: search };
    }

    // Ejecutar query con paginación
    const skip = (page - 1) * limit;
    const content = await Content.find(query)
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip)
      .select('-__v');

    // Contar total
    const total = await Content.countDocuments(query);

    res.status(200).json({
      success: true,
      data: content,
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

// @desc    Obtener contenido por ID o slug
// @route   GET /api/content/:id
// @access  Public
exports.getContent = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Buscar por ID o slug
    const content = await Content.findOne({
      $or: [{ _id: id }, { slug: id }]
    })
      .populate('createdBy', 'name avatar')
      .populate({
        path: 'episodes',
        options: { sort: { season: 1, episodeNumber: 1 } }
      });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Incrementar vistas
    content.views += 1;
    await content.save();

    res.status(200).json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener contenido trending
// @route   GET /api/content/trending
// @access  Public
exports.getTrending = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const trending = await Content.find({ trending: true })
      .sort('-views -rating')
      .limit(parseInt(limit))
      .select('-__v');

    res.status(200).json({
      success: true,
      data: trending
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener contenido destacado
// @route   GET /api/content/featured
// @access  Public
exports.getFeatured = async (req, res, next) => {
  try {
    const featured = await Content.find({ featured: true })
      .sort('-rating -views')
      .limit(5)
      .select('-__v');

    res.status(200).json({
      success: true,
      data: featured
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener contenido por género
// @route   GET /api/content/genre/:genre
// @access  Public
exports.getByGenre = async (req, res, next) => {
  try {
    const { genre } = req.params;
    const { limit = 20, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const content = await Content.find({
      genre: { $in: [genre] }
    })
      .sort('-rating -views')
      .limit(parseInt(limit))
      .skip(skip)
      .select('-__v');

    const total = await Content.countDocuments({
      genre: { $in: [genre] }
    });

    res.status(200).json({
      success: true,
      data: content,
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

// @desc    Obtener episodios de una serie/anime
// @route   GET /api/content/:id/episodes
// @access  Public
exports.getEpisodes = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { season } = req.query;

    const query = { contentId: id };
    if (season) query.season = parseInt(season);

    const episodes = await Episode.find(query)
      .sort({ season: 1, episodeNumber: 1 });

    res.status(200).json({
      success: true,
      data: episodes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener episodio específico
// @route   GET /api/content/:id/episodes/:episodeId
// @access  Public
exports.getEpisode = async (req, res, next) => {
  try {
    const { id, episodeId } = req.params;

    const episode = await Episode.findOne({
      _id: episodeId,
      contentId: id
    });

    if (!episode) {
      return res.status(404).json({
        success: false,
        message: 'Episodio no encontrado'
      });
    }

    // Incrementar vistas
    episode.views += 1;
    await episode.save();

    res.status(200).json({
      success: true,
      data: episode
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Buscar contenido
// @route   GET /api/content/search
// @access  Public
exports.searchContent = async (req, res, next) => {
  try {
    const { q, type, genre, limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Se requiere un término de búsqueda'
      });
    }

    const query = {
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { cast: { $regex: q, $options: 'i' } },
        { director: { $regex: q, $options: 'i' } }
      ]
    };

    if (type) query.type = type;
    if (genre) query.genre = { $in: genre.split(',') };

    const results = await Content.find(query)
      .limit(parseInt(limit))
      .select('-__v');

    res.status(200).json({
      success: true,
      results: results.length,
      data: results
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener recomendaciones
// @route   GET /api/content/:id/recommendations
// @access  Public
exports.getRecommendations = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { limit = 6 } = req.query;

    // Obtener contenido actual
    const content = await Content.findById(id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Contenido no encontrado'
      });
    }

    // Buscar contenido similar (mismo tipo y géneros)
    const recommendations = await Content.find({
      _id: { $ne: id },
      type: content.type,
      genre: { $in: content.genre }
    })
      .sort('-rating -views')
      .limit(parseInt(limit))
      .select('-__v');

    res.status(200).json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener reviews de contenido
// @route   GET /api/content/:id/reviews
// @access  Public
exports.getContentReviews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { sort = '-createdAt', limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const reviews = await Review.find({ contentId: id })
      .populate('userId', 'name avatar')
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments({ contentId: id });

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