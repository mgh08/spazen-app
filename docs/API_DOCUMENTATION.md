# 📡 Documentación de API - SpaZen

## Tabla de Contenidos
- [Introducción](#introducción)
- [Autenticación](#autenticación)
- [Endpoints de Usuario](#endpoints-de-usuario)
- [Endpoints de Servicios](#endpoints-de-servicios)
- [Endpoints de Reservas](#endpoints-de-reservas)
- [Endpoints de Fotos](#endpoints-de-fotos)
- [Endpoints de Carrito](#endpoints-de-carrito)
- [Endpoints de Admin](#endpoints-de-admin)
- [Códigos de Estado](#códigos-de-estado)
- [Modelos de Datos](#modelos-de-datos)

---

## Introducción

La API de SpaZen es una API REST que proporciona acceso programático a todas las funcionalidades de la aplicación. Actualmente está implementada como servidor mock para desarrollo, con planes de migración a backend completo.

### Base URL
```
Desarrollo: http://localhost:3001/api
Producción: https://api.spazen.com/v1
```

### Formato de Respuesta
Todas las respuestas siguen el formato JSON estándar:

```json
{
  "success": true,
  "data": {},
  "message": "Operación exitosa",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

En caso de error:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Los datos proporcionados no son válidos",
    "details": []
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Autenticación

La API utiliza JWT (JSON Web Tokens) para autenticación. Todos los endpoints protegidos requieren el header `Authorization`.

### Flujo de Autenticación

#### 1. Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "password123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "usuario@ejemplo.com",
      "role": "CLIENT",
      "profile": {
        "firstName": "Juan",
        "lastName": "Pérez"
      }
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIs...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
      "expiresIn": 604800
    }
  }
}
```

#### 2. Registro
```http
POST /auth/register
Content-Type: application/json

{
  "email": "nuevo@ejemplo.com",
  "password": "password123",
  "firstName": "María",
  "lastName": "García",
  "phone": "+34666777888"
}
```

#### 3. Refresh Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### 4. Logout
```http
POST /auth/logout
Authorization: Bearer {accessToken}
```

### Headers de Autenticación

Para endpoints protegidos, incluir:
```http
Authorization: Bearer {accessToken}
```

---

## Endpoints de Usuario

### Obtener Perfil del Usuario
```http
GET /users/profile
Authorization: Bearer {accessToken}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "user_123",
    "email": "usuario@ejemplo.com",
    "role": "CLIENT",
    "profile": {
      "firstName": "Juan",
      "lastName": "Pérez",
      "phone": "+34666777888",
      "dateOfBirth": "1990-05-15",
      "preferences": {
        "notifications": true,
        "language": "es"
      }
    },
    "stats": {
      "totalBookings": 15,
      "totalSpent": 450.00,
      "favoriteServices": ["massage", "facial"]
    }
  }
}
```

### Actualizar Perfil
```http
PUT /users/profile
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "firstName": "Juan Carlos",
  "lastName": "Pérez López",
  "phone": "+34666777999",
  "preferences": {
    "notifications": false,
    "language": "en"
  }
}
```

### Cambiar Contraseña
```http
PUT /users/password
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}
```

---

## Endpoints de Servicios

### Listar Servicios
```http
GET /services?category=massage&location=madrid&minPrice=30&maxPrice=100
```

**Parámetros de consulta:**
- `category` (opcional): Categoría del servicio
- `location` (opcional): Ubicación
- `minPrice` (opcional): Precio mínimo
- `maxPrice` (opcional): Precio máximo
- `duration` (opcional): Duración en minutos
- `therapistId` (opcional): ID del terapeuta

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "services": [
      {
        "id": "service_123",
        "name": "Masaje Relajante",
        "description": "Masaje completo para relajar cuerpo y mente",
        "category": "massage",
        "duration": 60,
        "price": 65.00,
        "images": [
          "https://ejemplo.com/image1.jpg"
        ],
        "location": {
          "id": "loc_456",
          "name": "SpaZen Madrid Centro",
          "address": "Calle Gran Vía, 123"
        },
        "therapists": [
          {
            "id": "therapist_789",
            "name": "Ana García",
            "specialties": ["massage", "aromatherapy"]
          }
        ],
        "availability": {
          "nextAvailable": "2024-01-16T10:00:00Z",
          "slots": 8
        }
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "totalPages": 3
    }
  }
}
```

### Obtener Detalle de Servicio
```http
GET /services/{serviceId}
```

### Obtener Disponibilidad
```http
GET /services/{serviceId}/availability?date=2024-01-16&therapistId=therapist_789
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "date": "2024-01-16",
    "slots": [
      {
        "time": "09:00",
        "available": true,
        "therapistId": "therapist_789"
      },
      {
        "time": "10:00",
        "available": false,
        "therapistId": "therapist_789"
      },
      {
        "time": "11:00",
        "available": true,
        "therapistId": "therapist_789"
      }
    ]
  }
}
```

---

## Endpoints de Reservas

### Crear Reserva
```http
POST /bookings
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "serviceId": "service_123",
  "therapistId": "therapist_789",
  "locationId": "loc_456",
  "date": "2024-01-16",
  "time": "10:00",
  "notes": "Preferencia por presión media",
  "paymentMethod": "card"
}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "booking": {
      "id": "booking_abc123",
      "status": "CONFIRMED",
      "service": {
        "id": "service_123",
        "name": "Masaje Relajante",
        "duration": 60,
        "price": 65.00
      },
      "therapist": {
        "id": "therapist_789",
        "name": "Ana García"
      },
      "schedule": {
        "date": "2024-01-16",
        "time": "10:00",
        "endTime": "11:00"
      },
      "location": {
        "id": "loc_456",
        "name": "SpaZen Madrid Centro",
        "address": "Calle Gran Vía, 123"
      },
      "payment": {
        "amount": 65.00,
        "status": "PENDING",
        "method": "card"
      },
      "createdAt": "2024-01-15T15:30:00Z"
    }
  }
}
```

### Listar Mis Reservas
```http
GET /bookings/my?status=CONFIRMED&from=2024-01-01&to=2024-12-31
Authorization: Bearer {accessToken}
```

### Obtener Detalle de Reserva
```http
GET /bookings/{bookingId}
Authorization: Bearer {accessToken}
```

### Cancelar Reserva
```http
DELETE /bookings/{bookingId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "reason": "Cambio de planes",
  "refundRequested": true
}
```

### Reagendar Reserva
```http
PUT /bookings/{bookingId}/reschedule
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "newDate": "2024-01-18",
  "newTime": "14:00",
  "therapistId": "therapist_789"
}
```

---

## Endpoints de Fotos

### Listar Galería de Fotos
```http
GET /photos?category=spa&access=free&limit=20
```

**Parámetros:**
- `category` (opcional): spa, massage, treatments, facilities
- `access` (opcional): free, premium
- `limit` (opcional): Número de resultados (default: 20)

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "photos": [
      {
        "id": "photo_123",
        "title": "Sala de Masajes Premium",
        "description": "Ambiente relajante con vista al jardín",
        "category": "spa",
        "access": "free",
        "urls": {
          "thumbnail": "https://ejemplo.com/thumb_123.jpg",
          "medium": "https://ejemplo.com/medium_123.jpg",
          "full": "https://ejemplo.com/full_123.jpg"
        },
        "metadata": {
          "width": 1920,
          "height": 1080,
          "size": 2048000,
          "format": "jpg"
        },
        "tags": ["spa", "massage", "relax"],
        "createdAt": "2024-01-10T12:00:00Z"
      }
    ],
    "pagination": {
      "total": 150,
      "page": 1,
      "limit": 20,
      "hasMore": true
    }
  }
}
```

### Obtener Foto Específica
```http
GET /photos/{photoId}
Authorization: Bearer {accessToken}
```

### Mis Fotos Compradas
```http
GET /photos/purchased
Authorization: Bearer {accessToken}
```

### Comprar Acceso a Foto
```http
POST /photos/{photoId}/purchase
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "paymentMethod": "card"
}
```

---

## Endpoints de Carrito

### Obtener Carrito Actual
```http
GET /cart
Authorization: Bearer {accessToken}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "cart": {
      "id": "cart_abc123",
      "items": [
        {
          "id": "item_1",
          "type": "service",
          "serviceId": "service_123",
          "service": {
            "name": "Masaje Relajante",
            "duration": 60,
            "price": 65.00
          },
          "quantity": 1,
          "scheduledFor": "2024-01-16T10:00:00Z",
          "therapistId": "therapist_789",
          "subtotal": 65.00
        },
        {
          "id": "item_2",
          "type": "photo",
          "photoId": "photo_456",
          "photo": {
            "title": "Tratamiento Facial",
            "price": 5.00
          },
          "quantity": 1,
          "subtotal": 5.00
        }
      ],
      "summary": {
        "subtotal": 70.00,
        "tax": 14.70,
        "discount": 0.00,
        "total": 84.70
      },
      "updatedAt": "2024-01-15T16:00:00Z"
    }
  }
}
```

### Agregar Item al Carrito
```http
POST /cart/items
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "type": "service",
  "serviceId": "service_123",
  "quantity": 1,
  "scheduledFor": "2024-01-16T10:00:00Z",
  "therapistId": "therapist_789",
  "locationId": "loc_456"
}
```

### Actualizar Item del Carrito
```http
PUT /cart/items/{itemId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "quantity": 2,
  "scheduledFor": "2024-01-16T14:00:00Z"
}
```

### Eliminar Item del Carrito
```http
DELETE /cart/items/{itemId}
Authorization: Bearer {accessToken}
```

### Limpiar Carrito
```http
DELETE /cart
Authorization: Bearer {accessToken}
```

### Aplicar Cupón
```http
POST /cart/coupon
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "couponCode": "RELAX20"
}
```

---

## Endpoints de Checkout

### Iniciar Proceso de Pago
```http
POST /checkout/initiate
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "paymentMethod": "card",
  "billingAddress": {
    "name": "Juan Pérez",
    "address": "Calle Ejemplo, 123",
    "city": "Madrid",
    "postalCode": "28001",
    "country": "ES"
  }
}
```

### Confirmar Pago
```http
POST /checkout/confirm
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "paymentIntentId": "pi_abc123",
  "paymentMethodId": "pm_def456"
}
```

---

## Endpoints de Admin

### Dashboard de Métricas
```http
GET /admin/dashboard
Authorization: Bearer {accessToken}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "metrics": {
      "today": {
        "bookings": 25,
        "revenue": 1250.00,
        "newUsers": 8
      },
      "thisMonth": {
        "bookings": 680,
        "revenue": 34500.00,
        "newUsers": 120
      },
      "charts": {
        "bookingsTrend": [...],
        "revenueTrend": [...],
        "popularServices": [...]
      }
    }
  }
}
```

### Gestión de Usuarios
```http
GET /admin/users?role=CLIENT&status=active&page=1&limit=50
Authorization: Bearer {accessToken}
```

### Gestión de Servicios
```http
POST /admin/services
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Nuevo Tratamiento",
  "description": "Descripción del tratamiento",
  "category": "facial",
  "duration": 90,
  "price": 85.00,
  "locationIds": ["loc_456"],
  "therapistIds": ["therapist_789"]
}
```

### Gestión de Terapeutas
```http
GET /admin/therapists
Authorization: Bearer {accessToken}
```

### Reportes Financieros
```http
GET /admin/reports/financial?from=2024-01-01&to=2024-01-31&groupBy=day
Authorization: Bearer {accessToken}
```

---

## Códigos de Estado

### Códigos de Éxito
- `200 OK` - Solicitud exitosa
- `201 Created` - Recurso creado exitosamente
- `204 No Content` - Operación exitosa sin contenido de respuesta

### Códigos de Error del Cliente
- `400 Bad Request` - Solicitud malformada
- `401 Unauthorized` - No autenticado
- `403 Forbidden` - No autorizado
- `404 Not Found` - Recurso no encontrado
- `409 Conflict` - Conflicto con el estado actual
- `422 Unprocessable Entity` - Error de validación

### Códigos de Error del Servidor
- `500 Internal Server Error` - Error interno del servidor
- `502 Bad Gateway` - Error de gateway
- `503 Service Unavailable` - Servicio no disponible

### Códigos de Error Personalizados

```json
{
  "VALIDATION_ERROR": "Error de validación de datos",
  "USER_NOT_FOUND": "Usuario no encontrado",
  "INVALID_CREDENTIALS": "Credenciales inválidas",
  "TOKEN_EXPIRED": "Token expirado",
  "BOOKING_CONFLICT": "Conflicto en la reserva",
  "INSUFFICIENT_PERMISSIONS": "Permisos insuficientes",
  "SERVICE_UNAVAILABLE": "Servicio no disponible",
  "PAYMENT_FAILED": "Error en el pago"
}
```

---

## Modelos de Datos

### User
```typescript
interface User {
  id: string;
  email: string;
  role: 'CLIENT' | 'THERAPIST' | 'ADMIN';
  profile: UserProfile;
  preferences: UserPreferences;
  stats?: UserStats;
  createdAt: string;
  updatedAt: string;
}

interface UserProfile {
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  address?: Address;
}

interface UserPreferences {
  notifications: boolean;
  language: string;
  newsletter: boolean;
  reminderTime: number; // horas antes de la cita
}
```

### Service
```typescript
interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  duration: number; // minutos
  price: number;
  images: string[];
  location: Location;
  therapists: Therapist[];
  features: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Booking
```typescript
interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  therapistId: string;
  locationId: string;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  schedule: BookingSchedule;
  payment: PaymentInfo;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface BookingSchedule {
  date: string;
  time: string;
  endTime: string;
  duration: number;
}
```

### Photo
```typescript
interface Photo {
  id: string;
  title: string;
  description?: string;
  category: string;
  access: 'free' | 'premium';
  urls: PhotoUrls;
  metadata: PhotoMetadata;
  tags: string[];
  price?: number; // para fotos premium
  createdAt: string;
}

interface PhotoUrls {
  thumbnail: string;
  medium: string;
  full: string;
}
```

### Cart
```typescript
interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  summary: CartSummary;
  updatedAt: string;
}

interface CartItem {
  id: string;
  type: 'service' | 'photo';
  serviceId?: string;
  photoId?: string;
  quantity: number;
  scheduledFor?: string;
  therapistId?: string;
  subtotal: number;
}
```

---

## Rate Limiting

La API implementa rate limiting para proteger contra abuso:

- **Autenticación**: 5 intentos por minuto por IP
- **General**: 100 requests por minuto por usuario autenticado
- **Búsquedas**: 200 requests por minuto
- **Admin**: 500 requests por minuto

Headers de respuesta:
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642681200
```

---

## Versionado

La API utiliza versionado semántico:
- URL: `/api/v1/...`
- Header: `Accept: application/vnd.spazen.v1+json`

### Cambios de Versión
- **v1.0**: Versión inicial con funcionalidades básicas
- **v1.1**: Agregado sistema de cupones
- **v1.2**: Mejorado sistema de notificaciones

---

## Paginación

Para endpoints que retornan listas, se utiliza paginación basada en offset:

```http
GET /services?page=2&limit=20
```

Respuesta:
```json
{
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 2,
    "limit": 20,
    "totalPages": 8,
    "hasMore": true
  }
}
```

---

## Webhooks

Para integraciones externas, SpaZen proporciona webhooks para eventos importantes:

### Eventos Disponibles
- `booking.created`
- `booking.cancelled`
- `payment.completed`
- `user.registered`

### Configuración
```http
POST /admin/webhooks
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "url": "https://tu-servidor.com/webhook",
  "events": ["booking.created", "payment.completed"],
  "secret": "webhook_secret_123"
}
```

---

## SDK y Librerías

### JavaScript/TypeScript
```bash
npm install @spazen/sdk
```

```javascript
import { SpaZenClient } from '@spazen/sdk';

const client = new SpaZenClient({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Obtener servicios
const services = await client.services.list();

// Crear reserva
const booking = await client.bookings.create({
  serviceId: 'service_123',
  date: '2024-01-16',
  time: '10:00'
});
```

---

## Soporte

### Contacto Técnico
- **Email**: api-support@spazen.com
- **Documentación**: https://docs.spazen.com/api
- **Status Page**: https://status.spazen.com

### Changelog
Mantente actualizado con los cambios: https://docs.spazen.com/changelog

---

*Documentación actualizada: Enero 2024*