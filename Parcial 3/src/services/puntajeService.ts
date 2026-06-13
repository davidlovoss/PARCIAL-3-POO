import { pool } from "../config/database";
import { Puntaje } from "../models/puntaje";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export class PuntajeService {
  static async registrarPuntaje(data: Puntaje) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      await connection.query(
        `INSERT INTO jugadores (nombre)
         VALUES (?)
         ON DUPLICATE KEY UPDATE nombre = VALUES(nombre)`,
        [data.nombre]
      );

      const [jugadorRows] = await connection.query<RowDataPacket[]>(
        "SELECT id_jugador FROM jugadores WHERE nombre = ?",
        [data.nombre]
      );

if (jugadorRows.length === 0) {
  throw new Error("No se pudo encontrar el jugador registrado");
}

const idJugador = jugadorRows[0]!.id_jugador;

      const [resultado] = await connection.query<ResultSetHeader>(
        `INSERT INTO puntajes
        (id_jugador, puntos, tiempo_segundos, nivel, aciertos, errores)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
          idJugador,
          data.puntos,
          data.tiempo_segundos,
          data.nivel,
          data.aciertos,
          data.errores
        ]
      );

      await connection.commit();

      return {
        id_puntaje: resultado.insertId,
        mensaje: "Puntaje registrado correctamente"
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async obtenerPuntajes() {
    const [rows] = await pool.query(
      `SELECT 
        p.id_puntaje,
        j.nombre,
        p.puntos,
        p.tiempo_segundos,
        p.nivel,
        p.aciertos,
        p.errores
      FROM puntajes p
      INNER JOIN jugadores j ON p.id_jugador = j.id_jugador
      ORDER BY p.id_puntaje DESC`
    );

    return rows;
  }

  static async obtenerRanking() {
    const [rows] = await pool.query(
      `SELECT 
        j.nombre,
        p.puntos,
        p.tiempo_segundos,
        p.nivel,
        p.aciertos,
        p.errores
      FROM puntajes p
      INNER JOIN jugadores j ON p.id_jugador = j.id_jugador
      ORDER BY p.puntos DESC, p.tiempo_segundos ASC
      LIMIT 10`
    );

    return rows;
  }
}