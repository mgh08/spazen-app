# Base de Datos PostgreSQL 16 - SpaZen

## Configuración de PostgreSQL 16

### Requisitos
- PostgreSQL 16.x
- Node.js 18+ con npm

### Estructura de la Base de Datos

```sql
-- Base de datos principal
CREATE DATABASE spazen_db;

-- Usuario para la aplicación
CREATE USER spazen_user WITH PASSWORD 'spazen_password_2024';
GRANT ALL PRIVILEGES ON DATABASE spazen_db TO spazen_user;
```

### Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```env
# Database Configuration
DATABASE_URL="postgresql://spazen_user:spazen_password_2024@localhost:5432/spazen_db"
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=spazen_db
DATABASE_USER=spazen_user
DATABASE_PASSWORD=spazen_password_2024

# Development
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-2024
JWT_EXPIRES_IN=7d

# CORS
ALLOWED_ORIGINS=http://localhost:4201,http://localhost:4200,http://localhost:8100,http://localhost:8080

# API Configuration
API_PORT=3000
API_PREFIX=/api/v1
```

### Instalación y Configuración

1. **Instalar PostgreSQL 16**
   ```bash
   # Windows (usando Chocolatey)
   choco install postgresql16

   # macOS (usando Homebrew)
   brew install postgresql@16

   # Ubuntu/Debian
   sudo apt-get install postgresql-16
   ```

2. **Crear base de datos**
   ```bash
   # Conectar como usuario postgres
   sudo -u postgres psql

   # Ejecutar comandos SQL
   CREATE DATABASE spazen_db;
   CREATE USER spazen_user WITH PASSWORD 'spazen_password_2024';
   GRANT ALL PRIVILEGES ON DATABASE spazen_db TO spazen_user;
   \q
   ```

3. **Instalar dependencias del backend**
   ```bash
   npm install pg @types/pg prisma @prisma/client
   npm install -D prisma
   ```

4. **Inicializar Prisma**
   ```bash
   npx prisma init
   ```

5. **Ejecutar migraciones**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

6. **Poblar base de datos con datos iniciales**
   ```bash
   npm run db:seed
   ```

### Scripts Disponibles

```json
{
  "scripts": {
    "db:migrate": "npx prisma migrate dev",
    "db:generate": "npx prisma generate",
    "db:push": "npx prisma db push",
    "db:reset": "npx prisma migrate reset",
    "db:seed": "npx prisma db seed",
    "db:studio": "npx prisma studio"
  }
}
```

### Conexión desde la Aplicación

La configuración de conexión se maneja a través de variables de entorno y el cliente Prisma para mayor seguridad y escalabilidad.