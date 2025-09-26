# SpaZen - Aplicación de Spa y Bienestar

<div align="center">

![SpaZen Logo](https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=200&fit=crop&q=80)

**Aplicación moderna de spa y bienestar construida con Angular 17+ e Ionic 8**

[![Angular](https://img.shields.io/badge/Angular-17.3-red)](https://angular.io/)
[![Ionic](https://img.shields.io/badge/Ionic-8.7-blue)](https://ionicframework.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Demo en Vivo](https://spazen-demo.com) • [Documentación](./docs/) • [API Docs](./docs/API_DOCUMENTATION.md) • [Reportar Bug](https://github.com/tu-org/spazen-app/issues)

</div>

---

## 🌟 Características Principales

### 🎯 Para Clientes
- **📱 Aplicación Móvil Nativa**: iOS y Android con Capacitor
- **🗓️ Reservas en Línea**: Sistema completo de citas y disponibilidad
- **💳 Carrito y Checkout**: Compras integradas con múltiples métodos de pago
- **📸 Galería Premium**: Acceso a fotos exclusivas del spa
- **👤 Perfil Personal**: Gestión de datos, historial y preferencias
- **🔔 Notificaciones**: Recordatorios de citas y ofertas especiales

### 💆‍♀️ Para Terapeutas
- **📅 Gestión de Horarios**: Control total de disponibilidad
- **👥 Lista de Clientes**: Historial detallado de cada cliente
- **📊 Dashboard Personal**: Estadísticas y métricas de desempeño
- **💬 Notas de Sesión**: Registro de observaciones y tratamientos

### 🛠️ Para Administradores
- **📈 Panel de Control**: Métricas completas del negocio
- **👨‍💼 Gestión de Personal**: Administración de terapeutas y horarios
- **💰 Reportes Financieros**: Ingresos, comisiones y análisis
- **🎨 CMS Integrado**: Gestión de contenido y galería
- **🔧 Configuración**: Servicios, precios, ubicaciones

---

## 🚀 Inicio Rápido

### ⚡ Instalación Rápida

```bash
# Clonar repositorio
git clone https://github.com/tu-org/spazen-app.git
cd spazen-app

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Inicializar base de datos
./database/db-manager.sh init

# Ejecutar aplicación
npm start
```

**🌐 La aplicación estará disponible en:**
- Frontend: http://localhost:4201
- API Mock: http://localhost:3001
- Prisma Studio: http://localhost:5555 (ejecutar `npm run db:studio`)

### 📱 Preview Móvil

```bash
# Vista móvil en navegador
npm run start:ionic

# Build para móvil
npm run build:prod
npx cap sync

# Ejecutar en dispositivo
npm run android:dev  # Android
npm run ios:dev      # iOS (solo macOS)
```

---

## 🏗️ Arquitectura

### Stack Tecnológico

| Capa | Tecnología | Versión | Propósito |
|------|------------|---------|-----------|
| **Frontend** | Angular | 17.3+ | Framework principal |
| **UI/UX** | Ionic | 8.7+ | Componentes móviles |
| **Mobile** | Capacitor | 7.4+ | Aplicaciones nativas |
| **Backend** | Node.js + Express | 20+ / 4.19+ | API REST |
| **Database** | PostgreSQL | 16+ | Base de datos |
| **ORM** | Prisma | 5.21+ | Mapeo objeto-relacional |
| **Auth** | JWT | - | Autenticación |
| **Language** | TypeScript | 5.4+ | Tipado estático |

### Arquitectura de Componentes

```
┌─────────────────────────────────────┐
│           FRONTEND (Angular)        │
├─────────────────────────────────────┤
│  📱 Features (Lazy Loaded)          │
│  ├── 🏠 Home                        │
│  ├── 🔐 Auth (Login/Register)       │
│  ├── 📋 Catalog (Services)          │
│  ├── 📸 Photos (Gallery)            │
│  ├── 📅 Agenda (Bookings)           │
│  ├── 🛒 Cart & Checkout             │
│  ├── 👤 Account (Profile)           │
│  └── ⚙️ Admin (Management)          │
├─────────────────────────────────────┤
│  🔧 Core Services                   │
│  ├── 🌐 HTTP Service                │
│  ├── 🔐 Auth Service                │
│  ├── 🛒 Cart Service                │
│  └── 📸 Photo Service               │
├─────────────────────────────────────┤
│  🛡️ Guards & Interceptors          │
│  ├── 🔒 Auth Guard                  │
│  ├── 👥 Role Guard                  │
│  └── ⚠️ Error Interceptor           │
└─────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────┐
│           BACKEND (API)             │
├─────────────────────────────────────┤
│  🛣️ Routes & Controllers           │
│  ├── /auth (Authentication)         │
│  ├── /users (User Management)       │
│  ├── /services (Service Catalog)    │
│  ├── /bookings (Appointments)       │
│  └── /photos (Gallery)              │
├─────────────────────────────────────┤
│  💼 Business Logic                  │
│  ├── 🔐 Auth Service                │
│  ├── 📅 Booking Service             │
│  ├── 💳 Payment Service             │
│  └── 📧 Notification Service        │
├─────────────────────────────────────┤
│  🔗 Database Layer (Prisma)         │
│  ├── 👤 User Models                 │
│  ├── 💅 Service Models              │
│  ├── 📅 Booking Models              │
│  └── 🔄 Relationships               │
└─────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────┐
│         DATABASE (PostgreSQL)       │
├─────────────────────────────────────┤
│  📊 Tables                          │
│  ├── users, user_preferences        │
│  ├── services, therapists           │
│  ├── bookings, availability         │
│  ├── photos, photo_access           │
│  ├── purchases, purchase_items      │
│  └── audit_logs, coupons            │
└─────────────────────────────────────┘
```

---

## 📁 Estructura del Proyecto

<details>
<summary>Ver estructura completa del proyecto</summary>

```
spazen-app/
├── 📱 Frontend (Angular + Ionic)
│   ├── src/app/
│   │   ├── core/                    # 🔧 Servicios centrales
│   │   │   ├── guards/              # 🛡️ Guards de rutas
│   │   │   ├── interceptors/        # 🔄 Interceptors HTTP
│   │   │   ├── models/              # 📝 Tipos TypeScript
│   │   │   └── services/            # 🌐 Servicios principales
│   │   ├── features/                # 🎯 Funcionalidades
│   │   │   ├── auth/                # 🔐 Autenticación
│   │   │   ├── home/                # 🏠 Página principal
│   │   │   ├── catalog/             # 📋 Catálogo
│   │   │   ├── photos/              # 📸 Galería
│   │   │   ├── agenda/              # 📅 Citas
│   │   │   ├── cart-checkout/       # 🛒 Carrito
│   │   │   ├── account/             # 👤 Cuenta
│   │   │   └── admin/               # ⚙️ Administración
│   │   └── shared/                  # 🔗 Compartido
│   │       ├── components/          # 🧩 Componentes
│   │       ├── directives/          # 📐 Directivas
│   │       └── pipes/               # 🔧 Pipes
├── 🗄️ Backend (Node.js + Express)
│   ├── controllers/                 # 🎮 Controladores
│   ├── middleware/                  # 🔀 Middleware
│   ├── routes/                      # 🛣️ Rutas API
│   ├── services/                    # 💼 Lógica de negocio
│   └── utils/                       # 🛠️ Utilidades
├── 💾 Database (PostgreSQL + Prisma)
│   ├── prisma/
│   │   ├── migrations/              # 🔄 Migraciones
│   │   ├── schema.prisma           # 📊 Esquema DB
│   │   └── seed.js                 # 🌱 Datos iniciales
│   └── database/
│       ├── README.md               # 📖 Docs DB
│       └── db-manager.sh           # 🔧 Herramientas DB
├── 📱 Mobile (Capacitor)
│   ├── android/                    # 🤖 Proyecto Android
│   ├── ios/                        # 🍎 Proyecto iOS
│   └── capacitor.config.ts         # ⚙️ Config móvil
├── 📚 Documentation
│   ├── docs/
│   │   ├── DEVELOPER_GUIDE.md      # 👨‍💻 Guía técnica
│   │   ├── INSTALLATION_GUIDE.md   # ⚙️ Instalación
│   │   ├── DEPLOYMENT_GUIDE.md     # 🚀 Despliegue
│   │   └── API_DOCUMENTATION.md    # 📡 APIs
│   └── README.md                   # 📖 Este archivo
└── 🔧 Configuration
    ├── .env.example                # 🔐 Variables de entorno
    ├── angular.json                # ⚙️ Config Angular
    ├── package.json                # 📦 Dependencies
    └── tsconfig.json               # 🔷 Config TypeScript
```

</details>

---

## 🛣️ Funcionalidades por Rol

### 👤 Cliente (CLIENT)
- ✅ Registro y autenticación
- ✅ Explorar catálogo de servicios
- ✅ Ver galería de fotos (thumbnails gratuitos)
- ✅ Reservar citas con terapeutas
- ✅ Gestionar perfil personal
- ✅ Carrito de compras y checkout
- ✅ Historial de reservas y compras
- ✅ Acceso a fotos compradas

### 💆‍♀️ Terapeuta (THERAPIST)
- ✅ Dashboard personal con métricas
- ✅ Gestión de horarios y disponibilidad
- ✅ Ver citas programadas
- ✅ Historial de clientes atendidos
- ✅ Notas de sesiones de terapia

### 👨‍💼 Administrador (ADMIN)
- ✅ Panel de control ejecutivo
- ✅ Gestión completa de usuarios
- ✅ CRUD de servicios y precios
- ✅ Gestión de galería de fotos
- ✅ Reportes financieros y estadísticas
- ✅ Configuración de ubicaciones
- ✅ Gestión de cupones y promociones

---

## 🔐 Autenticación y Seguridad

### Sistema de Autenticación
- **JWT Tokens**: Access token (7 días) + Refresh token (30 días)
- **Encriptación**: bcryptjs con 12 rounds
- **Guards**: Protección de rutas por rol
- **Interceptors**: Manejo automático de tokens y errores

### Roles y Permisos
```typescript
enum UserRole {
  CLIENT = 'CLIENT',      // Acceso básico
  THERAPIST = 'THERAPIST', // + Gestión personal
  ADMIN = 'ADMIN'         // + Gestión completa
}
```

### Seguridad
- **Validación**: Sanitización de inputs
- **HTTPS**: Forzado en producción
- **CORS**: Configurado por dominio
- **Rate Limiting**: Protección contra ataques
- **Headers**: Helmet.js para cabeceras seguras

---

## 🗄️ Base de Datos

### Modelo de Datos Principal

```mermaid
erDiagram
    USER ||--o{ BOOKING : creates
    USER ||--o{ PURCHASE : makes
    USER ||--o| THERAPIST : "can be"
    THERAPIST ||--o{ BOOKING : attends
    SERVICE ||--o{ BOOKING : "booked for"
    PHOTO ||--o{ PHOTO_ACCESS : "grants access"
    PURCHASE ||--o{ PURCHASE_ITEM : contains
    LOCATION ||--o{ BOOKING : "takes place at"
```

### Entidades Principales
- **Users**: Clientes, terapeutas y administradores
- **Services**: Catálogo de tratamientos
- **Bookings**: Sistema de reservas
- **Photos**: Galería premium
- **Purchases**: E-commerce integrado
- **Therapists**: Información profesional
- **Locations**: Sedes y ubicaciones

---

## 🚀 Instalación y Desarrollo

### 📋 Prerrequisitos
- **Node.js** 18+ ([Descargar](https://nodejs.org/))
- **PostgreSQL** 16+ ([Descargar](https://postgresql.org/))
- **Git** ([Descargar](https://git-scm.com/))

### ⚡ Instalación Rápida

1. **Clonar y configurar**
   ```bash
   git clone https://github.com/tu-org/spazen-app.git
   cd spazen-app
   npm install
   ```

2. **Configurar base de datos**
   ```bash
   # Copiar variables de entorno
   cp .env.example .env
   
   # Editar .env con tus configuraciones
   # DATABASE_URL="postgresql://user:pass@localhost:5432/spazen_db"
   
   # Inicializar base de datos
   ./database/db-manager.sh init
   ```

3. **Ejecutar aplicación**
   ```bash
   npm start
   ```

### 📖 Documentación Completa
- 📘 **[Guía de Instalación](./docs/INSTALLATION_GUIDE.md)** - Setup paso a paso
- 👨‍💻 **[Guía del Desarrollador](./docs/DEVELOPER_GUIDE.md)** - Arquitectura y patrones
- 🚀 **[Guía de Despliegue](./docs/DEPLOYMENT_GUIDE.md)** - Producción y CI/CD
- 📡 **[Documentación de API](./docs/API_DOCUMENTATION.md)** - Endpoints y ejemplos

---

## 🔧 Scripts Disponibles

### 🖥️ Desarrollo

| Comando | Descripción |
|---------|-------------|
| `npm start` | Ejecutar frontend (puerto 4201) + mock server |
| `npm run start:web` | Solo Angular en puerto 4201 |
| `npm run start:ionic` | Con Ionic serve (preview móvil) |
| `npm run server:dev` | Backend con nodemon |
| `npm run mock:server` | Solo mock server en puerto 3001 |

### 🗄️ Base de Datos

| Comando | Descripción |
|---------|-------------|
| `npm run db:migrate` | Aplicar migraciones de desarrollo |
| `npm run db:generate` | Generar cliente Prisma |
| `npm run db:push` | Push schema a BD (sin migraciones) |
| `npm run db:seed` | Poblar con datos iniciales |
| `npm run db:studio` | Abrir Prisma Studio |
| `npm run db:reset` | Reset completo |
| `./database/db-manager.sh init` | Configuración inicial |
| `./database/db-manager.sh backup` | Crear backup |

### 🏗️ Build y Testing

| Comando | Descripción |
|---------|-------------|
| `npm run build` | Build de desarrollo |
| `npm run build:prod` | Build de producción |
| `npm run build:ionic` | Build con Ionic |
| `npm run watch` | Build con watch mode |
| `npm test` | Tests unitarios |
| `npm run test:headless` | Tests sin UI |
| `npm run e2e` | Tests end-to-end |
| `npm run e2e:ui` | Tests E2E con UI |
| `npm run lint` | Verificar linting |
| `npm run lint:fix` | Corregir linting automáticamente |
| `npm run format` | Formatear código |
| `npm run format:check` | Verificar formato |

### 📱 Mobile

| Comando | Descripción |
|---------|-------------|
| `npm run cap:sync` | Sincronizar con Capacitor |
| `npm run cap:add:android` | Agregar plataforma Android |
| `npm run cap:add:ios` | Agregar plataforma iOS |
| `npm run android` | Ejecutar en Android |
| `npm run android:dev` | Android con livereload |
| `npm run ios` | Ejecutar en iOS |
| `npm run ios:dev` | iOS con livereload |

---

## 🌍 Despliegue

### 🔄 Entornos

| Entorno | URL | Propósito |
|---------|-----|-----------|
| **Development** | http://localhost:4201 | Desarrollo local |
| **Staging** | https://staging.spazen.com | Testing y QA |
| **Production** | https://spazen.com | Aplicación en vivo |

### 🚀 Despliegue Automático

El proyecto incluye pipelines de CI/CD configurados:

```yaml
# GitHub Actions
- Push a 'develop' → Deploy a staging
- Release tag → Deploy a production
- PR → Run tests automáticos
```

### 📱 App Stores

- **Google Play Store**: [Enlace pendiente]
- **Apple App Store**: [Enlace pendiente]

---

## 🧪 Testing

### Cobertura Actual
- **Unit Tests**: ✅ Core services y componentes
- **Integration Tests**: ✅ API endpoints principales
- **E2E Tests**: ✅ Flujos críticos de usuario

### Ejecutar Tests

```bash
# Tests unitarios
npm test

# Tests con coverage
npm run test:coverage

# E2E tests
npm run e2e

# Todos los tests
npm run test:all
```

---

## 📊 Rendimiento

### Métricas Objetivo
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3s
- **Cumulative Layout Shift**: < 0.1

### Optimizaciones Implementadas
- ✅ Lazy loading de módulos
- ✅ Compresión de imágenes
- ✅ Service Workers (PWA)
- ✅ Tree shaking
- ✅ Bundle splitting
- ✅ CDN para assets estáticos

---

## 🤝 Contribuir

### 🔄 Flujo de Trabajo

1. **Fork** el repositorio
2. **Crear** rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Crear** Pull Request

### 📋 Estándares de Código

- **ESLint**: Configuración estricta
- **Prettier**: Formateo automático
- **Conventional Commits**: Formato de commits
- **Husky**: Git hooks automáticos

### 🐛 Reportar Issues

¿Encontraste un bug? [Crear issue](https://github.com/tu-org/spazen-app/issues/new?template=bug_report.md)

¿Tienes una idea? [Solicitar feature](https://github.com/tu-org/spazen-app/issues/new?template=feature_request.md)

---

## 📈 Roadmap

### 🎯 Q1 2025
- [ ] **API Backend Completa**: Migrar de mock a backend real
- [ ] **Pagos Reales**: Integración con Stripe/PayU
- [ ] **Notificaciones Push**: Firebase integration
- [ ] **PWA Completa**: Offline support

### 🎯 Q2 2025  
- [ ] **Multi-idioma**: Internacionalización (i18n)
- [ ] **Chat en Vivo**: Soporte al cliente
- [ ] **Reviews y Ratings**: Sistema de calificaciones
- [ ] **Analytics**: Dashboard de métricas

### 🎯 Q3 2025
- [ ] **IA Personalizada**: Recomendaciones inteligentes
- [ ] **Integración Calendario**: Google Calendar, Outlook
- [ ] **Membresías**: Sistema de suscripciones
- [ ] **Multi-sede**: Soporte para múltiples ubicaciones

---

## 👥 Equipo

### 🏢 Core Team

| Rol | Persona | GitHub | Email |
|-----|---------|---------|-------|
| **Tech Lead** | Tu Nombre | [@tu-usuario](https://github.com/tu-usuario) | tech@spazen.co |
| **Frontend Lead** | - | - | frontend@spazen.co |
| **Backend Lead** | - | - | backend@spazen.co |
| **Product Owner** | - | - | product@spazen.co |

### 🙏 Contribuidores

¡Gracias a todas las personas que han contribuido a este proyecto!

<!-- Será llenado automáticamente -->
<a href="https://github.com/tu-org/spazen-app/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tu-org/spazen-app" />
</a>

---

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

---

## 📞 Soporte

### 💬 Comunidad
- **Discord**: [Unirse al servidor](https://discord.gg/spazen)
- **Slack**: [Canal de desarrollo](https://spazen.slack.com)

### 📧 Contacto
- **Email Técnico**: dev@spazen.co
- **Email Comercial**: hello@spazen.co
- **Soporte**: support@spazen.co

### 🔗 Enlaces Útiles
- [Sitio Web](https://spazen.com)
- [Documentación](https://docs.spazen.com)
- [Status Page](https://status.spazen.com)
- [Blog](https://blog.spazen.com)

---

<div align="center">

**¿Te gusta SpaZen? ¡Dale una ⭐ en GitHub!**

[⭐ Star en GitHub](https://github.com/tu-org/spazen-app) • [📱 Descargar App](https://spazen.com/download) • [🌐 Visitar Sitio](https://spazen.com)

---

*Construido con ❤️ por el equipo de SpaZen*

</div>
