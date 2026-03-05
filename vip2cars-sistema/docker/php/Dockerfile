FROM php:8.4-fpm

# Instalo dependencias del sistema que necesito
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    curl

# Instalo extensiones de PHP que usa Laravel
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# Copio Composer al contenedor
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Defino la carpeta de trabajo
WORKDIR /var/www