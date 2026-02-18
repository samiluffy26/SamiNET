const User = require('../models/User');
const { sendTokensResponse, verifyRefreshToken, generateAccessToken } = require('../utils/jwt');
const crypto = require('crypto');

// @desc    Registrar nuevo usuario
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está registrado'
      });
    }

    // Crear usuario
    const user = await User.create({
      name,
      email,
      password
    });

    // Generar avatar
    user.generateAvatar();
    await user.save();

    // Enviar tokens
    sendTokensResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Login usuario
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario con password
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Verificar password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Enviar tokens
    sendTokensResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Logout usuario
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  try {
    res.clearCookie('refreshToken');
    
    res.status(200).json({
      success: true,
      message: 'Logout exitoso'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public
exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token requerido'
      });
    }

    // Verificar refresh token
    const decoded = verifyRefreshToken(refreshToken);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token inválido'
      });
    }

    // Buscar usuario
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // Generar nuevo access token
    const accessToken = generateAccessToken(user._id, user.role);

    res.status(200).json({
      success: true,
      data: { accessToken }
    });
  } catch (error) {
    next(error);
  }
};

exports.verifyEmail = (req, res) => {
  res.status(501).json({ success: false, message: 'verifyEmail no implementado aún' });
};

exports.forgotPassword = (req, res) => {
  res.status(501).json({ success: false, message: 'forgotPassword no implementado aún' });
};

exports.resetPassword = (req, res) => {
  res.status(501).json({ success: false, message: 'resetPassword no implementado aún' });
};

// Más métodos: verifyEmail, forgotPassword, resetPassword...