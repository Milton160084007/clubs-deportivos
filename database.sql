-- Script SQL - Sistema de Gestión de Clubs Deportivos

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS clubs_deportivos
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;

USE clubs_deportivos;

-- Tabla: clubes
CREATE TABLE IF NOT EXISTS clubes (
    club_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    deporte VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(200) NOT NULL,
    fecha_fundacion DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla: miembros
CREATE TABLE IF NOT EXISTS miembros (
    miembro_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    telefono VARCHAR(20) NULL,
    club_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubes(club_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Datos
INSERT INTO clubes (nombre, deporte, ubicacion, fecha_fundacion) VALUES
('Club Deportivo Quito', 'Fútbol', 'Quito, Ecuador', '2010-03-15'),
('Tigres del Norte', 'Baloncesto', 'Guayaquil, Ecuador', '2015-08-20'),
('Águilas Azules', 'Natación', 'Cuenca, Ecuador', '2018-01-10');

INSERT INTO miembros (nombre, apellido, email, telefono, club_id) VALUES
('Carlos', 'Pérez', 'carlos.perez@email.com', '0991234567', 1),
('María', 'González', 'maria.gonzalez@email.com', '0987654321', 1),
('Juan', 'López', 'juan.lopez@email.com', '0976543210', 2),
('Ana', 'Martínez', 'ana.martinez@email.com', '0965432109', 3);
