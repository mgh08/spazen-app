<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->
# 🎯 SpaZen - Instrucciones para GitHub Copilot

## 📋 Información del Proyecto

**SpaZen** es una aplicación moderna de spa y bienestar construida con Angular 17+ e Ionic 8, diseñada para ofrecer una experiencia completa de reservas, galería premium y gestión administrativa.

### 🏗️ Stack Tecnológico
- **Frontend**: Angular 17.3+ con componentes standalone
- **UI Framework**: Ionic 8.7+ para diseño móvil
- **Mobile**: Capacitor 7.4+ para apps nativas
- **Backend**: Node.js + Express + PostgreSQL 16
- **ORM**: Prisma 5.21+ para manejo de datos
- **Autenticación**: JWT con bcryptjs
- **Language**: TypeScript 5.4+ con modo estricto

### 🎨 Arquitectura del Proyecto
```
src/app/
├── core/                    # Servicios centrales y guards
├── features/                # Módulos funcionales lazy-loaded
│   ├── auth/               # Autenticación
│   ├── home/               # Página principal
│   ├── catalog/            # Catálogo de servicios
│   ├── photos/             # Galería premium
│   ├── agenda/             # Sistema de reservas
│   ├── cart-checkout/      # Carrito y pago
│   ├── account/            # Perfil de usuario
│   └── admin/              # Panel administrativo
└── shared/                 # Componentes compartidos
```

## 🔧 Estándares de Desarrollo

### Convenciones de Código
- **Componentes**: PascalCase (`UserProfileComponent`)
- **Servicios**: PascalCase con sufijo Service (`AuthService`)
- **Interfaces**: PascalCase con prefijo I (`IUser`)
- **Enums**: PascalCase (`UserRole`)
- **Variables/Funciones**: camelCase (`getUserData()`)
- **Archivos**: kebab-case (`user-profile.component.ts`)

### Arquitectura de Componentes
- Usar **componentes standalone** (Angular 17+)
- Implementar **lazy loading** para features
- Aplicar **OnPush change detection** cuando sea posible
- Separar lógica de negocio en servicios

### Estructura de Archivos
```typescript
// feature.component.ts
@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './feature.component.html',
  styleUrls: ['./feature.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeatureComponent { }
```

## 🛡️ Patrones de Seguridad

### Autenticación
- JWT tokens con refresh token pattern
- Guards para protección de rutas (`auth.guard.ts`, `role.guard.ts`)
- Interceptors para manejo automático de tokens

### Roles de Usuario
```typescript
enum UserRole {
  CLIENT = 'CLIENT',      // Cliente básico
  THERAPIST = 'THERAPIST', // Terapeuta
  ADMIN = 'ADMIN'         // Administrador
}
```

## 📱 Consideraciones Móviles

### Ionic Best Practices
- Usar componentes Ionic nativos (`ion-*`)
- Implementar gestos táctiles apropiados
- Optimizar para diferentes tamaños de pantalla
- Seguir Material Design / iOS guidelines

### Capacitor Integration
- Configurar plugins nativos según necesidad
- Manejar diferencias entre plataformas
- Implementar deep linking para navegación

## 🎨 UI/UX Guidelines

### Design System
- **Colores primarios**: Tonos spa (verdes, azules suaves)
- **Tipografía**: Sistema de fuentes escalable
- **Espaciado**: Grid system consistente 8px
- **Iconografía**: Ionicons como biblioteca principal

### Responsive Design
- Mobile-first approach
- Breakpoints: 576px, 768px, 992px, 1200px
- Componentes adaptativos
- Navegación contextual por dispositivo

## 🔄 Estado y Datos

### Gestión de Estado
- Servicios con BehaviorSubject para estado global
- OnPush + async pipe para performance
- Evitar estado mutable directo

### API Integration
```typescript
// Ejemplo de servicio
@Injectable({ providedIn: 'root' })
export class ServiceNameService {
  private apiUrl = environment.apiUrl;
  
  constructor(private http: HttpService) {}
  
  getData(): Observable<DataType[]> {
    return this.http.get<DataType[]>(`${this.apiUrl}/endpoint`);
  }
}
```

## 📊 Base de Datos

