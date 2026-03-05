VIP2CARS Minisistema

Este proyecto es un minisistema para la empresa VIP2CARS, del rubro automotriz.
Permite gestionar clientes, vehículos, usuarios, roles y tipos de documentos, y tiene logs de auditoría para controlar acciones importantes.
Está construido con Laravel (PHP 8.5), MySQL 8, Node.js 20 / TypeScript, y Inertia.js + React para el frontend.

Requisitos

Docker y Docker Compose

Node.js y npm (para ejecutar TypeScript / React)

Composer (para Laravel)

Un editor de código como VSCode

Estructura del proyecto

vip2cars-sistema/
├─ src/ (Código Laravel + React/TypeScript)
├─ docker/ (Dockerfiles y configuración de contenedores)
├─ docker-compose.yml (Configuración general de servicios)
└─ README.md

Contenedores configurados:

app → Laravel / PHP-FPM

mysql → Base de datos MySQL 8

nginx → Servidor web que sirve Laravel

node → Node.js para compilar TypeScript / React

phpmyadmin → PhpMyAdmin para administración de la base de datos

Configuración de Docker

Verifica que los puertos no estén ocupados. Por defecto:

Laravel/Nginx: 8000

MySQL: 3307 (para no interferir con MySQL local)

PhpMyAdmin: 8080

Si estos puertos ya se usan, cambia en el docker-compose.yml.

Variables de entorno de MySQL (en docker-compose.yml):

MYSQL_ROOT_PASSWORD: root
MYSQL_DATABASE: vip2cars
MYSQL_USER: vip2cars
MYSQL_PASSWORD: vip2cars123

Si quieres usar otros nombres de usuario o contraseña, cámbialos aquí y también en el .env de Laravel:

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=vip2cars
DB_USERNAME=vip2cars
DB_PASSWORD=vip2cars123

Levantar los contenedores

En la carpeta raíz, ejecutar:

docker-compose up -d --build

Esto hará:

Construir la imagen de Laravel + PHP

Levantar MySQL

Levantar Nginx

Levantar Node.js

Levantar PhpMyAdmin

Configurar Laravel y la base de datos

Entrar al contenedor de Laravel:

docker exec -it vip2cars_app bash

Instalar dependencias si no lo hiciste:

composer install
npm install

Configurar .env (ya explicado arriba)

Crear las tablas y cargar datos iniciales:

php artisan migrate:fresh --seed

Esto creará todas las tablas:

users (usuarios)

roles

generos

tipo_documentos

clientes

marcas

modelos

vehiculos

audit_logs

y cargará los datos de prueba (roles, géneros, tipos de documentos).

Frontend TypeScript / React

Entrar al contenedor de Node:

docker exec -it vip2cars_node bash

Instalar dependencias:

npm install

Levantar el servidor de desarrollo:

npm run dev

Abrir en el navegador el enlace que muestre la terminal (por defecto http://localhost:5173
).

Acceso a PhpMyAdmin

URL: http://localhost:8080

Usuario: root
Contraseña: root
Base de datos: vip2cars

Login y Dashboard

Laravel está preparado para login y registro de usuarios.

Usuarios tienen roles y géneros, y pueden tener tipo de documento y número de documento únicos.

Frontend en TypeScript usa SweetAlert2 para mostrar alertas de login exitoso o fallido.

Puedes cambiar la imagen del login editando el componente Login.tsx.

Dashboard protegido por middleware auth y verified.

Cambios importantes si alguien usa otro Docker

Cambiar los puertos en docker-compose.yml si están ocupados.

Asegurarse de actualizar .env con los datos correctos de la base de datos.

Si se quiere persistencia de datos, mantener el volumen mysql_data o crear uno nuevo.

el usuario es admin@vip2cars.com y contraseña admin123

LA BD ES vip2cars.sql