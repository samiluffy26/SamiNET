const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const Content = require('../models/Content');
const Watchlist = require('../models/Watchlist');
const connectDatabase = require('../config/database');
const mongoose = require('mongoose');

process.env.NODE_ENV = 'test';
process.env.MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/saminet-test';

let userToken;
let userId;
let testContent;

beforeAll(async () => {
  await connectDatabase();
});

afterAll(async () => {
  await mongoose.connection.close();
});

beforeEach(async () => {
  await User.deleteMany({});
  await Content.deleteMany({});
  await Watchlist.deleteMany({});

  // Crear usuario de prueba
  const registerRes = await request(app)
    .post('/api/auth/register')
    .send({
      name: 'Test User',
      email: 'user@test.com',
      password: 'password123'
    });

  userToken = registerRes.body.data.accessToken;
  userId = registerRes.body.data.user.id;

  // Crear contenido de prueba
  testContent = await Content.create({
    title: 'Test Movie',
    description: 'Test description',
    type: 'movie',
    genre: ['Acción'],
    year: 2024,
    poster: 'https://example.com/poster.jpg',
    backdrop: 'https://example.com/backdrop.jpg',
    videoUrl: 'https://example.com/video.m3u8'
  });
});

describe('User Profile Endpoints', () => {
  describe('GET /api/user/profile', () => {
    it('Debe obtener perfil del usuario', async () => {
      const res = await request(app)
        .get('/api/user/profile')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('user@test.com');
    });

    it('No debe obtener perfil sin autenticación', async () => {
      const res = await request(app).get('/api/user/profile');

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/user/profile', () => {
    it('Debe actualizar perfil', async () => {
      const res = await request(app)
        .put('/api/user/profile')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Updated Name'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.name).toBe('Updated Name');
    });

    it('Debe validar email al actualizar', async () => {
      const res = await request(app)
        .put('/api/user/profile')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          email: 'invalid-email'
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('PUT /api/user/change-password', () => {
    it('Debe cambiar contraseña con contraseña actual correcta', async () => {
      const res = await request(app)
        .put('/api/user/change-password')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          currentPassword: 'password123',
          newPassword: 'newpassword123'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      // Verificar que puede hacer login con la nueva contraseña
      const loginRes = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'user@test.com',
          password: 'newpassword123'
        });

      expect(loginRes.statusCode).toBe(200);
    });

    it('No debe cambiar contraseña con contraseña actual incorrecta', async () => {
      const res = await request(app)
        .put('/api/user/change-password')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          currentPassword: 'wrongpassword',
          newPassword: 'newpassword123'
        });

      expect(res.statusCode).toBe(401);
    });
  });
});

describe('Watchlist Endpoints', () => {
  describe('GET /api/user/watchlist', () => {
    beforeEach(async () => {
      await Watchlist.create({
        userId,
        contentId: testContent._id,
        status: 'watching'
      });
    });

    it('Debe obtener watchlist del usuario', async () => {
      const res = await request(app)
        .get('/api/user/watchlist')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].contentId.title).toBe('Test Movie');
    });

    it('Debe filtrar watchlist por status', async () => {
      const res = await request(app)
        .get('/api/user/watchlist')
        .set('Authorization', `Bearer ${userToken}`)
        .query({ status: 'watching' });

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].status).toBe('watching');
    });
  });

  describe('POST /api/user/watchlist/:contentId', () => {
    it('Debe agregar contenido a watchlist', async () => {
      const res = await request(app)
        .post(`/api/user/watchlist/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          status: 'plan-to-watch'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('plan-to-watch');
    });

    it('No debe agregar contenido duplicado', async () => {
      // Agregar primero
      await request(app)
        .post(`/api/user/watchlist/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      // Intentar agregar de nuevo
      const res = await request(app)
        .post(`/api/user/watchlist/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(400);
    });

    it('No debe agregar contenido inexistente', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .post(`/api/user/watchlist/${fakeId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/user/watchlist/:contentId', () => {
    beforeEach(async () => {
      await Watchlist.create({
        userId,
        contentId: testContent._id,
        status: 'watching'
      });
    });

    it('Debe actualizar item de watchlist', async () => {
      const res = await request(app)
        .put(`/api/user/watchlist/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          status: 'completed',
          notes: 'Great movie!'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.status).toBe('completed');
      expect(res.body.data.notes).toBe('Great movie!');
    });
  });

  describe('DELETE /api/user/watchlist/:contentId', () => {
    beforeEach(async () => {
      await Watchlist.create({
        userId,
        contentId: testContent._id,
        status: 'watching'
      });
    });

    it('Debe eliminar de watchlist', async () => {
      const res = await request(app)
        .delete(`/api/user/watchlist/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const watchlistItem = await Watchlist.findOne({
        userId,
        contentId: testContent._id
      });
      expect(watchlistItem).toBeNull();
    });
  });
});

describe('Watch History Endpoints', () => {
  describe('POST /api/user/watch-history/:contentId', () => {
    it('Debe agregar al historial', async () => {
      const res = await request(app)
        .post(`/api/user/watch-history/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          progress: 50
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const user = await User.findById(userId);
      expect(user.watchHistory).toHaveLength(1);
      expect(user.watchHistory[0].progress).toBe(50);
    });

    it('Debe actualizar historial existente', async () => {
      // Agregar primero
      await request(app)
        .post(`/api/user/watch-history/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ progress: 25 });

      // Actualizar
      await request(app)
        .post(`/api/user/watch-history/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ progress: 75 });

      const user = await User.findById(userId);
      expect(user.watchHistory).toHaveLength(1);
      expect(user.watchHistory[0].progress).toBe(75);
    });
  });

  describe('GET /api/user/watch-history', () => {
    beforeEach(async () => {
      await request(app)
        .post(`/api/user/watch-history/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`);
    });

    it('Debe obtener historial', async () => {
      const res = await request(app)
        .get('/api/user/watch-history')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
    });
  });

  describe('DELETE /api/user/watch-history', () => {
    beforeEach(async () => {
      await request(app)
        .post(`/api/user/watch-history/${testContent._id}`)
        .set('Authorization', `Bearer ${userToken}`);
    });

    it('Debe limpiar historial', async () => {
      const res = await request(app)
        .delete('/api/user/watch-history')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);

      const user = await User.findById(userId);
      expect(user.watchHistory).toHaveLength(0);
    });
  });
});

describe('User Stats Endpoints', () => {
  describe('GET /api/user/stats', () => {
    beforeEach(async () => {
      await Watchlist.create({
        userId,
        contentId: testContent._id,
        status: 'watching'
      });
    });

    it('Debe obtener estadísticas del usuario', async () => {
      const res = await request(app)
        .get('/api/user/stats')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('watchlistCount');
      expect(res.body.data).toHaveProperty('reviewsCount');
      expect(res.body.data.watchlistCount).toBe(1);
    });
  });
});