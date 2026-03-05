# Encuestas Anónimas

## Descripción
Script SQL para crear la base de datos de un sistema de encuestas anónimas.

## Estructura
- surveys - Encuestas
- questions - Preguntas
- options - Opciones de respuesta
- responses - Respuestas por usuario
- response_answers - Detalle de respuestas

## Instalación
1. Abre phpMyAdmin o MySQL CLI
2. Ejecuta el script encuestas_db.sql
3. ¡Listo! La BD estará creada con todas las tablas y relaciones

## Diagrama
Ver archivo diagrama_encuestas.pdf en la carpeta /docs

## Características
- Encuestas anónimas (no guarda datos personales)
- Soporta múltiples tipos de preguntas
- Validación CHECK para ratings (1-5)
- Relaciones con ON DELETE CASCADE