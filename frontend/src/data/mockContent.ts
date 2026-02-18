// Mock data para desarrollo - En producción esto vendría de MongoDB
export interface Content {
  _id: string;
  title: string;
  description: string;
  type: 'movie' | 'series' | 'anime';
  genre: string[];
  year: number;
  rating: number;
  duration?: string;
  poster: string;
  backdrop: string;
  videoUrl: string;
  trailer?: string;
  episodes?: Episode[];
  cast: string[];
  director: string;
  language: string;
  maturityRating: string;
  views: number;
  trending: boolean;
  featured: boolean;
  createdAt: string;
}

export interface Episode {
  _id: string;
  contentId: string;
  season: number;
  episodeNumber: number;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  airDate: string;
}

export interface Review {
  _id: string;
  userId: string;
  contentId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// URLs de video HLS de prueba (públicos y legales)
const DEMO_VIDEO_HLS = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const DEMO_VIDEO_HLS_2 = 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8';

export const mockContent: Content[] = [
  {
    _id: '1',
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
    language: 'Japonés',
    maturityRating: '16+',
    views: 2500000,
    trending: true,
    featured: true,
    createdAt: '2024-01-15T00:00:00Z',
    episodes: [
      {
        _id: 'e1',
        contentId: '1',
        season: 1,
        episodeNumber: 1,
        title: 'El Despertar',
        description: 'Un joven descubre que posee poderes cósmicos ancestrales.',
        duration: '24:00',
        thumbnail: 'https://images.unsplash.com/photo-1732631486925-8f7e9924f993?w=400',
        videoUrl: DEMO_VIDEO_HLS,
        airDate: '2024-01-15',
      },
      {
        _id: 'e2',
        contentId: '1',
        season: 1,
        episodeNumber: 2,
        title: 'La Primera Batalla',
        description: 'El protagonista enfrenta su primer combate real.',
        duration: '24:00',
        thumbnail: 'https://images.unsplash.com/photo-1732631486925-8f7e9924f993?w=400',
        videoUrl: DEMO_VIDEO_HLS,
        airDate: '2024-01-22',
      },
    ],
  },
  {
    _id: '2',
    title: 'Shadow Protocol',
    description: 'Un agente encubierto debe infiltrarse en una organización criminal internacional para detener un ataque terrorista masivo.',
    type: 'movie',
    genre: ['Acción', 'Thriller', 'Suspenso'],
    year: 2024,
    rating: 4.5,
    duration: '2h 18m',
    poster: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?w=400',
    backdrop: 'https://images.unsplash.com/photo-1645808651017-c5e3018553c7?w=1920',
    videoUrl: DEMO_VIDEO_HLS_2,
    trailer: DEMO_VIDEO_HLS,
    cast: ['John Anderson', 'Maria Rodriguez', 'David Chen'],
    director: 'Michael Bay',
    language: 'Inglés',
    maturityRating: '18+',
    views: 3200000,
    trending: true,
    featured: false,
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    _id: '3',
    title: 'Chronicles of Eternia',
    description: 'En un reino mágico, una joven hechicera debe embarcarse en una misión para salvar su mundo de la oscuridad eterna.',
    type: 'series',
    genre: ['Fantasía', 'Aventura', 'Drama'],
    year: 2023,
    rating: 4.7,
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400',
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920',
    videoUrl: DEMO_VIDEO_HLS,
    cast: ['Emma Stone', 'Tom Holland', 'Benedict Cumberbatch'],
    director: 'Peter Jackson',
    language: 'Inglés',
    maturityRating: '13+',
    views: 4100000,
    trending: true,
    featured: true,
    createdAt: '2023-11-01T00:00:00Z',
    episodes: [
      {
        _id: 'e3',
        contentId: '3',
        season: 1,
        episodeNumber: 1,
        title: 'El Llamado del Destino',
        description: 'Una joven descubre que está destinada a grandes cosas.',
        duration: '52:00',
        thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400',
        videoUrl: DEMO_VIDEO_HLS,
        airDate: '2023-11-01',
      },
    ],
  },
  {
    _id: '4',
    title: 'Tokyo Midnight',
    description: 'Un detective privado investiga casos sobrenaturales en el corazón de Tokio durante las horas más oscuras de la noche.',
    type: 'anime',
    genre: ['Misterio', 'Sobrenatural', 'Drama'],
    year: 2024,
    rating: 4.6,
    poster: 'https://images.unsplash.com/photo-1569701813229-33284b643e3c?w=400',
    backdrop: 'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=1920',
    videoUrl: DEMO_VIDEO_HLS,
    cast: ['Yuki Tanaka', 'Ryo Suzuki'],
    director: 'Shinichiro Watanabe',
    language: 'Japonés',
    maturityRating: '16+',
    views: 1800000,
    trending: false,
    featured: false,
    createdAt: '2024-03-01T00:00:00Z',
    episodes: [],
  },
  {
    _id: '5',
    title: 'The Last Frontier',
    description: 'En un futuro post-apocalíptico, los últimos supervivientes de la humanidad luchan por reconstruir la civilización.',
    type: 'series',
    genre: ['Ciencia Ficción', 'Drama', 'Acción'],
    year: 2024,
    rating: 4.4,
    poster: 'https://images.unsplash.com/photo-1732631486925-8f7e9924f993?w=400',
    backdrop: 'https://images.unsplash.com/photo-1732631486925-8f7e9924f993?w=1920',
    videoUrl: DEMO_VIDEO_HLS_2,
    cast: ['Chris Pratt', 'Zoe Saldana', 'Oscar Isaac'],
    director: 'Denis Villeneuve',
    language: 'Inglés',
    maturityRating: '16+',
    views: 2900000,
    trending: true,
    featured: false,
    createdAt: '2024-02-15T00:00:00Z',
    episodes: [],
  },
  {
    _id: '6',
    title: 'Silent Echoes',
    description: 'Un thriller psicológico sobre una mujer que comienza a experimentar visiones del pasado de su nueva casa.',
    type: 'movie',
    genre: ['Thriller', 'Drama', 'Misterio'],
    year: 2023,
    rating: 4.3,
    duration: '1h 56m',
    poster: 'https://images.unsplash.com/photo-1517486518908-97a5f91b325f?w=400',
    backdrop: 'https://images.unsplash.com/photo-1517486518908-97a5f91b325f?w=1920',
    videoUrl: DEMO_VIDEO_HLS,
    cast: ['Jessica Chastain', 'Michael Fassbender'],
    director: 'Ari Aster',
    language: 'Inglés',
    maturityRating: '18+',
    views: 1500000,
    trending: false,
    featured: false,
    createdAt: '2023-10-01T00:00:00Z',
  },
];

export const mockReviews: Review[] = [
  {
    _id: 'r1',
    userId: 'u1',
    contentId: '1',
    userName: 'Carlos M.',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    rating: 5,
    comment: '¡Increíble! La animación es espectacular y la historia te atrapa desde el primer episodio.',
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    _id: 'r2',
    userId: 'u2',
    contentId: '1',
    userName: 'Ana L.',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana',
    rating: 4,
    comment: 'Muy buena serie, aunque algunos episodios son un poco lentos.',
    createdAt: '2024-01-25T00:00:00Z',
  },
];

// Función para obtener contenido filtrado
export function getFilteredContent(filters: {
  type?: string;
  genre?: string;
  search?: string;
  year?: number;
  trending?: boolean;
}) {
  let filtered = [...mockContent];

  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter(c => c.type === filters.type);
  }

  if (filters.genre) {
    filtered = filtered.filter(c => 
      c.genre.some(g => g.toLowerCase() === filters.genre?.toLowerCase())
    );
  }

  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(search) ||
      c.description.toLowerCase().includes(search)
    );
  }

  if (filters.year) {
    filtered = filtered.filter(c => c.year === filters.year);
  }

  if (filters.trending) {
    filtered = filtered.filter(c => c.trending);
  }

  return filtered;
}

// Función para obtener recomendaciones basadas en géneros vistos
export function getRecommendations(watchedGenres: string[]): Content[] {
  return mockContent
    .filter(c => c.genre.some(g => watchedGenres.includes(g)))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
}
