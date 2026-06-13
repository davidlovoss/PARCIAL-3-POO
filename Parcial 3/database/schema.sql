CREATE DATABASE IF NOT EXISTS db_resta;
USE db_resta;

CREATE TABLE IF NOT EXISTS jugadores (
    id_jugador INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS puntajes (
    id_puntaje INT AUTO_INCREMENT PRIMARY KEY,
    id_jugador INT NOT NULL,
    puntos INT NOT NULL,
    nivel ENUM('facil', 'medio', 'dificil', 'cinta') NOT NULL,
    aciertos INT NOT NULL,
    errores INT NOT NULL,

    FOREIGN KEY (id_jugador) REFERENCES jugadores(id_jugador)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);