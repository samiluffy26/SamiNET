const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(auth);

// Perfil
router.get('/profile', userController.getProfile);
router.put('/profile', [
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail(),
  validate
], userController.updateProfile);

// Cambiar contraseña
router.put('/change-password', [
  body('currentPassword').notEmpty().withMessage('Contraseña actual requerida'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('La nueva contraseña debe tener al menos 6 caracteres'),
  validate
], userController.changePassword);

// Watchlist
router.get('/watchlist', userController.getWatchlist);
router.post('/watchlist/:contentId', userController.addToWatchlist);
router.put('/watchlist/:contentId', userController.updateWatchlistItem);
router.delete('/watchlist/:contentId', userController.removeFromWatchlist);

// Historial
router.get('/watch-history', userController.getWatchHistory);
router.post('/watch-history/:contentId', userController.addToWatchHistory);
router.delete('/watch-history', userController.clearWatchHistory);

// Reviews
router.get('/reviews', userController.getUserReviews);

// Estadísticas
router.get('/stats', userController.getUserStats);

module.exports = router;