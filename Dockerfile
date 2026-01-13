# ------------------------------
# Stage 1 - PHP & Frontend Build
# ------------------------------
FROM php:8.4-fpm AS build

RUN apt-get update && apt-get install -y \
    git curl unzip \
    libpng-dev libonig-dev libxml2-dev libzip-dev libpq-dev libicu-dev \
    libreoffice imagemagick ghostscript potrace \
    nodejs npm \
 && docker-php-ext-install \
    pdo_pgsql pgsql mbstring bcmath exif pcntl gd zip intl opcache \
 && rm -rf /var/lib/apt/lists/*

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/sikerma

# ---- Composer cache layer
COPY composer.json composer.lock ./
RUN composer install --no-dev --prefer-dist --optimize-autoloader

# ---- NPM cache layer
COPY package.json package-lock.json ./
RUN npm ci

# ---- App source last
COPY . .

RUN npm run build && rm -rf node_modules

RUN mkdir -p bootstrap/cache \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    public/build \
 && chown -R www-data:www-data storage bootstrap/cache public/build \
 && chmod -R 775 storage bootstrap/cache \
 && chmod -R 755 public/build


# ------------------------------
# Stage 2 - PHP Runtime
# ------------------------------
FROM php:8.4-fpm AS php

WORKDIR /var/www/sikerma

RUN apt-get update && apt-get install -y \
    libpng-dev libonig-dev libxml2-dev libzip-dev libpq-dev libicu-dev \
    libreoffice imagemagick ghostscript potrace \
 && rm -rf /var/lib/apt/lists/*

# Copy PHP extensions from build stage
COPY --from=build /usr/local/lib/php/extensions /usr/local/lib/php/extensions
COPY --from=build /usr/local/etc/php/conf.d /usr/local/etc/php/conf.d

COPY docker/php/opcache.ini /usr/local/etc/php/conf.d/opcache.ini
COPY --from=build /var/www/sikerma /var/www/sikerma

EXPOSE 9000
CMD ["php-fpm"]

# ------------------------------
# Stage 3 - Nginx
# ------------------------------
FROM nginx:alpine AS web

WORKDIR /var/www/sikerma

# Copy the entire public directory with built assets
COPY --from=build /var/www/sikerma/public /var/www/sikerma/public

# Set proper permissions for nginx user
RUN chown -R nginx:nginx /var/www/sikerma/public \
 && chmod -R 755 /var/www/sikerma/public

EXPOSE 80
