const express = require('express');
const contentController = require('../controllers/contentController');
const auth = require('../middleware/auth');

const router = express.Router();

// Rutas públicas
router.get('/', contentController.getAllContent);
router.get('/trending', contentController.getTrending);
router.get('/featured', contentController.getFeatured);
router.get('/search', contentController.searchContent);
router.get('/genre/:genre', contentController.getByGenre);
router.get('/:id', contentController.getContent);
router.get('/:id/episodes', contentController.getEpisodes);
router.get('/:id/episodes/:episodeId', contentController.getEpisode);
router.get('/:id/recommendations', contentController.getRecommendations);
router.get('/:id/reviews', contentController.getContentReviews);

module.exports = router;