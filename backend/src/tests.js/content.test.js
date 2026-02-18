const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const Content = require('../models/Content');
const connectDatabase = require('../config/database');
const mongoose = require('mongoose');

process.env.NODE_ENV = 'test';
process.env.MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/saminet-test';

let adminToken;
let adminUser;

beforeAll(async () => {
  await connectDatabase();

  // Crear admin user
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin'
  });

  adminUser = admin;

  const loginRes = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'admin@test.com',
      password: 'admin123'
    });

  adminToken = loginRes.body.data.accessToken;
});

afterAll(async () => {
  await mongoose.connection.close();
});

beforeEach(async () => {
  await Content.deleteMany({});
});

describe('Content Endpoints', () => {
  describe('GET /api/content', () => {
    beforeEach(async () => {
      await Content.create([
        {
          title: 'Test Movie',
          description: 'Test description',
          type: 'movie',
          genre: ['Acción'],
          year: 2024,
          poster: 'https://example.com/poster.jpg',
          backdrop: 'https://example.com/backdrop.jpg',
          videoUrl: 'https://example.com/video.m3u8',
          createdBy: adminUser._id
        },
        {
          title: 'Test Series',
          description: 'Test series description',
          type: 'series',
          genre: ['Drama'],
          year: 2024,
          poster: 'https://example.com/poster2.jpg',
          backdrop: 'https://example.com/backdrop2.jpg',
          videoUrl: 'https://example.com/video2.m3u8',
          createdBy: adminUser._id
        }
      ]);
    });

    it('Debe obtener todo el contenido', async () => {
      const res = await request(app).get('/api/content');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
    });

    it('Debe filtrar por tipo', async () => {
      const res = await request(app)
        .get('/api/content')
        .query({ type: 'movie' });

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].type).toBe('movie');
    });

    it('Debe filtrar por género', async () => {
        const res = await request(app)
        .get('/api/content')
        .query({ genre: 'Acción' });

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].genre).toContain('Acción');
    });

    it('Debe buscar por título', async () => {
      const res = await request(app)
        .get('/api/content')
        .query({ search: 'Movie' });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('Debe paginar resultados', async () => {
      const res = await request(app)
        .get('/api/content')
        .query({ page: 1, limit: 1 });

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.pagination).toBeDefined();
      expect(res.body.pagination.pages).toBe(2);
    });
  });

  describe('GET /api/content/:id', () => {
    let content;

    beforeEach(async () => {
      content = await Content.create({
        title: 'Test Movie',
        description: 'Test description',
        type: 'movie',
        genre: ['Acción'],
        year: 2024,
        poster: 'https://example.com/poster.jpg',
        backdrop: 'https://example.com/backdrop.jpg',
        videoUrl: 'https://example.com/video.m3u8',
        createdBy: adminUser._id
      });
    });

    it('Debe obtener contenido por ID', async () => {
      const res = await request(app).get(`/api/content/${content._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Movie');
    });

    it('Debe obtener contenido por slug', async () => {
      const res = await request(app).get(`/api/content/${content.slug}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Movie');
    });

    it('Debe retornar 404 si no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).get(`/api/content/${fakeId}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it('Debe incrementar vistas', async () => {
      const initialViews = content.views;
      await request(app).get(`/api/content/${content._id}`);

      const updatedContent = await Content.findById(content._id);
      expect(updatedContent.views).toBe(initialViews + 1);
    });
  });

  describe('GET /api/content/trending', () => {
    beforeEach(async () => {
      await Content.create([
        {
          title: 'Trending Movie',
          description: 'Test description',
          type: 'movie',
          genre: ['Acción'],
          year: 2024,
          poster: 'https://example.com/poster.jpg',
          backdrop: 'https://example.com/backdrop.jpg',
          videoUrl: 'https://example.com/video.m3u8',
          trending: true,
          views: 10000,
          createdBy: adminUser._id
        },
        {
          title: 'Normal Movie',
          description: 'Test description',
          type: 'movie',
          genre: ['Drama'],
          year: 2024,
          poster: 'https://example.com/poster2.jpg',
          backdrop: 'https://example.com/backdrop2.jpg',
          videoUrl: 'https://example.com/video2.m3u8',
          trending: false,
          createdBy: adminUser._id
        }
      ]);
    });

    it('Debe obtener solo contenido trending', async () => {
      const res = await request(app).get('/api/content/trending');

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].trending).toBe(true);
    });
  });

  describe('GET /api/content/search', () => {
    beforeEach(async () => {
      await Content.create({
        title: 'Avengers Endgame',
        description: 'Marvel superheroes save the universe',
        type: 'movie',
        genre: ['Acción', 'Ciencia Ficción'],
        year: 2019,
        poster: 'https://example.com/poster.jpg',
        backdrop: 'https://example.com/backdrop.jpg',
        videoUrl: 'https://example.com/video.m3u8',
        cast: ['Robert Downey Jr.', 'Chris Evans'],
        director: 'Russo Brothers',
        createdBy: adminUser._id
      });
    });

    it('Debe buscar por título', async () => {
      const res = await request(app)
        .get('/api/content/search')
        .query({ q: 'Avengers' });

      expect(res.statusCode).toBe(200);
      expect(res.body.results).toBeGreaterThan(0);
      expect(res.body.data[0].title).toContain('Avengers');
    });

    it('Debe buscar por cast', async () => {
      const res = await request(app)
        .get('/api/content/search')
        .query({ q: 'Robert Downey' });

      expect(res.statusCode).toBe(200);
      expect(res.body.results).toBeGreaterThan(0);
    });

    it('Debe requerir término de búsqueda', async () => {
      const res = await request(app).get('/api/content/search');

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });
});

