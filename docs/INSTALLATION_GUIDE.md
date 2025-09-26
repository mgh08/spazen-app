# SpaZen - Guía de Instalación y Configuración

## 🚀 Guía de Instalación Completa

### 📋 Prerrequisitos del Sistema

#### Software Requerido

| Herramienta | Versión Mínima | Versión Recomendada | Instalación |
|-------------|----------------|---------------------|-------------|
| **Node.js** | 18.0.0 | 20.x.x LTS | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.0.0 | 10.x.x | (incluido con Node.js) |
| **PostgreSQL** | 16.0 | 16.x | [postgresql.org](https://www.postgresql.org/) |
| **Git** | 2.30.0 | Latest | [git-scm.com](https://git-scm.com/) |

#### CLI Tools (Opcionales pero Recomendadas)

```bash
# Angular CLI
npm install -g @angular/cli@17

# Ionic CLI
npm install -g @ionic/cli@7

# Prisma CLI (global)
npm install -g prisma
```

---

## 📦 Instalación del Proyecto

### 1. Clonar el Repositorio

```bash
# Clonar el repositorio
git clone https://github.com/tu-organizacion/spazen-app.git
cd spazen-app

# Verificar la rama principal
git checkout main
```

### 2. Instalar Dependencias

```bash
# Instalar dependencias del proyecto
npm install

# Verificar instalación
npm list --depth=0
```

**Posibles errores comunes:**
- Si falla `npm install`, limpiar cache: `npm cache clean --force`
- Si hay conflictos de versiones, usar: `npm install --legacy-peer-deps`

---

## 🗄️ Configuración de Base de Datos

### 1. Instalar PostgreSQL 16

#### Windows (Recomendado: Installer oficial)
```bash
# Descargar de https://www.postgresql.org/download/windows/
# O usar Chocolatey
choco install postgresql16 --params '/Password:tu_password_segura'
```

#### macOS (Homebrew)
```bash
# Instalar PostgreSQL
brew install postgresql@16

# Iniciar servicio
brew services start postgresql@16

# Conectar
psql postgres
```

#### Ubuntu/Debian
```bash
# Instalar PostgreSQL 16
sudo apt update
sudo apt install postgresql-16 postgresql-contrib-16

# Cambiar a usuario postgres
sudo -u postgres psql
```

### 2. Configurar Base de Datos

```sql
-- Conectar a PostgreSQL como superusuario
psql -U postgres

-- Crear base de datos y usuario
-- Crear base de datos (usando pgAdmin o psql)
CREATE DATABASE massages
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LOCALE_PROVIDER = 'libc'
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;

-- Si usas un usuario específico para la aplicación:
-- CREATE USER spazen_user WITH ENCRYPTED PASSWORD 'tu_password';
-- GRANT ALL PRIVILEGES ON DATABASE massages TO spazen_user;

-- Salir
\q
```

### 3. Configurar Variables de Entorno

```bash
# Copiar archivo de configuración
cp .env.example .env

# Editar variables (usar tu editor favorito)
nano .env
# o
code .env
```

**Configuración mínima requerida:**
```env
# Base de datos (ajustar según tu configuración)
DATABASE_URL="postgresql://postgres:tu_password@localhost:5432/massages"
DATABASE_NAME=massages
DATABASE_USER=postgres
DATABASE_PASSWORD=tu_password

# JWT
JWT_SECRET="spazen-super-secret-jwt-key-2024-angular-ionic"

# API
API_PORT=3000
ALLOWED_ORIGINS="http://localhost:4201,http://localhost:4200,http://localhost:8100,http://localhost:8080"
```

### 4. Inicializar Base de Datos con Prisma

```bash
# Generar cliente Prisma
npm run db:generate

# Aplicar esquema a la base de datos
npm run db:push

# Poblar con datos iniciales
npm run db:seed
```

**Verificar instalación:**
```bash
# Abrir Prisma Studio para ver los datos
npm run db:studio
# Debería abrir http://localhost:5555
```

---

## ⚙️ Configuración del Entorno de Desarrollo

### 1. Verificar Configuración

```bash
# Verificar versiones
node --version    # Debe ser >= 18.0.0
npm --version     # Debe ser >= 9.0.0
ng version        # Angular CLI 17.x
ionic --version   # Ionic CLI 7.x

# Verificar PostgreSQL
psql --version    # PostgreSQL 16.x
```

### 2. Configurar IDE (Recomendado: VS Code)

#### Extensiones Recomendadas:
```json
{
  "recommendations": [
    "angular.ng-template",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "prisma.prisma",
    "ms-vscode.vscode-json",
    "ionic.ionic"
  ]
}
```

#### Configuración de VS Code (.vscode/settings.json):
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "angular.experimental-ivy": true,
  "emmet.includeLanguages": {
    "typescript": "html"
  }
}
```

### 3. Configurar Git Hooks

```bash
# Los hooks ya están configurados con Husky
# Se ejecutarán automáticamente en commits

# Probar manualmente
npm run lint
npm run format:check
npm test -- --watch=false
```

---

## 🏃‍♂️ Ejecutar el Proyecto

### Desarrollo Frontend (Angular + Ionic)

```bash
# Opción 1: Solo Angular (recomendado para desarrollo web)
npm run start:web
# Disponible en: http://localhost:4201

# Opción 2: Con Ionic serve (para preview móvil)
npm run start:ionic
# Disponible en: http://localhost:8100

# Opción 3: Angular + Mock Server (desarrollo completo)
npm start
# Frontend: http://localhost:4201
# Mock API: http://localhost:3001
```

### Desarrollo Backend (cuando esté implementado)

```bash
# Desarrollo con auto-reload
npm run server:dev
# API disponible en: http://localhost:3000

# Producción
npm run server:prod
```

### Desarrollo Mobile

```bash
# Sincronizar assets con Capacitor
npm run cap:sync

# Android (requiere Android Studio)
npm run android:dev

# iOS (requiere Xcode en macOS)
npm run ios:dev
```

---

## 🧪 Testing y Validación

### 1. Tests Unitarios

```bash
# Ejecutar tests una vez
npm test -- --watch=false --browsers=ChromeHeadless

# Ejecutar tests en modo watch
npm test

# Tests con coverage
ng test --code-coverage
```

### 2. Tests E2E

```bash
# Instalar navegadores para Playwright
npx playwright install

# Ejecutar tests E2E
npm run e2e

# Ejecutar tests E2E con UI
npm run e2e:ui
```

### 3. Linting y Formato

```bash
# Verificar linting
npm run lint

# Corregir errores automáticamente
npm run lint:fix

# Verificar formato
npm run format:check

# Formatear código
npm run format
```

### 4. Build y Verificación

```bash
# Build de desarrollo
ng build

# Build de producción
npm run build:prod

# Verificar tamaño del bundle
npm run build:prod -- --stats-json
npx webpack-bundle-analyzer dist/spazen-temp/stats.json
```

---

## 🔧 Solución de Problemas Comunes

### Problemas de Node.js/npm

**Error: "Cannot find module"**
```bash
# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**Error: "EACCES permission denied"**
```bash
# Configurar npm prefix (Linux/macOS)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### Problemas de Base de Datos

**Error: "database does not exist"**
```bash
# Recrear base de datos
dropdb spazen_db
createdb spazen_db
npm run db:push
npm run db:seed
```

**Error: "password authentication failed"**
```bash
# Verificar conexión
psql -U spazen_user -d spazen_db -h localhost

# Si falla, recrear usuario
sudo -u postgres psql
DROP USER IF EXISTS spazen_user;
CREATE USER spazen_user WITH ENCRYPTED PASSWORD 'spazen_password_2024';
GRANT ALL PRIVILEGES ON DATABASE spazen_db TO spazen_user;
```

### Problemas de Angular/Ionic

**Error: "Port already in use"**
```bash
# Usar puerto diferente
ng serve --port 4201
# o
npm run start:web -- --port 4201
```

**Error: "Cannot find Ionic"**
```bash
# Reinstalar Ionic CLI
npm uninstall -g @ionic/cli
npm install -g @ionic/cli@latest
```

### Problemas de Capacitor

**Error: "Capacitor not found"**
```bash
# Reinstalar Capacitor
npm install @capacitor/core @capacitor/cli
npx cap sync
```

**Error al ejecutar en móvil**
```bash
# Android: Verificar Android Studio y SDK
# iOS: Verificar Xcode y provisioning profiles

# Limpiar y reconstruir
npx cap clean android
npx cap copy android
npx cap open android
```

---

## 📊 Verificación de Instalación Exitosa

### Checklist Final

- [ ] ✅ Node.js 18+ instalado (`node --version`)
- [ ] ✅ npm 9+ instalado (`npm --version`)
- [ ] ✅ PostgreSQL 16+ funcionando (`psql --version`)
- [ ] ✅ Dependencias instaladas (`npm list --depth=0`)
- [ ] ✅ Base de datos creada y poblada (`npm run db:studio`)
- [ ] ✅ Variables de entorno configuradas (`.env` existe)
- [ ] ✅ Frontend ejecutándose (`npm run start:web`)
- [ ] ✅ Tests pasando (`npm test -- --watch=false`)
- [ ] ✅ Linting sin errores (`npm run lint`)
- [ ] ✅ Build exitoso (`ng build`)

### Comandos de Verificación Rápida

```bash
# Script de verificación completa
cat << 'EOF' > verify-setup.sh
#!/bin/bash
echo "🔍 Verificando instalación de SpaZen..."

echo "📦 Verificando Node.js..."
node --version || echo "❌ Node.js no encontrado"

echo "📦 Verificando npm..."
npm --version || echo "❌ npm no encontrado"

echo "🗄️ Verificando PostgreSQL..."
psql --version || echo "❌ PostgreSQL no encontrado"

echo "🔧 Verificando dependencias..."
npm list --depth=0 > /dev/null && echo "✅ Dependencias OK" || echo "❌ Faltan dependencias"

echo "🏗️ Verificando build..."
ng build > /dev/null 2>&1 && echo "✅ Build OK" || echo "❌ Build falló"

echo "✨ Verificación completada!"
EOF

chmod +x verify-setup.sh
./verify-setup.sh
```

---

## 🎯 Próximos Pasos

Una vez completada la instalación:

1. **Revisar la [Guía Técnica](./DEVELOPER_GUIDE.md)** para entender la arquitectura
2. **Explorar el código** comenzando por `src/app/app.routes.ts`
3. **Probar la aplicación** navegando por las diferentes secciones
4. **Revisar los tests** en `src/app/**/*.spec.ts`
5. **Configurar tu IDE** con las extensiones recomendadas
6. **Unirse al equipo** siguiendo las prácticas de desarrollo establecidas

---

## 📞 Soporte

Si encuentras problemas durante la instalación:

1. **Consulta esta guía** para soluciones comunes
2. **Revisa los logs** de error para obtener más detalles
3. **Verifica las versiones** de las herramientas instaladas
4. **Consulta la documentación** oficial de cada herramienta
5. **Contacta al equipo** de desarrollo para ayuda específica

¡Feliz desarrollo! 🚀