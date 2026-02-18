# 🎬 SamiNet - Plataforma de Streaming

**SamiNet** es una plataforma de streaming tipo Netflix/Crunchyroll para películas, series y anime, construida con React, Tailwind CSS y animaciones modernas.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Stack Tecnológico](#stack-tecnológico)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación y Setup](#instalación-y-setup)
- [Variables de Entorno](#variables-de-entorno)
- [Scripts Disponibles](#scripts-disponibles)
- [Arquitectura Backend](#arquitectura-backend)
- [API Endpoints](#api-endpoints)
- [Seguridad](#seguridad)
- [Testing](#testing)
- [Despliegue](#despliegue)
- [Contenido Legal](#contenido-legal)
- [Mejoras Futuras](#mejoras-futuras)

---

## ✨ Características

### Frontend
- ✅ Autenticación de usuarios (JWT simulado)
- ✅ Catálogo de contenido con filtros avanzados
- ✅ Reproductor de video HLS con controles personalizados
- ✅ Sistema de búsqueda en tiempo real
- ✅ Watchlist / Lista de favoritos
- ✅ Sistema de reseñas y calificaciones
- ✅ Panel de administración
- ✅ Modo oscuro/claro
- ✅ Diseño responsive
- ✅ Animaciones fluidas con Motion (Framer Motion)
- ✅ Skeleton loaders para mejor UX
- ✅ Lazy loading de imágenes

### Backend (Ejemplo de implementación)
- 🔐 Autenticación JWT (access + refresh tokens)
- 🗄️ MongoDB con Mongoose
- 📦 Almacenamiento en S3/Cloudinary
- 🔒 Seguridad con Helmet, CORS, rate limiting
- ✅ Validación con express-validator
- 🎯 Middleware de autenticación y autorización

---

## 🛠 Stack Tecnológico

### Frontend
```json
{
  "core": ["React 18", "TypeScript", "Vite"],
  "styling": ["Tailwind CSS 4.0"],
  "animations": ["Motion (Framer Motion)", "GSAP", "Lottie"],
  "routing": ["React Router v6"],
  "state": ["React Query / TanStack Query"],
  "video": ["HLS.js", "Video.js"],
  "ui": ["shadcn/ui", "Lucide Icons"]
}
```

### Backend (Referencia)
```json
{
  "runtime": "Node.js 18+",
  "framework": "Express.js",
  "database": "MongoDB Atlas + Mongoose",
  "auth": ["JWT", "bcrypt", "cookie-parser"],
  "storage": ["AWS S3", "Cloudinary"],
  "security": ["helmet", "cors", "express-rate-limit"],
  "validation": ["express-validator"]
}
```

---

## 📁 Estructura del Proyecto

```
saminet/
├── frontend/                    # Aplicación React (Esta implementación)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/             # Componentes shadcn/ui
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ContentCard.tsx
│   │   │   ├── ContentRow.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── VideoPlayer.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── data/
│   │   │   └── mockContent.ts  # Datos de ejemplo
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Browse.tsx
│   │   │   ├── ContentDetail.tsx
│   │   │   ├── Watch.tsx
│   │   │   ├── Search.tsx
│   │   │   ├── Watchlist.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── styles/
│   │   │   └── globals.css
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # Servidor Node.js + Express (Implementar)
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js     # Conexión MongoDB
│   │   │   ├── cloudinary.js   # Config Cloudinary
│   │   │   └── s3.js           # Config AWS S3
│   │   ├── models/
│   │   │   ├── User.js         # Schema de Usuario
│   │   │   ├── Content.js      # Schema de Contenido
│   │   │   ├── Episode.js      # Schema de Episodio
│   │   │   ├── Review.js       # Schema de Reseña
│   │   │   └── Watchlist.js    # Schema de Lista
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── contentController.js
│   │   │   ├── userController.js
│   │   │   ├── reviewController.js
│   │   │   └── adminController.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── content.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── review.routes.js
│   │   │   └── admin.routes.js
│   │   ├── middleware/
│   │   │   ├── auth.js         # Verificación JWT
│   │   │   ├── isAdmin.js      # Check rol admin
│   │   │   ├── validate.js     # Validación inputs
│   │   │   ├── errorHandler.js # Manejo de errores
│   │   │   └── rateLimiter.js  # Rate limiting
│   │   ├── utils/
│   │   │   ├── jwt.js          # Generar/verificar tokens
│   │   │   ├── email.js        # Envío de emails
│   │   │   └── upload.js       # Upload archivos
│   │   ├── scripts/
│   │   │   └── seed.js         # Poblar DB con datos
│   │   ├── tests/
│   │   │   ├── auth.test.js
│   │   │   ├── content.test.js
│   │   │   └── user.test.js
│   │   ├── app.js              # Config Express
│   │   └── server.js           # Entry point
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml           # Contenedores para desarrollo
└── README.md                    # Este archivo
```

---

## 🚀 Instalación y Setup

### Requisitos Previos
- Node.js 18+ 
- npm o yarn
- MongoDB Atlas account (o MongoDB local)
- Cuenta de Cloudinary o AWS S3 (para producción)

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tuusuario/saminet.git
cd saminet
```

### 2. Instalar Dependencias del Frontend

La aplicación actual funciona standalone. Para desarrollo:

```bash
npm install
```

### 3. Configurar Variables de Entorno

Ver sección [Variables de Entorno](#variables-de-entorno)

### 4. Iniciar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 5. Setup con Docker (Completo con Backend)

```bash
docker-compose up -d
```

Esto levantará:
- Frontend en puerto 5173
- Backend en puerto 5000
- MongoDB en puerto 27017

---

## 🔐 Variables de Entorno

### Frontend (.env)
```env
# No se requieren variables para la versión demo actual
# En producción:
VITE_API_URL=http://localhost:5000/api
VITE_APP_ENV=development
```

### Backend (.env.example)
```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

# Database
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/saminet?retryWrites=true&w=majority

# JWT Secrets
JWT_SECRET=tu_jwt_secret_super_seguro_aqui_min_32_caracteres
JWT_REFRESH_SECRET=tu_refresh_secret_super_seguro_aqui_min_32_caracteres
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Cloudinary (para imágenes/thumbnails)
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret

# AWS S3 (para videos HLS)
AWS_ACCESS_KEY_ID=tu_access_key
AWS_SECRET_ACCESS_KEY=tu_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=saminet-videos

# Email (opcional - para verificación)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_app_password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Otras
BCRYPT_ROUNDS=10
```

---

## 📜 Scripts Disponibles

### Frontend
```bash
npm run dev          # Desarrollo con hot reload
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linter
```

### Backend (cuando lo implementes)
```bash
npm run dev          # Desarrollo con nodemon
npm start            # Producción
npm test             # Correr tests
npm run test:watch   # Tests en modo watch
npm run seed         # Poblar base de datos
npm run migrate      # Migraciones
```

---

## 🏗 Arquitectura Backend

### Modelos de Base de Datos (MongoDB + Mongoose)

#### User Model
```javascript
{
  name: String,
  email: String (unique, required),
  password: String (hashed con bcrypt),
  role: String (enum: ['user', 'admin']),
  avatar: String,
  watchlist: [ObjectId] (ref: Content),
  watchHistory: [{
    contentId: ObjectId,
    watchedAt: Date,
    progress: Number
  }],
  verified: Boolean,
  verificationToken: String,
  refreshTokens: [String],
  createdAt: Date,
  updatedAt: Date
}
```

#### Content Model
```javascript
{
  title: String (required),
  description: String,
  type: String (enum: ['movie', 'series', 'anime']),
  genre: [String],
  year: Number,
  rating: Number,
  duration: String,
  poster: String (URL),
  backdrop: String (URL),
  videoUrl: String (HLS URL),
  trailer: String (URL),
  cast: [String],
  director: String,
  language: String,
  maturityRating: String,
  views: Number,
  trending: Boolean,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Episode Model
```javascript
{
  contentId: ObjectId (ref: Content),
  season: Number,
  episodeNumber: Number,
  title: String,
  description: String,
  duration: String,
  thumbnail: String,
  videoUrl: String (HLS),
  airDate: Date,
  views: Number
}
```

#### Review Model
```javascript
{
  userId: ObjectId (ref: User),
  contentId: ObjectId (ref: Content),
  rating: Number (1-5),
  comment: String,
  likes: Number,
  dislikes: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Middleware

#### auth.js - Verificación JWT
```javascript
const jwt = require('jsonwebtoken');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new Error();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Por favor autentícate' });
  }
};

module.exports = auth;
```

#### isAdmin.js - Verificación de Admin
```javascript
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }
  next();
};

module.exports = isAdmin;
```

#### validate.js - Validación con express-validator
```javascript
const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = validate;
```

---

## 🔌 API Endpoints

### Autenticación
```
POST   /api/auth/register         # Registrar nuevo usuario
POST   /api/auth/login            # Iniciar sesión
POST   /api/auth/logout           # Cerrar sesión
POST   /api/auth/refresh          # Refresh access token
POST   /api/auth/verify-email     # Verificar email
POST   /api/auth/forgot-password  # Solicitar reset password
POST   /api/auth/reset-password   # Resetear password
```

### Contenido
```
GET    /api/content               # Obtener todo el contenido (con filtros)
GET    /api/content/:id           # Obtener contenido por ID
GET    /api/content/:id/episodes  # Obtener episodios de una serie
GET    /api/content/trending      # Contenido en tendencia
GET    /api/content/featured      # Contenido destacado
GET    /api/content/search?q=     # Buscar contenido
POST   /api/content               # Crear contenido (admin)
PUT    /api/content/:id           # Actualizar contenido (admin)
DELETE /api/content/:id           # Eliminar contenido (admin)
```

### Usuario
```
GET    /api/user/profile          # Obtener perfil
PUT    /api/user/profile          # Actualizar perfil
GET    /api/user/watchlist        # Obtener watchlist
POST   /api/user/watchlist        # Agregar a watchlist
DELETE /api/user/watchlist/:id    # Eliminar de watchlist
GET    /api/user/history          # Historial de visualización
POST   /api/user/history          # Actualizar progreso
```

### Reseñas
```
GET    /api/reviews/:contentId    # Obtener reseñas de contenido
POST   /api/reviews               # Crear reseña
PUT    /api/reviews/:id           # Actualizar reseña
DELETE /api/reviews/:id           # Eliminar reseña
POST   /api/reviews/:id/like      # Dar like a reseña
```

### Admin
```
GET    /api/admin/stats           # Estadísticas del sistema
GET    /api/admin/users           # Listar todos los usuarios
PUT    /api/admin/users/:id       # Actualizar usuario
DELETE /api/admin/users/:id       # Eliminar usuario
GET    /api/admin/analytics       # Analíticas detalladas
```

### Ejemplo de Request/Response

#### POST /api/auth/register
**Request:**
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "6543210abcdef",
      "name": "Juan Pérez",
      "email": "juan@example.com",
      "role": "user"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### GET /api/content?type=anime&genre=Acción&page=1&limit=10
**Response (200):**
```json
{
  "success": true,
  "data": {
    "content": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 45,
      "pages": 5
    }
  }
}
```

---

## 🔒 Seguridad

### Implementaciones de Seguridad

#### 1. Helmet.js - Headers HTTP seguros
```javascript
const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      mediaSrc: ["'self'", "https:"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

#### 2. CORS Configurado
```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
  optionsSuccessStatus: 200
}));
```

#### 3. Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por ventana
  message: 'Demasiadas peticiones, intenta de nuevo más tarde'
});

app.use('/api/', limiter);
```

#### 4. Sanitización de Inputs
```javascript
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');

app.use(mongoSanitize()); // Prevenir NoSQL injection
app.use(xss()); // Prevenir XSS
```

#### 5. Passwords con bcrypt
```javascript
const bcrypt = require('bcryptjs');

// Hashear password
const hashedPassword = await bcrypt.hash(password, 10);

// Verificar password
const isMatch = await bcrypt.compare(password, user.password);
```

#### 6. JWT con Access + Refresh Tokens
```javascript
// Access token (corta vida - 15min)
const accessToken = jwt.sign(
  { userId: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);

// Refresh token (larga vida - 7 días)
const refreshToken = jwt.sign(
  { userId: user._id },
  process.env.JWT_REFRESH_SECRET,
  { expiresIn: '7d' }
);

// Enviar refresh token en httpOnly cookie
res.cookie('refreshToken', refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

### Mejores Prácticas
- ✅ Usar HTTPS en producción (obligatorio)
- ✅ Nunca exponer secrets en el código
- ✅ Validar y sanitizar todos los inputs
- ✅ Implementar rate limiting en todos los endpoints
- ✅ Logs de seguridad y monitoreo
- ✅ Actualizar dependencias regularmente
- ✅ Implementar CSP (Content Security Policy)
- ✅ Protección contra CSRF
- ✅ Validación de tipos MIME para uploads

---

## 🧪 Testing

### Setup de Tests (Backend)

```bash
npm install --save-dev jest supertest @types/jest
```

### Ejemplo de Test de Integración

#### tests/auth.test.js
```javascript
const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');

describe('Auth Endpoints', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    it('debe registrar un nuevo usuario', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user).toHaveProperty('id');
      expect(res.body.data).toHaveProperty('accessToken');
    });

    it('debe fallar con email duplicado', async () => {
      await User.create({
        name: 'Existing User',
        email: 'test@example.com',
        password: 'hashedpassword'
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    it('debe loguear usuario existente', async () => {
      // Crear usuario primero
      await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Password123!'
        });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveProperty('accessToken');
    });
  });
});
```

### Correr Tests
```bash
npm test              # Todos los tests
npm test -- --watch   # Modo watch
npm test auth         # Tests específicos
```

---

## 🌍 Despliegue

### Frontend - Vercel

1. **Preparar proyecto:**
```bash
npm run build
```

2. **Desplegar a Vercel:**
```bash
npm install -g vercel
vercel login
vercel --prod
```

3. **Configurar variables de entorno en Vercel:**
- Ve a tu proyecto → Settings → Environment Variables
- Agrega `VITE_API_URL`

### Backend - Render / Railway / Heroku

#### Opción 1: Render
1. Conecta tu repositorio GitHub
2. Configura build command: `npm install`
3. Start command: `npm start`
4. Agrega variables de entorno

#### Opción 2: Railway
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

#### Opción 3: Heroku
```bash
heroku login
heroku create saminet-api
git push heroku main
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=...
```

### Base de Datos - MongoDB Atlas

1. Crea cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un cluster gratuito
3. Configura Network Access (IP Whitelist)
4. Crea usuario de base de datos
5. Obtén connection string
6. Agrega a variables de entorno

### Storage - Cloudinary / AWS S3

#### Cloudinary (Recomendado para imágenes)
1. Crea cuenta en [Cloudinary](https://cloudinary.com/)
2. Obtén credentials del Dashboard
3. Configura variables de entorno

#### AWS S3 (Para videos HLS)
1. Crea bucket en S3
2. Configura CORS
3. Crea usuario IAM con permisos S3
4. Obtén access keys
5. Configura variables de entorno

### Docker Production

```dockerfile
# Dockerfile para Backend
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGO_URI=${MONGO_URI}
      - JWT_SECRET=${JWT_SECRET}
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

---

## ⚖️ Contenido Legal

### ⚠️ IMPORTANTE: Uso Legal del Contenido

**Este proyecto es una demostración educativa**. El código está diseñado para construir una plataforma de streaming, pero debes tener en cuenta lo siguiente:

#### ❌ NO Permitido:
- Distribuir contenido con copyright sin permiso
- Usar videos/películas/series sin licencia
- Almacenar contenido pirateado
- Infringir derechos de autor

#### ✅ Permitido:
1. **Contenido Propio**: Videos y medios que tú mismo hayas creado
2. **Licencias Creative Commons**: Contenido con licencia abierta
3. **APIs Legales**: Embeds de YouTube, Vimeo, etc.
4. **Contenido Licenciado**: Medios para los cuales has obtenido derechos
5. **Demo/Testing**: Videos de prueba públicos y legales

#### 🎯 Soluciones Legales:

##### 1. Usar APIs de Plataformas Legales
```javascript
// YouTube Player API
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  allowFullScreen
/>

// Vimeo Player API
<iframe
  src="https://player.vimeo.com/video/VIDEO_ID"
  allowFullScreen
/>
```

##### 2. Usar Contenido con Licencia Creative Commons
- [Internet Archive](https://archive.org/)
- [Pexels Videos](https://www.pexels.com/videos/)
- [Pixabay Videos](https://pixabay.com/videos/)

##### 3. Crear Tu Propio Contenido
- Podcasts
- Tutoriales
- Vlogs
- Documentales propios

##### 4. Obtener Licencias Comerciales
- Contactar distribuidores de contenido
- Negociar acuerdos de licenciamiento
- Usar plataformas como [Vimeo OTT](https://vimeo.com/ott)

### 📝 Recomendaciones

1. **Consulta Legal**: Consulta con un abogado especializado en propiedad intelectual
2. **Términos de Servicio**: Implementa ToS claros sobre contenido permitido
3. **DMCA Compliance**: Implementa sistema de notificación DMCA
4. **Moderación**: Sistema de reportes y moderación de contenido
5. **Verificación de Usuarios**: KYC para creadores de contenido

---

## 🎨 Tips de UX y Animaciones

### Animaciones Fluidas con Motion

```javascript
// Page transitions
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  {/* Contenido */}
</motion.div>

// Staggered children
<motion.div
  variants={{
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
    />
  ))}
</motion.div>
```

### Skeleton Loaders
```javascript
import { Skeleton } from './ui/skeleton';

{loading ? (
  <Skeleton className="w-48 h-72 rounded-lg" />
) : (
  <ContentCard content={content} />
)}
```

### Lazy Loading de Imágenes
```javascript
<img
  src={image}
  alt={title}
  loading="lazy"
  className="w-full h-full object-cover"
/>
```

### Virtualización de Listas Largas
```bash
npm install react-window
```

```javascript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length}
  itemSize={200}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>
      <ContentCard content={items[index]} />
    </div>
  )}
</FixedSizeList>
```

### Performance Tips
- Usar `transform` y `opacity` para animaciones (GPU accelerated)
- Implementar `will-change` para elementos que animarán
- Usar `transform: translateZ(0)` para forzar GPU layer
- Debounce en búsquedas
- Throttle en scroll events
- Code splitting con React.lazy()
- Prefetch de contenido relacionado

---

## 🚀 Mejoras Futuras

### Funcionalidades
- [ ] Sistema de suscripciones (Stripe/PayPal)
- [ ] Perfiles múltiples por cuenta
- [ ] Control parental y restricciones
- [ ] Sistema de recomendaciones con ML
- [ ] Soporte multi-idioma (i18n)
- [ ] Subtítulos y captions (WebVTT)
- [ ] Descarga offline (PWA)
- [ ] Watch parties (ver con amigos)
- [ ] Social features (compartir, comentar)
- [ ] Notificaciones push
- [ ] Email notifications (nuevos episodios)
- [ ] Modo cine (theater mode)
- [ ] Historial de visualización con resume
- [ ] Continue watching
- [ ] Chromecast / AirPlay support

### Técnicas
- [ ] Server-Side Rendering (Next.js)
- [ ] GraphQL API (Apollo)
- [ ] Microservicios
- [ ] Redis para caching
- [ ] Elasticsearch para búsquedas
- [ ] CDN para contenido estático
- [ ] Video transcoding (FFmpeg)
- [ ] Adaptive bitrate streaming
- [ ] DRM (Digital Rights Management)
- [ ] Analytics avanzados (Mixpanel, Amplitude)
- [ ] Logging centralizado (ELK Stack)
- [ ] Monitoring (Prometheus + Grafana)
- [ ] CI/CD pipelines (GitHub Actions)
- [ ] E2E testing (Cypress/Playwright)
- [ ] WebSockets para real-time features

### Optimizaciones
- [ ] Image optimization (Next.js Image, Sharp)
- [ ] Lazy loading routes
- [ ] Service Workers avanzados
- [ ] Bundle optimization
- [ ] Database indexing
- [ ] Query optimization
- [ ] Load balancing
- [ ] Auto-scaling

---

## 👥 Contribuir

¿Quieres contribuir? ¡Genial!

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva funcionalidad'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [MIT License](LICENSE).

---

## 📞 Contacto

- Website: [saminet.dev](https://saminet.dev)
- Email: soporte@saminet.dev
- GitHub: [@tuusuario](https://github.com/tuusuario)

---

## 🙏 Agradecimientos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Motion](https://motion.dev/) - Animaciones
- [HLS.js](https://github.com/video-dev/hls.js/) - Video streaming
- [Unsplash](https://unsplash.com/) - Imágenes de demo

---

**¡Disfruta construyendo tu plataforma de streaming!** 🎬🍿

Para preguntas o soporte, abre un issue en GitHub.
