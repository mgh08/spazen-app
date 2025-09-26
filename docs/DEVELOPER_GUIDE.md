# SpaZen - Guía Técnica para Desarrolladores

## 📋 Tabla de Contenidos

1. [Arquitectura del Sistema](#arquitectura-del-sistema)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Estructura del Proyecto](#estructura-del-proyecto)
4. [Configuración de Desarrollo](#configuración-de-desarrollo)
5. [Base de Datos](#base-de-datos)
6. [APIs y Servicios](#apis-y-servicios)
7. [Autenticación y Autorización](#autenticación-y-autorización)
8. [Patrones y Mejores Prácticas](#patrones-y-mejores-prácticas)

---

## 🏗️ Arquitectura del Sistema

### Arquitectura General

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Base de       │
│   Angular +     │◄──►│   Node.js +     │◄──►│   Datos         │
│   Ionic         │    │   Express       │    │   PostgreSQL    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                        │                        │
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Capacitor     │    │   JWT Auth +    │    │   Prisma ORM    │
│   (Mobile)      │    │   Guards        │    │   + Migrations  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Patrón Arquitectural

- **Frontend**: Arquitectura de **componentes standalone** con Angular 17+
- **Backend**: Arquitectura **REST API** con Express.js y middleware
- **Base de Datos**: **Modelo relacional** con PostgreSQL y Prisma ORM
- **Autenticación**: **JWT Tokens** con refresh tokens
- **Comunicación**: **HTTP/HTTPS** con interceptors para manejo de errores

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: Angular 17.3.x (Standalone Components)
- **UI Framework**: Ionic 8.7.x
- **Lenguaje**: TypeScript 5.4.x
- **Estado**: RxJS + Angular Signals
- **Routing**: Angular Router con guards
- **HTTP Client**: Angular HttpClient con interceptors
- **Mobile**: Capacitor 7.4.x

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.19.x
- **Lenguaje**: TypeScript
- **ORM**: Prisma 5.21.x
- **Autenticación**: JWT + bcryptjs
- **Validación**: Express-validator
- **Seguridad**: Helmet, CORS
- **File Upload**: Multer

### Base de Datos
- **RDBMS**: PostgreSQL 16.x
- **ORM**: Prisma Client
- **Migraciones**: Prisma Migrate
- **Seeders**: Prisma Seed

### Herramientas de Desarrollo
- **Linting**: ESLint + Angular ESLint
- **Formateo**: Prettier
- **Testing**: Jasmine + Karma + Playwright
- **Git Hooks**: Husky + lint-staged
- **API Testing**: Thunder Client / Postman

---

## 📁 Estructura del Proyecto

```
spazen-app/
├── 📱 Frontend (Angular + Ionic)
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/                    # Servicios core y configuración
│   │   │   │   ├── guards/              # Guards de autenticación y roles
│   │   │   │   ├── interceptors/        # HTTP interceptors
│   │   │   │   ├── models/              # Interfaces y tipos TypeScript
│   │   │   │   └── services/            # Servicios principales
│   │   │   ├── features/                # Módulos de funcionalidades
│   │   │   │   ├── auth/                # Autenticación
│   │   │   │   ├── home/                # Página principal
│   │   │   │   ├── catalog/             # Catálogo de servicios
│   │   │   │   ├── photos/              # Galería de fotos
│   │   │   │   ├── agenda/              # Reservas y citas
│   │   │   │   ├── cart-checkout/       # Carrito y checkout
│   │   │   │   ├── account/             # Perfil de usuario
│   │   │   │   └── admin/               # Panel administrativo
│   │   │   ├── shared/                  # Componentes compartidos
│   │   │   │   ├── components/          # Componentes reutilizables
│   │   │   │   ├── directives/          # Directivas personalizadas
│   │   │   │   └── pipes/               # Pipes personalizados
│   │   │   ├── app.component.ts         # Componente raíz
│   │   │   ├── app.config.ts            # Configuración de la app
│   │   │   └── app.routes.ts            # Configuración de rutas
│   │   ├── assets/                      # Recursos estáticos
│   │   │   ├── icons/                   # Iconos de la app
│   │   │   └── mocks/                   # Datos mock para desarrollo
│   │   ├── environments/                # Variables de entorno
│   │   └── styles.scss                  # Estilos globales
├── 🗄️ Backend (Node.js + Express)
│   ├── backend/
│   │   ├── controllers/                 # Controladores de API
│   │   ├── middleware/                  # Middleware personalizado
│   │   ├── routes/                      # Definición de rutas
│   │   ├── services/                    # Lógica de negocio
│   │   ├── utils/                       # Utilidades y helpers
│   │   └── server.js                    # Servidor principal
├── 💾 Base de Datos
│   ├── prisma/
│   │   ├── migrations/                  # Migraciones de BD
│   │   ├── seed.js                      # Datos iniciales
│   │   └── schema.prisma                # Esquema de la BD
│   └── database/
│       └── README.md                    # Documentación de BD
├── 📱 Mobile (Capacitor)
│   ├── android/                         # Proyecto Android nativo
│   ├── ios/                             # Proyecto iOS nativo
│   └── capacitor.config.ts              # Configuración de Capacitor
├── 🔧 Configuración
│   ├── .env.example                     # Variables de entorno ejemplo
│   ├── angular.json                     # Configuración de Angular
│   ├── tsconfig.json                    # Configuración de TypeScript
│   ├── eslint.config.js                 # Configuración de ESLint
│   └── package.json                     # Dependencias y scripts
└── 📚 Documentación
    ├── README.md                        # Documentación principal
    ├── DEVELOPER_GUIDE.md               # Esta guía
    ├── API_DOCUMENTATION.md             # Documentación de APIs
    └── DEPLOYMENT_GUIDE.md              # Guía de despliegue
```

---

## ⚙️ Configuración de Desarrollo

### Prerrequisitos

- **Node.js**: 18.x o superior
- **npm**: 9.x o superior
- **PostgreSQL**: 16.x
- **Angular CLI**: 17.x
- **Ionic CLI**: 7.x

### Variables de Entorno

Copiar `.env.example` a `.env` y configurar:

```bash
cp .env.example .env
```

Variables principales:
- `DATABASE_URL`: Conexión a PostgreSQL
- `JWT_SECRET`: Clave secreta para JWT
- `API_PORT`: Puerto del servidor backend
- `ALLOWED_ORIGINS`: Orígenes permitidos para CORS

---

## 🗃️ Base de Datos

### Modelo de Datos

#### Entidades Principales

1. **Users**: Usuarios del sistema (clientes, terapeutas, admins)
2. **Services**: Servicios ofrecidos (masajes, terapias)
3. **Therapists**: Información de terapeutas
4. **Bookings**: Reservas de citas
5. **Photos**: Galería de fotos
6. **Purchases**: Compras y transacciones
7. **Locations**: Ubicaciones/sedes

#### Relaciones

```sql
Users (1:N) Bookings (N:1) Therapists
Users (1:N) Purchases (1:N) PurchaseItems
Services (1:N) Bookings
Photos (1:N) PhotoAccess (N:1) Users
Therapists (1:N) Availability
```

### Migraciones

```bash
# Crear nueva migración
npm run db:migrate

# Aplicar cambios al esquema
npm run db:push

# Reset completo de BD
npm run db:reset

# Poblar con datos iniciales
npm run db:seed
```

---

## 🔌 APIs y Servicios

### Estructura de APIs

Base URL: `http://localhost:3000/api/v1`

#### Endpoints Principales

```
Authentication:
POST   /auth/login           # Iniciar sesión
POST   /auth/register        # Registrarse
POST   /auth/logout          # Cerrar sesión
POST   /auth/refresh         # Renovar token
POST   /auth/forgot          # Recuperar contraseña
POST   /auth/reset           # Restablecer contraseña

Users:
GET    /users                # Listar usuarios (admin)
GET    /users/profile        # Perfil del usuario actual
PUT    /users/profile        # Actualizar perfil
DELETE /users/:id            # Eliminar usuario (admin)

Services:
GET    /services             # Listar servicios
GET    /services/:id         # Obtener servicio
POST   /services             # Crear servicio (admin)
PUT    /services/:id         # Actualizar servicio (admin)
DELETE /services/:id         # Eliminar servicio (admin)

Bookings:
GET    /bookings             # Listar reservas
POST   /bookings             # Crear reserva
GET    /bookings/:id         # Obtener reserva
PUT    /bookings/:id         # Actualizar reserva
DELETE /bookings/:id         # Cancelar reserva

Photos:
GET    /photos               # Listar fotos
GET    /photos/:id           # Obtener foto
POST   /photos               # Subir foto (admin)
GET    /photos/:id/access    # Verificar acceso a foto
```

### Formato de Respuestas

```typescript
// Respuesta exitosa
{
  "success": true,
  "data": any,
  "message": "Operación exitosa"
}

// Respuesta con error
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Descripción del error",
    "details": any
  }
}

// Respuesta paginada
{
  "success": true,
  "data": any[],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

## 🔐 Autenticación y Autorización

### JWT Tokens

- **Access Token**: Válido por 7 días
- **Refresh Token**: Válido por 30 días
- **Algoritmo**: HS256

### Roles de Usuario

```typescript
enum UserRole {
  CLIENT = 'CLIENT',      // Cliente estándar
  THERAPIST = 'THERAPIST', // Terapeuta
  ADMIN = 'ADMIN'         // Administrador
}
```

### Guards de Angular

- **authGuard**: Verificar autenticación
- **roleGuard**: Verificar roles específicos
- **purchasedPhotoGuard**: Verificar acceso a fotos compradas

### Middleware de Backend

- **authenticate**: Validar JWT token
- **authorize**: Validar roles de usuario
- **rateLimit**: Limitar solicitudes por IP

---

## 📐 Patrones y Mejores Prácticas

### Frontend (Angular)

#### Estructura de Componentes
```typescript
@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './feature.component.html',
  styleUrls: ['./feature.component.scss']
})
export class FeatureComponent {
  // Usar signals para estado reactivo
  private readonly service = inject(FeatureService);
  public readonly data = signal<Data[]>([]);
  
  // Lifecycle hooks
  ngOnInit() {
    this.loadData();
  }
}
```

#### Servicios
```typescript
@Injectable({
  providedIn: 'root'
})
export class FeatureService {
  private readonly http = inject(HttpService);
  
  // Usar observables para operaciones async
  getData(): Observable<Data[]> {
    return this.http.get<Data[]>('/endpoint');
  }
  
  // Manejo de errores centralizado
  private handleError(error: any): Observable<never> {
    console.error('Service error:', error);
    return throwError(() => error);
  }
}
```

### Backend (Express)

#### Controladores
```typescript
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor'
      }
    });
  }
};
```

#### Validación
```typescript
import { body, validationResult } from 'express-validator';

