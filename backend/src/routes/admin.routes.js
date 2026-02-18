const express = require('express');
const { body } = require('express-validator');
const reviewController = require('../controllers/reviewController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Validaciones
const reviewValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('El rating debe ser entre 1 y 5'),
  body('comment')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('El comentario debe tener entre 10 y 1000 caracteres')
];

// Rutas públicas
router.get('/content/:contentId', reviewController.getContentReviews);

// Rutas protegidas
router.use(auth);

router.post('/:contentId', reviewValidation, validate, reviewController.createReview);
router.put('/:reviewId', reviewValidation, validate, reviewController.updateReview);
router.delete('/:reviewId', reviewController.deleteReview);
router.post('/:reviewId/like', reviewController.likeReview);
router.post('/:reviewId/dislike', reviewController.dislikeReview);

module.exports = router;