require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('../config/database');
const Content = require('../models/Content');
const Episode = require('../models/Episode');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// URLs de video HLS públicos y legales
const DEMO_VIDEO_HLS = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const DEMO_VIDEO_HLS_2 = 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8';

// Helper para generar slug
function generateSlug(title) {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

const seedData = async () => {
  try {
    await connectDatabase();

    console.log('🔄 Eliminando colección contents...');
    try {
      await mongoose.connection.db.collection('contents').drop();
      console.log('✅ Colección contents eliminada');
    } catch (err) {
      console.log('⚠️  Colección contents no existía');
    }

    // Limpiar otras colecciones
    await Episode.deleteMany();
    await User.deleteMany();

    console.log('🗑️  Base de datos limpiada');

    // Crear admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@saminet.com',
      password: adminPassword,
      role: 'admin',
      verified: true
    });

    console.log('👤 Usuario admin creado');

    // Crear contenido con slugs pre-generados
    const contentsData = [
      {
        title: 'Cosmic Warriors',
        description: 'Una épica aventura espacial donde guerreros de diferentes galaxias deben unirse para enfrentar una amenaza cósmica ancestral.',
        type: 'anime',
        genre: ['Acción', 'Ciencia Ficción', 'Aventura'],
        year: 2024,
        rating: 4.8,
        poster: 'https://images.unsplash.com/photo-1569701813229-33284b643e3c?w=400',
        backdrop: 'https://images.unsplash.com/photo-1732631486925-8f7e9924f993?w=1920',
        videoUrl: DEMO_VIDEO_HLS,
        trailer: DEMO_VIDEO_HLS,
        cast: ['Takeshi Yamamoto', 'Sakura Tanaka', 'Kenji Nakamura'],
        director: 'Hiroshi Miyazaki',
        originalLanguage: 'Japonés',
        maturityRating: '16+',
        views: 2500000,
        trending: true,
        featured: true,
        createdBy: admin._id
      },
      {
        title: 'El Reino Olvidado',
        description: 'En un mundo de fantasía medieval, un joven campesino descubre que es el heredero de un reino perdido y debe reclamar su trono.',
        type: 'series',
        genre: ['Fantasía', 'Drama', 'Aventura'],
        year: 2024,
        rating: 4.6,
        poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400',
        backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920',
        videoUrl: DEMO_VIDEO_HLS,
        trailer: DEMO_VIDEO_HLS,
        cast: ['Carlos Martínez', 'Laura García', 'Miguel Ángel Torres'],
        director: 'Ana Rodríguez',
        originalLanguage: 'Español',
        maturityRating: '13+',
        views: 1800000,
        trending: true,
        featured: false,
        createdBy: admin._id
      },
      {
        title: 'Código Negro',
        description: 'Un thriller de espionaje donde un hacker debe infiltrarse en la red más segura del mundo para detener un ataque cibernético global.',
        type: 'movie',
        genre: ['Thriller', 'Acción', 'Tecnología'],
        year: 2024,
        rating: 4.3,
        duration: '2h 15min',
        poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
        backdrop: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920',
        videoUrl: DEMO_VIDEO_HLS_2,
        trailer: DEMO_VIDEO_HLS_2,
        cast: ['John Smith', 'Emily Chen', 'Robert Johnson'],
        director: 'David Anderson',
        originalLanguage: 'Inglés',
        maturityRating: '16+',
        views: 3200000,
        trending: true,
        featured: true,
        createdBy: admin._id
      },
      {
        title: 'Dragon Heart Academy',
        description: 'En una academia de artes marciales místicas, estudiantes aprenden a canalizar el poder de los dragones ancestrales.',
        type: 'anime',
        genre: ['Acción', 'Fantasía', 'Escolar'],
        year: 2023,
        rating: 4.7,
        poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400',
        backdrop: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=1920',
        videoUrl: DEMO_VIDEO_HLS,
        trailer: DEMO_VIDEO_HLS,
        cast: ['Yuki Tanaka', 'Ryu Yamada', 'Mei Kobayashi'],
        director: 'Kenji Watanabe',
        originalLanguage: 'Japonés',
        maturityRating: '13+',
        views: 2100000,
        trending: false,
        featured: false,
        createdBy: admin._id
      },
      {
        title: 'Sombras de Manhattan',
        description: 'Un detective privado investiga una serie de asesinatos que parecen estar conectados con su pasado oscuro.',
        type: 'series',
        genre: ['Crimen', 'Drama', 'Misterio'],
        year: 2024,
        rating: 4.5,
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
        backdrop: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1920',
        videoUrl: DEMO_VIDEO_HLS,
        trailer: DEMO_VIDEO_HLS,
        cast: ['Michael Davis', 'Sarah Williams', 'James Brown'],
        director: 'Christopher Nolan Jr.',
        originalLanguage: 'Inglés',
        maturityRating: '18+',
        views: 1500000,
        trending: false,
        featured: true,
        createdBy: admin._id
      },
      {
        title: 'La Última Misión',
        description: 'Un astronauta debe completar una peligrosa misión para salvar a la humanidad de una extinción inminente.',
        type: 'movie',
        genre: ['Ciencia Ficción', 'Drama', 'Aventura'],
        year: 2024,
        rating: 4.9,
        duration: '2h 45min',
        poster: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
        backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920',
        videoUrl: DEMO_VIDEO_HLS_2,
        trailer: DEMO_VIDEO_HLS_2,
        cast: ['Tom Harrison', 'Jessica Lee', 'David Kim'],
        director: 'Steven Richards',
        originalLanguage: 'Inglés',
        maturityRating: 'PG-13',
        views: 4500000,
        trending: true,
        featured: true,
        createdBy: admin._id
      },
      {
        title: 'Neon City',
        description: 'En una metrópolis futurista, un grupo de rebeldes lucha contra una corporación que controla la ciudad con tecnología de vigilancia.',
        type: 'anime',
        genre: ['Cyberpunk', 'Acción', 'Ciencia Ficción'],
        year: 2023,
        rating: 4.4,
        poster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        backdrop: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920',
        videoUrl: DEMO_VIDEO_HLS,
        trailer: DEMO_VIDEO_HLS,
        cast: ['Akira Tanaka', 'Rei Ayanami', 'Shinji Ikari'],
        director: 'Makoto Shinkai',
        originalLanguage: 'Japonés',
        maturityRating: '16+',
        views: 1900000,
        trending: false,
        featured: false,
        createdBy: admin._id
      },
      {
        title: 'Amor en París',
        description: 'Una romántica comedia sobre dos desconocidos que se encuentran en París y viven una aventura de amor inolvidable.',
        type: 'movie',
        genre: ['Romance', 'Comedia', 'Drama'],
        year: 2024,
        rating: 4.1,
        duration: '1h 55min',
        poster: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
        backdrop: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1920',
        videoUrl: DEMO_VIDEO_HLS_2,
        trailer: DEMO_VIDEO_HLS_2,
        cast: ['Sophie Laurent', 'Pierre Dubois', 'Marie Blanc'],
        director: 'Jean-Luc Martin',
        originalLanguage: 'Francés',
        maturityRating: 'PG',
        views: 980000,
        trending: false,
        featured: false,
        createdBy: admin._id
      }
    ];

    // Generar slugs para cada contenido
    const contentsWithSlugs = contentsData.map(content => ({
      ...content,
      slug: generateSlug(content.title)
    }));

    // Insertar contenido uno por uno para asegurar que el middleware funcione
    const createdContent = [];
    for (const contentData of contentsWithSlugs) {
      const content = await Content.create(contentData);
      createdContent.push(content);
    }

    console.log(`✅ ${createdContent.length} contenidos creados`);

    // Crear episodios para series/animes
    const episodes = [];
    createdContent
      .filter(c => c.type === 'series' || c.type === 'anime')
      .forEach(content => {
        // Temporada 1
        for (let i = 1; i <= 8; i++) {
          episodes.push({
            contentId: content._id,
            season: 1,
            episodeNumber: i,
            title: `Episodio ${i}: ${getEpisodeTitle(content.title, i)}`,
            description: `En este episodio emocionante de ${content.title}, los protagonistas enfrentan nuevos desafíos y revelaciones sorprendentes.`,
            duration: content.type === 'anime' ? '24:00' : '45:00',
            thumbnail: content.backdrop,
            videoUrl: DEMO_VIDEO_HLS,
            airDate: new Date(2024, 0, i * 7)
          });
        }
      });

    if (episodes.length > 0) {
      await Episode.insertMany(episodes);
      console.log(`✅ ${episodes.length} episodios creados`);
    }

    console.log('\n🎉 Seed completado exitosamente!');
    console.log('\n📋 Credenciales de Admin:');
    console.log('   Email: admin@saminet.com');
    console.log('   Password: admin123');
    console.log('\n🚀 Puedes iniciar el servidor con: npm run dev\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error);
    process.exit(1);
  }
};

function getEpisodeTitle(seriesTitle, episodeNumber) {
  const titles = {
    1: 'El Comienzo',
    2: 'Nuevos Aliados',
    3: 'El Primer Desafío',
    4: 'Secretos Revelados',
    5: 'La Traición',
    6: 'Punto de Quiebre',
    7: 'La Batalla Final - Parte 1',
    8: 'La Batalla Final - Parte 2'
  };
  return titles[episodeNumber] || `Capítulo ${episodeNumber}`;
}

seedData();