export const validateCreateUser = [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 8 }).withMessage('Contraseña muy corta'),
  
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Datos inválidos',
          details: errors.array()
        }
      });
    }
    next();
  }
];
```

### Base de Datos (Prisma)

#### Queries Optimizadas
```typescript
// Incluir relaciones necesarias
const bookings = await prisma.booking.findMany({
  include: {
    user: {
      select: { id: true, name: true, email: true }
    },
    service: {
      select: { id: true, name: true, price: true }
    },
    therapist: {
      select: { id: true, user: { select: { name: true } } }
    }
  },
  where: {
    status: 'SCHEDULED',
    startTime: {
      gte: new Date()
    }
  },
  orderBy: {
    startTime: 'asc'
  }
});
```

#### Transacciones
```typescript
const result = await prisma.$transaction(async (tx) => {
  // Crear purchase
  const purchase = await tx.purchase.create({ data: purchaseData });
  
  // Crear purchase items
  await tx.purchaseItem.createMany({
    data: items.map(item => ({
      ...item,
      purchaseId: purchase.id
    }))
  });
  
  // Otorgar acceso a fotos si aplica
  if (photoIds.length > 0) {
    await tx.photoAccess.createMany({
      data: photoIds.map(photoId => ({
        userId: purchase.userId,
        photoId,
        purchaseId: purchase.id
      }))
    });
  }
  
  return purchase;
});
```

### Seguridad

#### Validación de Input
- Sanitizar todos los inputs del usuario
- Usar prepared statements (Prisma los maneja automáticamente)
- Validar tipos de archivos en uploads

#### Headers de Seguridad
```typescript
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  }
}));
```

#### Rate Limiting
```typescript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 requests por ventana
  message: 'Demasiadas solicitudes desde esta IP'
});