describe('Admin Content Endpoints', () => {
  describe('POST /api/admin/content', () => {
    it('Debe crear contenido con admin token', async () => {
      const res = await request(app)
        .post('/api/admin/content')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'New Movie',
          description: 'New movie description',
          type: 'movie',
          genre: ['Acción', 'Aventura'],
          year: 2024,
          poster: 'https://example.com/poster.jpg',
          backdrop: 'https://example.com/backdrop.jpg',
          videoUrl: 'https://example.com/video.m3u8'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('New Movie');
    });

    it('No debe crear contenido sin autenticación', async () => {
      const res = await request(app)
        .post('/api/admin/content')
        .send({
          title: 'New Movie',
          description: 'Description',
          type: 'movie',
          genre: ['Acción'],
          year: 2024,
          poster: 'https://example.com/poster.jpg',
          backdrop: 'https://example.com/backdrop.jpg',
          videoUrl: 'https://example.com/video.m3u8'
        });

      expect(res.statusCode).toBe(401);
    });

    it('No debe crear contenido sin campos requeridos', async () => {
      const res = await request(app)
        .post('/api/admin/content')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Incomplete Movie'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/admin/content/:contentId', () => {
    let content;

    beforeEach(async () => {
      content = await Content.create({
        title: 'Original Title',
        description: 'Original description',
        type: 'movie',
        genre: ['Acción'],
        year: 2024,
        poster: 'https://example.com/poster.jpg',
        backdrop: 'https://example.com/backdrop.jpg',
        videoUrl: 'https://example.com/video.m3u8',
        createdBy: adminUser._id
      });
    });

    it('Debe actualizar contenido', async () => {
      const res = await request(app)
        .put(`/api/admin/content/${content._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Updated Title',
          rating: 4.5
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.title).toBe('Updated Title');
      expect(res.body.data.rating).toBe(4.5);
    });
  });

  describe('DELETE /api/admin/content/:contentId', () => {
    let content;

    beforeEach(async () => {
      content = await Content.create({
        title: 'To Delete',
        description: 'Description',
        type: 'movie',
        genre: ['Acción'],
        year: 2024,
        poster: 'https://example.com/poster.jpg',
        backdrop: 'https://example.com/backdrop.jpg',
        videoUrl: 'https://example.com/video.m3u8',
        createdBy: adminUser._id
      });
    });

    it('Debe eliminar contenido', async () => {
      const res = await request(app)
        .delete(`/api/admin/content/${content._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      const deletedContent = await Content.findById(content._id);
      expect(deletedContent).toBeNull();
    });
  });
});
