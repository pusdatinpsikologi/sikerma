# ------------------------------
# Stage 1 - PHP & Frontend Build
# ------------------------------
FROM php:8.5-fpm AS build

RUN apt-get update && apt-get install -y \
    git curl unzip libpng-dev libonig-dev libxml2-dev libzip-dev libpq-dev libicu-dev \
    nodejs npm \
&& docker-php-ext-install pdo_pgsql pgsql mbstring bcmath exif pcntl gd zip intl \
&& apt-get clean && rm -rf /var/lib/apt/lists/*

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/sikerma

# Copy dependency files
COPY composer.json composer.lock ./
COPY package.json package-lock.json* ./

# Install dependencies
RUN composer install --no-dev --no-scripts --no-interaction --prefer-dist --optimize-autoloader
RUN npm ci

# Copy app source
COPY . .

RUN rm -rf node_modules

# Optimize autoloader
RUN composer dump-autoload --optimize

# Fix storage/cache directories and permissions
RUN mkdir -p bootstrap/cache \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
 && chown -R www-data:www-data storage bootstrap/cache public/build \
 && chmod -R 775 storage bootstrap/cache \
 && chmod -R 755 public/build

# ------------------------------
# Stage 2 - Production Runtime
# ------------------------------
FROM php:8.5-fpm

WORKDIR /var/www/sikerma

RUN apt-get update && apt-get install -y \
    libpng-dev libonig-dev libxml2-dev libzip-dev libpq-dev libicu-dev \
 && docker-php-ext-install pdo_pgsql pgsql mbstring bcmath exif pcntl gd zip intl \
 && apt-get clean && rm -rf /var/lib/apt/lists/*

# Copy built app
COPY --from=build /var/www/sikerma /var/www/sikerma

# Entrypoint script
RUN printf '#!/bin/sh\n\
set -e\n\
\n\
# Laravel writable dirs inside container\n\
for dir in bootstrap/cache storage/framework/cache storage/framework/sessions storage/framework/views; do\n\
    mkdir -p "$dir"\n\
    chown -R www-data:www-data "$dir"\n\
    chmod -R 775 "$dir"\n\
done\n\
\n\
# Ensure public/build exists but don’t change ownership if bind mounted\n\
if [ ! -d public/build ]; then\n\
    mkdir -p public/build\n\
fi\n\
\n\
# Detect if public/build is a mount point (bind mount or volume)\n\
if ! mountpoint -q public/build; then\n\
    # Only set permissions if it’s not a bind mount\n\
    chown -R www-data:www-data public/build\n\
    chmod -R 755 public/build\n\
fi\n\
\n\
echo "Clearing Laravel caches..."\n\
php artisan config:clear || true\n\
php artisan route:clear || true\n\
php artisan view:clear || true\n\
php artisan cache:clear || true\n\
exec "$@"\n' > /docker-entrypoint.sh \
 && chmod +x /docker-entrypoint.sh

# Use www-data for PHP-FPM runtime
USER www-data

EXPOSE 9000
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["php-fpm"]