### Prisma Schema Patterns
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  role      UserRole
  profile   UserProfile?
  bookings  Booking[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Relaciones Clave
- User ↔ Booking (uno a muchos)
- Service ↔ Booking (uno a muchos)
- Photo ↔ PhotoAccess (muchos a muchos con User)

## 🧪 Testing

### Estrategia de Testing
- **Unit Tests**: Componentes y servicios críticos
- **Integration Tests**: Flujos de autenticación
- **E2E Tests**: User journeys principales

### Testing Patterns
```typescript
describe('AuthService', () => {
  let service: AuthService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });
  
  it('should authenticate user', () => {
    // Test implementation
  });
});
```

## 🚀 Performance

### Optimizaciones Implementadas
- **Lazy Loading**: Módulos cargados bajo demanda
- **OnPush**: Change detection optimizada
- **TrackBy**: Functions para *ngFor
- **Image Optimization**: Lazy loading y WebP
- **Bundle Splitting**: Chunks optimizados

### Métricas Objetivo
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Bundle size < 500KB inicial

## 🔍 Debugging

### Herramientas de Debug
- **Angular DevTools**: Profiling y inspección
- **Ionic DevApp**: Testing en dispositivos
- **Prisma Studio**: Inspección de BD
- **Chrome DevTools**: Performance y network

### Logging Strategy
```typescript
// Usar servicio centralizado de logging
constructor(private logger: LoggerService) {}

this.logger.info('User action completed', { userId, action });
```

## 📚 Documentación

### Comentarios de Código
```typescript
/**
 * Servicio para gestión de reservas de citas
 * Maneja la creación, actualización y cancelación de bookings
 */
@Injectable({ providedIn: 'root' })
export class BookingService {
  /**
   * Crea una nueva reserva
   * @param bookingData - Datos de la reserva
   * @returns Observable con la reserva creada
   */
  createBooking(bookingData: CreateBookingDto): Observable<Booking> {
    // Implementation
  }
}
```

### README y Documentación
- Mantener README.md actualizado
- Documentar APIs en docs/API_DOCUMENTATION.md
- Incluir guías de instalación y deployment

## ⚡ Scripts Útiles

### Comandos de Desarrollo
```bash
npm start                    # Desarrollo completo
npm run start:ionic         # Preview móvil
npm run build:prod          # Build producción
npm run test               # Tests unitarios
npm run lint               # Linting
npm run db:migrate         # Migraciones DB
npm run db:seed           # Poblar datos
```

### Comandos Móviles
```bash
npx cap sync              # Sincronizar Capacitor
npm run android:dev       # Ejecutar en Android
npm run ios:dev          # Ejecutar en iOS
```

## 🎯 Objetivos de Calidad

### Code Quality
- **ESLint**: Configuración estricta
- **Prettier**: Formateo automático
- **Husky**: Git hooks para calidad
- **TypeScript**: Strict mode habilitado

### Accessibility
- Implementar ARIA labels apropiados
- Contraste de colores WCAG AA
- Navegación por teclado
- Screen reader compatibility

## 🔄 CI/CD

### Pipeline Configurado
- **Lint & Test**: En cada PR
- **Build**: Verificación de compilación
- **Deploy**: Automático por branch
  - `develop` → staging
  - `main` → production

### Environment Variables
```typescript
// environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001/api',
  databaseUrl: process.env['DATABASE_URL']
};
```

---

## 💡 Consejos para Copilot

### Patrones Preferidos
1. **Componentes Standalone**: Siempre usar nueva sintaxis Angular 17+
2. **Reactive Forms**: Para formularios complejos
3. **Async Pipe**: Evitar suscripciones manuales
4. **Type Safety**: Aprovechar TypeScript al máximo
5. **Ionic Components**: Preferir sobre HTML nativo

### Evitar
- ❌ Componentes con NgModule
- ❌ Suscripciones sin unsubscribe
- ❌ Any types
- ❌ Lógica de negocio en componentes
- ❌ Imports innecesarios

### Generar Código Siguiendo
- ✅ Arquitectura de features modulares
- ✅ Separación de responsabilidades
- ✅ Principios SOLID
- ✅ Clean Code practices
- ✅ Angular/Ionic best practices

*Instrucciones actualizadas para SpaZen v1.0 - Enero 2024*