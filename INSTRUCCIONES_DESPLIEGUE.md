# 🚀 Guía de Despliegue en Producción (Linux VPS)

He creado los archivos necesarios para que puedas desplegar tu proyecto en un servidor Linux. Este método está basado en llevar tu código al servidor y compilar/levantar todo usando Docker.

## Archivos Creados

1. **[docker-compose.prod.yml](file:///c:/Users/otero/Documents/Proyectos/TuProyecto/administrator/docker-compose.prod.yml)**: Versión de producción donde se restringen los puertos de bases de datos para que no estén expuestos a internet por seguridad.
2. **[deploy.sh](file:///c:/Users/otero/Documents/Proyectos/TuProyecto/administrator/deploy.sh)**: Script automatizado que se encarga de todo el proceso de actualización.

## Pasos para Desplegar por Primera Vez

Sigue estas instrucciones una vez que accedas a la consola SSH de tu servidor Linux (Ubuntu/Debian recomendado):

### 1. Preparar el Servidor

Primero, instala Docker y Docker Compose, y también Git si no lo tienes:

```bash
sudo apt update
sudo apt install -y git docker.io docker-compose-v2
```

> [!NOTE]
> Asegúrate de que el demonio de Docker esté corriendo: `sudo systemctl enable --now docker`

### 2. Clonar el Proyecto

Clona el código en tu servidor (idealmente en `/var/www/` o en tu carpeta de usuario):

```bash
mkdir -p /var/www
cd /var/www
git clone https://tu-repositorio.com/tu-proyecto.git
cd tu-proyecto
```

### 3. Configurar el Entorno

Crea tu archivo `.env` para producción copiando el de ejemplo y configurando las credenciales seguras (contraseñas fuertes para las BD y APP_ENV=production):

```bash
cp .env.example .env
nano .env # Edita con tus claves reales
```

### 4. Ejecutar el Script de Despliegue

Deberás darle permisos de ejecución al script `deploy.sh` y ejecutarlo:

```bash
chmod +x deploy.sh
./deploy.sh
```

> [!TIP]
> **¿Qué hace `deploy.sh` exactamente?**
> - Levanta `docker-compose.prod.yml`.
> - Usa un contenedor temporal de Node.js ultra ligero (`node:20-alpine`) para instalar NPM y compilar los assets de Vite sin ensuciar tu servidor.
> - Ejecuta `composer install` dentro de PHP optimizando el autoloader.
> - Ejecuta migraciones (`migrate --force`).
> - Cachea la configuración, rutas y vistas para máxima velocidad.
> - Establece permisos correctos para las carpetas `storage`.

## Actualizaciones Posteriores

Cada vez que subas cambios a tu repositorio y quieras actualizar el servidor, simplemente entras al servidor y ejecutas:

```bash
cd /var/www/tu-proyecto
git pull origin main
./deploy.sh
```
*(Puedes descomentar las líneas de `git pull` dentro de `deploy.sh` para que se haga solo al llamar al script).*

> [!WARNING]
> Este despliegue expone tu aplicación web en el puerto **80**. Se recomienda encarecidamente utilizar un servicio como **Cloudflare** (que provee HTTPS automático dirigiendo el tráfico al puerto 80 de tu IP) o instalar un proxy reverso como **Nginx Proxy Manager / Traefik** si quieres manejar los certificados Let's Encrypt tú mismo dentro del servidor.
