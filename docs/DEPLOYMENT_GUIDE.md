# SpaZen - Guía de Migración y Despliegue

## 🚀 Guía de Despliegue y Migración

### 📋 Tabla de Contenidos

1. [Migraciones de Base de Datos](#migraciones-de-base-de-datos)
2. [Despliegue en Desarrollo](#despliegue-en-desarrollo)
3. [Despliegue en Staging](#despliegue-en-staging)
4. [Despliegue en Producción](#despliegue-en-producción)
5. [Aplicaciones Móviles](#aplicaciones-móviles)
6. [Monitoreo y Mantenimiento](#monitoreo-y-mantenimiento)
7. [Rollback y Recuperación](#rollback-y-recuperación)

---

## 🗄️ Migraciones de Base de Datos

### Estrategia de Migraciones

Utilizamos **Prisma Migrate** para manejar cambios en el esquema de base de datos de forma segura y versionada.

#### Tipos de Migraciones

1. **Migraciones de Desarrollo**: Cambios durante desarrollo local
2. **Migraciones de Staging**: Validación en entorno de pruebas
3. **Migraciones de Producción**: Aplicación en entorno productivo

### Crear Nueva Migración

```bash
# 1. Modificar schema.prisma
# 2. Crear migración
npx prisma migrate dev --name descriptive_migration_name

# Ejemplos de nombres descriptivos:
npx prisma migrate dev --name add_user_preferences_table
npx prisma migrate dev --name add_booking_status_index
npx prisma migrate dev --name update_photo_metadata_fields
```

### Aplicar Migraciones

#### Desarrollo
```bash
# Aplicar migraciones pendientes
npx prisma migrate dev

# Reset completo (⚠️ CUIDADO: Borra todos los datos)
npx prisma migrate reset

# Aplicar solo esquema sin crear migración
npx prisma db push
```

#### Staging/Producción
```bash
# Aplicar migraciones en producción
npx prisma migrate deploy

# Verificar estado de migraciones
npx prisma migrate status

# Generar cliente después de migración
npx prisma generate
```

### Estrategias de Migración Segura

#### 1. Migraciones Reversibles
```sql
-- ✅ BUENO: Agregar columna opcional
ALTER TABLE users ADD COLUMN middle_name VARCHAR(100);

-- ✅ BUENO: Agregar índice
CREATE INDEX idx_bookings_date ON bookings(created_at);

-- ❌ EVITAR: Eliminar columna directamente
-- ALTER TABLE users DROP COLUMN old_field;

-- ✅ MEJOR: Marcar como deprecated primero
ALTER TABLE users ADD COLUMN old_field_deprecated BOOLEAN DEFAULT true;
```

#### 2. Migraciones en Múltiples Pasos
```bash
# Paso 1: Agregar nueva columna
npx prisma migrate dev --name add_new_status_column

# Paso 2: Migrar datos
npx prisma migrate dev --name migrate_status_data

# Paso 3: Eliminar columna antigua (después de validar)
npx prisma migrate dev --name remove_old_status_column
```

#### 3. Scripts de Migración de Datos
```javascript
// prisma/migrations/20241001_migrate_user_roles.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function migrateUserRoles() {
  console.log('🔄 Migrando roles de usuarios...');
  
  // Actualizar roles antiguos
  await prisma.user.updateMany({
    where: { role: 'customer' },
    data: { role: 'CLIENT' }
  });
  
  await prisma.user.updateMany({
    where: { role: 'employee' },
    data: { role: 'THERAPIST' }
  });
  
  console.log('✅ Migración de roles completada');
}

migrateUserRoles()
  .catch((e) => {
    console.error('❌ Error en migración:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

---

## 🔧 Despliegue en Desarrollo

### Configuración Local

```bash
# 1. Variables de entorno
cp .env.example .env.development
# Editar variables específicas de desarrollo

# 2. Base de datos local
npm run db:migrate
npm run db:seed

# 3. Iniciar servicios
npm run dev:full  # Frontend + Backend + DB
```

### Docker para Desarrollo (Opcional)

```dockerfile
# docker-compose.dev.yml
version: '3.8'
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: spazen_dev
      POSTGRES_USER: spazen_user
      POSTGRES_PASSWORD: dev_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_dev_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    ports:
      - "6379:6379"

  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "4200:4200"  # Angular
      - "3000:3000"  # API
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - postgres
      - redis

volumes:
  postgres_dev_data:
```

```bash
# Iniciar entorno de desarrollo
docker-compose -f docker-compose.dev.yml up -d
```

---

## 🧪 Despliegue en Staging

### Preparación del Entorno Staging

#### 1. Servidor de Staging
```bash
# Configuración típica en servidor Ubuntu/Debian
sudo apt update
sudo apt install -y nginx postgresql-16 redis-server

# Node.js (usando NodeSource)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# PM2 para gestión de procesos
sudo npm install -g pm2
```

#### 2. Variables de Entorno Staging
```env
# .env.staging
NODE_ENV=staging
DATABASE_URL="postgresql://spazen_user:staging_password@localhost:5432/spazen_staging"
JWT_SECRET="staging-jwt-secret-key"
API_PORT=3000
ALLOWED_ORIGINS="https://staging.spazen.com"
```

#### 3. Base de Datos Staging
```bash
# Crear base de datos staging
sudo -u postgres createdb spazen_staging
sudo -u postgres createuser spazen_staging_user

# Aplicar migraciones
NODE_ENV=staging npx prisma migrate deploy
NODE_ENV=staging npm run db:seed
```

### Pipeline de Despliegue Staging

```yaml
# .github/workflows/deploy-staging.yml
name: Deploy to Staging
on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: |
          npm run lint
          npm run test:headless
          npm run e2e
      
      - name: Build application
        run: npm run build:staging
      
      - name: Deploy to staging server
        run: |
          # Sync files to staging server
          rsync -avz --delete dist/ user@staging-server:/var/www/spazen/
          
          # Run database migrations
          ssh user@staging-server "cd /var/www/spazen && npm run db:migrate"
          
          # Restart services
          ssh user@staging-server "pm2 restart spazen-api"
```

---

## 🌟 Despliegue en Producción

### Arquitectura de Producción

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Load Balancer │    │   Web Servers   │    │   Database      │
│   (Nginx/ALB)   │◄──►│   (PM2/Node.js) │◄──►│   (PostgreSQL)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                        │                        │
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   CDN           │    │   Redis Cache   │    │   File Storage  │
│   (CloudFlare)  │    │   (Sessions)    │    │   (AWS S3)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 1. Preparación del Servidor de Producción

#### Servidor Principal (Backend + API)
```bash
# Configuración Ubuntu 22.04 LTS
sudo apt update && sudo apt upgrade -y

# Instalar dependencias del sistema
sudo apt install -y nginx postgresql-16 redis-server certbot python3-certbot-nginx

# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# PM2 para gestión de procesos
sudo npm install -g pm2

# Configurar firewall
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
```

#### Configuración de PostgreSQL
```bash
# Configurar PostgreSQL para producción
sudo -u postgres psql

-- Crear base de datos y usuario de producción
CREATE DATABASE spazen_prod;
CREATE USER spazen_prod_user WITH ENCRYPTED PASSWORD 'super_secure_production_password';
GRANT ALL PRIVILEGES ON DATABASE spazen_prod TO spazen_prod_user;

-- Configuraciones de performance
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
ALTER SYSTEM SET checkpoint_completion_target = 0.9;
ALTER SYSTEM SET wal_buffers = '16MB';
ALTER SYSTEM SET default_statistics_target = 100;

-- Aplicar cambios
SELECT pg_reload_conf();
```

### 2. Configuración de Nginx

```nginx
# /etc/nginx/sites-available/spazen
server {
    listen 80;
    server_name spazen.com www.spazen.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name spazen.com www.spazen.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/spazen.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/spazen.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Frontend (Angular)
    location / {
        root /var/www/spazen/frontend;
        index index.html;
        try_files $uri $uri/ /index.html;
        
        # Caching
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # API Backend
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Upload size limit
    client_max_body_size 10M;

    # Logs
    access_log /var/log/nginx/spazen_access.log;
    error_log /var/log/nginx/spazen_error.log;
}
```

### 3. Configuración PM2

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'spazen-api',
    script: './backend/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    // Configuraciones de monitoreo
    min_uptime: '10s',
    max_restarts: 10,
    max_memory_restart: '1G',
    
    // Logs
    log_file: '/var/log/pm2/spazen-api.log',
    error_file: '/var/log/pm2/spazen-api-error.log',
    out_file: '/var/log/pm2/spazen-api-out.log',
    
    // Configuraciones avanzadas
    node_args: '--max-old-space-size=1024',
    kill_timeout: 5000,
    listen_timeout: 3000,
    
    // Auto-restart en cambios de archivos (solo desarrollo)
    watch: false,
    ignore_watch: ['node_modules', 'logs']
  }]
};
```

### 4. Script de Despliegue Automatizado

```bash
#!/bin/bash
# deploy-production.sh

set -e  # Exit on any error

echo "🚀 Iniciando despliegue en producción..."

# Variables
REPO_URL="https://github.com/tu-org/spazen-app.git"
DEPLOY_DIR="/var/www/spazen"
BACKUP_DIR="/var/backups/spazen"
DATE=$(date +%Y%m%d_%H%M%S)

# Función de rollback
rollback() {
    echo "❌ Error detectado. Iniciando rollback..."
    if [ -d "$BACKUP_DIR/previous" ]; then
        sudo rsync -av "$BACKUP_DIR/previous/" "$DEPLOY_DIR/"
        pm2 restart spazen-api
        echo "✅ Rollback completado"
    fi
    exit 1
}

# Trap para ejecutar rollback en caso de error
trap rollback ERR

# 1. Backup actual
echo "📦 Creando backup..."
sudo mkdir -p "$BACKUP_DIR"
if [ -d "$DEPLOY_DIR" ]; then
    sudo cp -r "$DEPLOY_DIR" "$BACKUP_DIR/backup_$DATE"
    sudo cp -r "$DEPLOY_DIR" "$BACKUP_DIR/previous"
fi

# 2. Descargar código
echo "📥 Descargando código..."
cd /tmp
git clone "$REPO_URL" spazen-deploy
cd spazen-deploy

# 3. Instalar dependencias y build
echo "🔧 Instalando dependencias..."
npm ci --production=false

echo "🏗️ Compilando aplicación..."
npm run build:prod

# 4. Tests rápidos
echo "🧪 Ejecutando tests..."
npm run lint
npm run test:headless

# 5. Backup de base de datos
echo "💾 Backup de base de datos..."
sudo -u postgres pg_dump spazen_prod > "$BACKUP_DIR/db_backup_$DATE.sql"

# 6. Migrar base de datos
echo "🗄️ Aplicando migraciones..."
NODE_ENV=production npx prisma migrate deploy

# 7. Copiar archivos
echo "📁 Copiando archivos..."
sudo rsync -av --delete dist/ "$DEPLOY_DIR/frontend/"
sudo rsync -av --delete backend/ "$DEPLOY_DIR/backend/"
sudo cp .env.production "$DEPLOY_DIR/.env"

# 8. Restart servicios
echo "🔄 Reiniciando servicios..."
pm2 restart spazen-api

# 9. Verificar salud
echo "🏥 Verificando salud del sistema..."
sleep 10

# Check API health
if curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "✅ API funcionando correctamente"
else
    echo "❌ API no responde"
    rollback
fi

# Check frontend
if curl -f http://localhost/ > /dev/null 2>&1; then
    echo "✅ Frontend funcionando correctamente"
else
    echo "❌ Frontend no responde"
    rollback
fi

# 10. Cleanup
echo "🧹 Limpiando archivos temporales..."
rm -rf /tmp/spazen-deploy

# 11. Notificación
echo "🎉 Despliegue completado exitosamente!"
echo "📊 Estadísticas:"
echo "   - Backup creado: $BACKUP_DIR/backup_$DATE"
echo "   - Base de datos migrada"
echo "   - Servicios reiniciados"
echo "   - Verificación de salud: OK"

# Opcional: Notificar via Slack/Discord/Email
# curl -X POST -H 'Content-type: application/json' \
#      --data '{"text":"✅ SpaZen desplegado exitosamente en producción"}' \
#      YOUR_SLACK_WEBHOOK_URL
```

### 5. Pipeline CI/CD

```yaml
# .github/workflows/deploy-production.yml
name: Deploy to Production

on:
  release:
    types: [published]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run full test suite
        run: |
          npm run lint
          npm run test:headless
          npm run e2e
          npm run build:prod

  deploy:
    needs: test
    runs-on: ubuntu-latest
    environment: production
    
    steps:
      - name: Deploy to production server
        uses: appleboy/ssh-action@v0.1.7
        with:
          host: ${{ secrets.PROD_HOST }}
          username: ${{ secrets.PROD_USER }}
          key: ${{ secrets.PROD_SSH_KEY }}
          script: |
            cd /var/www/spazen
            ./deploy-production.sh
      
      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        with:
          status: custom
          custom_payload: |
            {
              text: "🚀 SpaZen v${{ github.event.release.tag_name }} desplegado en producción",
              attachments: [{
                color: 'good',
                fields: [{
                  title: 'Environment',
                  value: 'Production',
                  short: true
                }, {
                  title: 'Version',
                  value: '${{ github.event.release.tag_name }}',
                  short: true
                }]
              }]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK }}
```

---

## 📱 Aplicaciones Móviles

### Build para Android

```bash
# 1. Preparar build
npm run build:prod
npx cap sync android

# 2. Configurar signing
# Generar keystore (solo primera vez)
keytool -genkey -v -keystore spazen-release.keystore -alias spazen -keyalg RSA -keysize 2048 -validity 25000

# 3. Build de release
cd android
./gradlew assembleRelease

# 4. Publicar en Play Store
# Usar Android Studio o Google Play Console
```

### Build para iOS

```bash
# 1. Preparar build
npm run build:prod
npx cap sync ios

# 2. Abrir en Xcode
npx cap open ios

# 3. Configurar certificates y provisioning profiles
# 4. Archive y distribuir via App Store Connect
```

### Configuración de Code Push (Actualizaciones OTA)

```bash
# Instalar Code Push
npm install -g code-push-cli
npm install @capacitor-community/capacitor-codepush

# Registrar app
code-push app add SpaZen-iOS ios react-native
code-push app add SpaZen-Android android react-native

# Deploy de actualización
code-push release-react SpaZen-iOS ios
code-push release-react SpaZen-Android android
```

---

## 📊 Monitoreo y Mantenimiento

### 1. Monitoreo de Aplicación

#### PM2 Monitoring
```bash
# Monitoreo en tiempo real
pm2 monit

# Logs
pm2 logs spazen-api
pm2 logs spazen-api --lines 1000

# Métricas
pm2 show spazen-api
```

#### Health Checks
```javascript
// backend/routes/health.js
app.get('/api/health', async (req, res) => {
  const health = {
    uptime: process.uptime(),
    timestamp: Date.now(),
    status: 'OK',
    checks: {
      database: 'unknown',
      redis: 'unknown',
      memory: process.memoryUsage(),
      cpu: process.cpuUsage()
    }
  };

  try {
    // Check database
    await prisma.$queryRaw`SELECT 1`;
    health.checks.database = 'OK';
  } catch (error) {
    health.checks.database = 'ERROR';
    health.status = 'ERROR';
  }

  res.status(health.status === 'OK' ? 200 : 500).json(health);
});
```

### 2. Logging y Alertas

#### Configuración de Logs
```javascript
// backend/utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

module.exports = logger;
```

#### Alertas con Cronitor
```bash
# Instalar cronitor
npm install cronitor

# Configurar alertas
curl -H "Content-Type: application/json" \
     -X POST \
     -d '{"name": "SpaZen API Health", "schedule": "*/5 * * * *"}' \
     https://cronitor.io/api/monitors
```

### 3. Backups Automatizados

```bash
#!/bin/bash
# backup-daily.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/spazen"
S3_BUCKET="spazen-backups"

# Backup de base de datos
sudo -u postgres pg_dump spazen_prod | gzip > "$BACKUP_DIR/db_$DATE.sql.gz"

# Backup de archivos
tar -czf "$BACKUP_DIR/files_$DATE.tar.gz" /var/www/spazen/uploads

# Sync a S3
aws s3 sync "$BACKUP_DIR" "s3://$S3_BUCKET/daily/"

# Limpiar backups antiguos (mantener 30 días)
find "$BACKUP_DIR" -name "*.gz" -mtime +30 -delete

echo "✅ Backup completado: $DATE"
```

```bash
# Agregar a crontab
crontab -e
# 0 2 * * * /usr/local/bin/backup-daily.sh
```

---

## 🔄 Rollback y Recuperación

### Rollback Rápido

```bash
#!/bin/bash
# rollback.sh

BACKUP_DIR="/var/backups/spazen"
DEPLOY_DIR="/var/www/spazen"

echo "🔄 Iniciando rollback..."

# 1. Restaurar archivos
if [ -d "$BACKUP_DIR/previous" ]; then
    sudo rsync -av "$BACKUP_DIR/previous/" "$DEPLOY_DIR/"
    echo "✅ Archivos restaurados"
else
    echo "❌ No se encontró backup previo"
    exit 1
fi

# 2. Rollback de base de datos (si es necesario)
read -p "¿Restaurar base de datos? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    LATEST_DB_BACKUP=$(ls -t "$BACKUP_DIR"/db_*.sql.gz | head -n1)
    if [ -f "$LATEST_DB_BACKUP" ]; then
        zcat "$LATEST_DB_BACKUP" | sudo -u postgres psql spazen_prod
        echo "✅ Base de datos restaurada"
    fi
fi

# 3. Reiniciar servicios
pm2 restart spazen-api
sudo systemctl reload nginx

echo "✅ Rollback completado"
```

### Recuperación ante Desastres

#### 1. Backup Completo del Sistema
```bash
# Crear snapshot completo
sudo rsync -av --exclude='/dev' --exclude='/proc' --exclude='/sys' --exclude='/tmp' --exclude='/run' --exclude='/mnt' --exclude='/media' --exclude='/lost+found' / /backup/system-snapshot/
```

#### 2. Documentación de Recuperación
```markdown
## Plan de Recuperación ante Desastres

### RTO (Recovery Time Objective): 4 horas
### RPO (Recovery Point Objective): 1 hora

### Escenarios de Falla:

1. **Falla de Aplicación**
   - Tiempo estimado: 15 minutos
   - Procedimiento: Rollback automático

2. **Falla de Base de Datos**
   - Tiempo estimado: 1 hora
   - Procedimiento: Restaurar desde backup

3. **Falla de Servidor**
   - Tiempo estimado: 4 horas
   - Procedimiento: Provisionar nuevo servidor + restaurar backups

4. **Falla de Datacenter**
   - Tiempo estimado: 8 horas
   - Procedimiento: Activar servidor de respaldo en otra región
```

---

## 🚨 Procedimientos de Emergencia

### Checklist de Emergencia

#### Falla Crítica Detectada
- [ ] ✅ Evaluar impacto (usuarios afectados, funcionalidades)
- [ ] ✅ Notificar al equipo via Slack/Teams
- [ ] ✅ Activar procedimiento de rollback si aplica
- [ ] ✅ Comunicar a usuarios (status page)
- [ ] ✅ Investigar causa raíz
- [ ] ✅ Implementar fix permanente
- [ ] ✅ Documentar incidente

#### Contactos de Emergencia
```yaml
DevOps Lead: +57-xxx-xxx-xxxx
Backend Lead: +57-xxx-xxx-xxxx
Frontend Lead: +57-xxx-xxx-xxxx
Product Owner: +57-xxx-xxx-xxxx
```

---

Esta guía proporciona un framework completo para migración y despliegue seguro de SpaZen en todos los entornos, desde desarrollo hasta producción, incluyendo procedimientos de recuperación y mantenimiento.