app.use('/api/', limiter);
```

---

## 🔄 Flujo de Desarrollo

### Git Workflow

1. **Feature Branch**: Crear rama desde `develop`
2. **Development**: Desarrollar funcionalidad
3. **Testing**: Ejecutar tests locales
4. **Pull Request**: Crear PR hacia `develop`
5. **Code Review**: Revisión por pares
6. **Merge**: Fusionar después de aprobación

### Scripts de Desarrollo

```bash
# Desarrollo frontend
npm run start:web        # Solo Angular
npm run start:ionic      # Con Ionic serve
npm start               # Angular + Mock server

# Desarrollo backend
npm run server:dev      # Nodemon para desarrollo
npm run server:prod     # Producción

# Base de datos
npm run db:migrate      # Aplicar migraciones
npm run db:seed         # Poblar datos
npm run db:studio       # Abrir Prisma Studio

# Testing
npm test               # Tests unitarios
npm run e2e            # Tests E2E
npm run lint           # Linting
npm run format         # Formatear código
```

### Entornos

- **Development**: Desarrollo local con mock data
- **Staging**: Entorno de pruebas con BD real
- **Production**: Entorno de producción

---

Esta guía técnica proporciona una base sólida para que cualquier desarrollador pueda entender, configurar y trabajar en el proyecto SpaZen de manera eficiente y siguiendo las mejores prácticas.