#!/bin/bash

# Salir inmediatamente si un comando falla
set -e

echo "🚀 Iniciando proceso de despliegue en Producción..."

# 1. Traer los últimos cambios (Descomentar si el código se actualiza vía Git en el servidor)
# echo "📥 Obteniendo últimos cambios del repositorio..."
# git pull origin main

# 2. Levantar los contenedores de producción (Construye las imágenes si hay cambios en el Dockerfile)
echo "📦 Levantando servicios de Docker en segundo plano..."
docker compose -f docker-compose.prod.yml up -d --build

# 3. Compilar los assets del frontend (Vite/React)
# Usamos un contenedor de Node temporal para no instalar Node.js directamente en el servidor ni en el contenedor PHP.
echo "🎨 Instalando paquetes de Node y compilando assets (npm run build)..."
docker run --rm -v $(pwd):/app -w /app node:20-alpine sh -c "npm install && npm run build"

# 4. Instalar dependencias de PHP para producción
echo "🐘 Instalando dependencias de Composer..."
docker compose -f docker-compose.prod.yml exec -T app composer install --no-interaction --prefer-dist --optimize-autoloader --no-dev

# 5. Ejecutar migraciones de base de datos
echo "🗄️ Ejecutando migraciones (con --force para producción)..."
docker compose -f docker-compose.prod.yml exec -T app php artisan migrate --force

# 6. Limpiar y generar las cachés de Laravel
echo "⚡ Optimizando configuración y cachés de Laravel..."
docker compose -f docker-compose.prod.yml exec -T app php artisan optimize:clear
docker compose -f docker-compose.prod.yml exec -T app php artisan config:cache
docker compose -f docker-compose.prod.yml exec -T app php artisan event:cache
docker compose -f docker-compose.prod.yml exec -T app php artisan route:cache
docker compose -f docker-compose.prod.yml exec -T app php artisan view:cache

# 7. Asegurar que los permisos de almacenamiento son los correctos
echo "🔐 Ajustando permisos de directorios storage y bootstrap/cache..."
# En el Dockerfile actual se usa un usuario 'dev', nos aseguramos que ese usuario o www-data tengan permisos
docker compose -f docker-compose.prod.yml exec -T --user root app chown -R dev:www-data /var/www/storage /var/www/bootstrap/cache
docker compose -f docker-compose.prod.yml exec -T --user root app chmod -R 775 /var/www/storage /var/www/bootstrap/cache

echo "✅ ¡Despliegue completado con éxito! Tu aplicación ya está actualizada."
