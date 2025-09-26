#!/bin/bash

# SpaZen Database Management Scripts
# Este script proporciona funciones útiles para gestionar la base de datos

set -e  # Exit on error

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para mostrar mensajes con colores
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Función para verificar si PostgreSQL está ejecutándose
check_postgres() {
    if ! pg_isready -q; then
        log_error "PostgreSQL no está ejecutándose. Por favor, iniciarlo antes de continuar."
        exit 1
    fi
    log_success "PostgreSQL está ejecutándose"
}

# Función para verificar variables de entorno
check_env() {
    if [ ! -f .env ]; then
        log_error "Archivo .env no encontrado. Copiar desde .env.example"
        exit 1
    fi
    
    source .env
    
    if [ -z "$DATABASE_URL" ]; then
        log_error "DATABASE_URL no está configurada en .env"
        exit 1
    fi
    
    log_success "Variables de entorno cargadas"
}

# Función para inicializar la base de datos
init_database() {
    log_info "Inicializando base de datos..."
    
    check_postgres
    check_env
    
    # Generar cliente Prisma
    log_info "Generando cliente Prisma..."
    npx prisma generate
    
    # Aplicar esquema
    log_info "Aplicando esquema a la base de datos..."
    npx prisma db push
    
    # Ejecutar seed
    log_info "Poblando base de datos con datos iniciales..."
    npx prisma db seed
    
    log_success "Base de datos inicializada correctamente"
}

# Función para reset completo
reset_database() {
    log_warning "⚠️  ADVERTENCIA: Esta operación eliminará TODOS los datos"
    read -p "¿Estás seguro? Escribe 'CONFIRMAR' para continuar: " confirmation
    
    if [ "$confirmation" != "CONFIRMAR" ]; then
        log_info "Operación cancelada"
        exit 0
    fi
    
    log_info "Reseteando base de datos..."
    
    check_postgres
    check_env
    
    # Reset con Prisma
    npx prisma migrate reset --force
    
    log_success "Base de datos reseteada y repoblada"
}

# Función para crear backup
backup_database() {
    check_postgres
    check_env
    
    local backup_name="spazen_backup_$(date +%Y%m%d_%H%M%S)"
    local backup_dir="./backups"
    
    mkdir -p "$backup_dir"
    
    log_info "Creando backup: $backup_name"
    
    # Extraer información de conexión de DATABASE_URL
    local db_info=$(echo "$DATABASE_URL" | sed -E 's|postgresql://([^:]+):([^@]+)@([^:]+):([^/]+)/(.+)|\1 \2 \3 \4 \5|')
    read -r db_user db_pass db_host db_port db_name <<< "$db_info"
    
    # Crear backup usando pg_dump
    PGPASSWORD="$db_pass" pg_dump -h "$db_host" -p "$db_port" -U "$db_user" -d "$db_name" \
        --no-owner --no-privileges --clean --if-exists \
        > "$backup_dir/$backup_name.sql"
    
    # Comprimir backup
    gzip "$backup_dir/$backup_name.sql"
    
    log_success "Backup creado: $backup_dir/$backup_name.sql.gz"
}

