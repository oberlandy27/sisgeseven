-- Script de inicialización de la base de datos
-- Ejecutar este script después de crear la base de datos

-- Crear la base de datos (ejecutar como superusuario)
-- CREATE DATABASE gestion_contratacion_tecnica;

-- Conectarse a la base de datos
-- \c gestion_contratacion_tecnica;

-- Las tablas se crearán automáticamente mediante Sequelize
-- Este script es solo para referencia

-- Extensiones útiles (opcional)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Índices adicionales para mejorar el rendimiento (opcional)
-- Estos se pueden agregar después de que Sequelize cree las tablas

-- Índice para búsquedas por email en usuarios
-- CREATE INDEX idx_usuarios_email ON usuarios(email);

-- Índice para búsquedas por fecha en eventos
-- CREATE INDEX idx_eventos_fecha_inicio ON eventos(fecha_inicio);
-- CREATE INDEX idx_eventos_fecha_fin ON eventos(fecha_fin);

-- Índice para búsquedas por estado en cotizaciones
-- CREATE INDEX idx_cotizaciones_estado ON cotizaciones(estado);

-- Índice para búsquedas por categoría en servicios técnicos
-- CREATE INDEX idx_servicios_categoria ON servicios_tecnicos(categoria);

