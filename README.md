# 🎬 SamiNet - Full Stack Streaming Platform

**SamiNet** es una solución integral de streaming de alto rendimiento para películas, series y anime. Este proyecto ha sido desarrollado íntegramente por **Samuel (Sami)**, utilizando las tecnologías más avanzadas del ecosistema web moderno para ofrecer una experiencia cinematográfica, fluida y escalable.

---

## ✨ Características Principales

### 🖥️ Frontend (Experiencia de Usuario)
- **Interfaz Premium**: Diseño inspirado en las mejores plataformas (Netflix/Disney+), con un look dark mode elegante y moderno.
- **Catálogo Dinámico**: Exploración de contenido con filtros en tiempo real por género, tipo (película/serie/anime) y año.
- **Reproductor HLS**: Reproductor de video avanzado que soporta streaming adaptativo (HLS) para una reproducción sin interrupciones.
- **Autenticación Segura**: Sistema de Login y Registro conectado directamente al backend con protección de rutas.
- **Gestión Personalizada**: Lista de favoritos (Watchlist), historial de visualización y sistema de reseñas.
- **Búsqueda Inteligente**: Motor de búsqueda optimizado para encontrar cualquier título al instante.
- **Panel de Administración**: Herramientas exclusivas para gestionar el catálogo, usuarios y analíticas del sistema.

### ⚙️ Backend (Arquitectura de Servidor)
- **API RESTful**: Servidor robusto construido con Node.js y Express.
- **Seguridad de Grado Bancario**: Implementación de JWT (JSON Web Tokens) con Access y Refresh Tokens para sesiones seguras.
- **Gestión de Datos**: Integración total con MongoDB para almacenamiento de información de usuarios y metadatos de contenido.
- **Almacenamiento en la Nube**: Configurado para usar AWS S3 (videos) y Cloudinary (imágenes/pósters).
- **Protección Avanzada**: Capas de seguridad con Helmet, CORS configurado, Rate Limiting y sanitización de datos (NoSQL Injection & XSS).

---

## 🛠 Stack Tecnológico

### Frontend
- **Framework**: React 18 + TypeScript + Vite.
- **Estilos**: Tailwind CSS 4.0 (Aesthetics de alta gama).
- **Animaciones**: Motion (Framer Motion) para micro-interacciones y transiciones suaves.
- **Estado & Datos**: React Query (TanStack Query) para una gestión de caché eficiente.
- **UI Components**: Shadcn/UI + Lucide Icons.

### Backend
- **Runtime**: Node.js 18+.
- **Web Framework**: Express.js.
- **Base de Datos**: MongoDB Atlas + Mongoose.
- **Infraestructura**: AWS S3 & Cloudinary.
- **Validación**: Express-validator para integridad de datos.

---

## 📁 Estructura del Ecosistema

```
Sami-Netflix/
├── frontend/             # Aplicación del Cliente (React)
│   ├── src/
│   │   ├── components/  # Componentes reutilizables y UI
│   │   ├── contexts/    # Gestión de Auth y Temas
│   │   ├── pages/       # Vistas principales de la App
│   │   ├── api.js       # Cliente Axios configurado
│   │   └── data/        # Modelos y utilerías de datos
│   └── package.json
│
├── backend/              # Servidor API (Node.js)
│   ├── src/
│   │   ├── controllers/ # Lógica de negocio
│   │   ├── models/      # Esquemas de MongoDB
│   │   ├── routes/      # Definición de Endpoints
│   │   ├── middleware/  # Seguridad y validaciones
│   │   └── server.js    # Punto de entrada del sistema
│   └── package.json
│
└── README.md             # Documentación General (Samuel)
```

---

## 🚀 Guía de Inicio Rápido

### 1. Requisitos
- Node.js instalado.
- Base de Datos MongoDB (Local o Atlas).

### 2. Configuración del Backend
```bash
cd backend
npm install
# Configura tu archivo .env con MONGO_URI, JWT_SECRET, etc.
npm run dev
```

### 3. Configuración del Frontend
```bash
cd frontend
npm install
# Asegúrate de que VITE_API_URL apunte a tu servidor (puerto 5000 por defecto)
npm run dev
```

---

## 👨‍💻 Autor

Todo este ecosistema ha sido diseñado y programado por:

**Samuel (Sami)** 
*Desarrollador Full Stack apasionado por las experiencias visuales de alto impacto.*

---

## 📜 Licencia

Este proyecto es de código abierto y está disponible bajo la [MIT License](LICENSE).