# Función para restaurar backup
restore_database() {
    check_postgres
    check_env
    
    local backup_dir="./backups"
    
    if [ ! -d "$backup_dir" ]; then
        log_error "Directorio de backups no encontrado: $backup_dir"
        exit 1
    fi
    
    log_info "Backups disponibles:"
    ls -la "$backup_dir"/*.sql.gz 2>/dev/null || {
        log_error "No se encontraron backups"
        exit 1
    }
    
    read -p "Ingresa el nombre del archivo de backup (sin ruta): " backup_file
    
    if [ ! -f "$backup_dir/$backup_file" ]; then
        log_error "Backup no encontrado: $backup_dir/$backup_file"
        exit 1
    fi
    
    log_warning "⚠️  ADVERTENCIA: Esta operación reemplazará todos los datos actuales"
    read -p "¿Continuar? (y/N): " -n 1 -r
    echo
    
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        log_info "Operación cancelada"
        exit 0
    fi
    
    log_info "Restaurando backup: $backup_file"
    
    # Extraer información de conexión
    local db_info=$(echo "$DATABASE_URL" | sed -E 's|postgresql://([^:]+):([^@]+)@([^:]+):([^/]+)/(.+)|\1 \2 \3 \4 \5|')
    read -r db_user db_pass db_host db_port db_name <<< "$db_info"
    
    # Descomprimir y restaurar
    if [[ "$backup_file" == *.gz ]]; then
        gunzip -c "$backup_dir/$backup_file" | PGPASSWORD="$db_pass" psql -h "$db_host" -p "$db_port" -U "$db_user" -d "$db_name"
    else
        PGPASSWORD="$db_pass" psql -h "$db_host" -p "$db_port" -U "$db_user" -d "$db_name" < "$backup_dir/$backup_file"
    fi
    
    log_success "Backup restaurado exitosamente"
}

# Función para ejecutar migraciones
migrate_database() {
    log_info "Ejecutando migraciones..."
    
    check_postgres
    check_env
    
    # Verificar si hay migraciones pendientes
    if npx prisma migrate status | grep -q "pending"; then
        log_info "Aplicando migraciones pendientes..."
        npx prisma migrate deploy
    else
        log_info "No hay migraciones pendientes"
    fi
    
    # Regenerar cliente
    log_info "Regenerando cliente Prisma..."
    npx prisma generate
    
    log_success "Migraciones completadas"
}

# Función para ver estado de la base de datos
status_database() {
    log_info "Estado de la base de datos:"
    
    check_postgres
    check_env
    
    echo "📊 Estado de migraciones:"
    npx prisma migrate status
    
    echo -e "\n📈 Estadísticas de datos:"
    node -e "
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    
    async function stats() {
        try {
            const users = await prisma.user.count();
            const services = await prisma.service.count();
            const bookings = await prisma.booking.count();
            const photos = await prisma.photo.count();
            const purchases = await prisma.purchase.count();
            
            console.log(\`👥 Usuarios: \${users}\`);
            console.log(\`💅 Servicios: \${services}\`);
            console.log(\`📅 Reservas: \${bookings}\`);
            console.log(\`📸 Fotos: \${photos}\`);
            console.log(\`💳 Compras: \${purchases}\`);
        } catch (error) {
            console.error('Error obteniendo estadísticas:', error.message);
        } finally {
            await prisma.\$disconnect();
        }
    }
    
    stats();
    "
}

# Función para abrir Prisma Studio
studio() {
    log_info "Abriendo Prisma Studio..."
    log_info "Prisma Studio estará disponible en: http://localhost:5555"
    npx prisma studio
}

# Función para limpiar datos específicos
clean_data() {
    log_info "Opciones de limpieza:"
    echo "1. Limpiar solo logs de auditoría"
    echo "2. Limpiar reservas pasadas"
    echo "3. Limpiar compras en estado pendiente"
    echo "4. Limpiar disponibilidad pasada"
    echo "5. Cancelar"
    
    read -p "Selecciona una opción (1-5): " option
    
    case $option in
        1)
            log_info "Limpiando logs de auditoría..."
            node -e "
            const { PrismaClient } = require('@prisma/client');
            const prisma = new PrismaClient();
            
            prisma.auditLog.deleteMany()
                .then(result => console.log(\`Eliminados \${result.count} logs\`))
                .finally(() => prisma.\$disconnect());
            "
            ;;
        2)
            log_info "Limpiando reservas pasadas..."
            node -e "
            const { PrismaClient } = require('@prisma/client');
            const prisma = new PrismaClient();
            
            prisma.booking.deleteMany({
                where: { startTime: { lt: new Date() } }
            })
                .then(result => console.log(\`Eliminadas \${result.count} reservas\`))
                .finally(() => prisma.\$disconnect());
            "
            ;;
        3)
            log_info "Limpiando compras pendientes..."
            node -e "
            const { PrismaClient } = require('@prisma/client');
            const prisma = new PrismaClient();
            
            prisma.purchase.deleteMany({
                where: { status: 'PENDING' }
            })
                .then(result => console.log(\`Eliminadas \${result.count} compras\`))
                .finally(() => prisma.\$disconnect());
            "
            ;;
        4)
            log_info "Limpiando disponibilidad pasada..."
            node -e "
            const { PrismaClient } = require('@prisma/client');
            const prisma = new PrismaClient();
            
            prisma.availability.deleteMany({
                where: { date: { lt: new Date() } }
            })
                .then(result => console.log(\`Eliminados \${result.count} slots\`))
                .finally(() => prisma.\$disconnect());
            "
            ;;
        5)
            log_info "Operación cancelada"
            ;;
        *)
            log_error "Opción inválida"
            ;;
    esac
}

# Función para mostrar ayuda
show_help() {
    echo "SpaZen Database Management Tool"
    echo ""
    echo "Uso: $0 [COMANDO]"
    echo ""
    echo "Comandos disponibles:"
    echo "  init         Inicializar base de datos (generate + push + seed)"
    echo "  reset        Reset completo de la base de datos"
    echo "  migrate      Ejecutar migraciones pendientes"
    echo "  backup       Crear backup de la base de datos"
    echo "  restore      Restaurar backup"
    echo "  status       Mostrar estado de la base de datos"
    echo "  studio       Abrir Prisma Studio"
    echo "  clean        Limpiar datos específicos"
    echo "  help         Mostrar esta ayuda"
    echo ""
    echo "Ejemplos:"
    echo "  $0 init      # Configurar base de datos desde cero"
    echo "  $0 backup    # Crear backup antes de cambios importantes"
    echo "  $0 studio    # Explorar datos visualmente"
}

# Función principal
main() {
    case "${1:-help}" in
        "init")
            init_database
            ;;
        "reset")
            reset_database
            ;;
        "migrate")
            migrate_database
            ;;
        "backup")
            backup_database
            ;;
        "restore")
            restore_database
            ;;
        "status")
            status_database
            ;;
        "studio")
            studio
            ;;
        "clean")
            clean_data
            ;;
        "help"|*)
            show_help
            ;;
    esac
}

# Ejecutar función principal con argumentos
main "$@"