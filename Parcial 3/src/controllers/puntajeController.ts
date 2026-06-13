import { Request, Response } from "express";
import { PuntajeService } from "../services/puntajeService";

export class PuntajeController {
  static async registrarPuntaje(req: Request, res: Response) {
    try {
      const {
        nombre,
        puntos,
        tiempo_segundos,
        nivel,
        aciertos,
        errores
      } = req.body;

      if (!nombre || puntos === undefined || tiempo_segundos === undefined || !nivel) {
        return res.status(400).json({
          mensaje: "Faltan datos obligatorios"
        });
      }

      const resultado = await PuntajeService.registrarPuntaje({
        nombre,
        puntos,
        tiempo_segundos,
        nivel,
        aciertos,
        errores
      });

      return res.status(201).json(resultado);
    } catch (error) {
      return res.status(500).json({
        mensaje: "Error al registrar puntaje",
        error
      });
    }
  }

  static async obtenerPuntajes(req: Request, res: Response) {
    try {
      const puntajes = await PuntajeService.obtenerPuntajes();

      return res.json({
        mensaje: "Puntajes obtenidos correctamente",
        puntajes
      });
    } catch (error) {
      return res.status(500).json({
        mensaje: "Error al obtener puntajes",
        error
      });
    }
  }

  static async obtenerRanking(req: Request, res: Response) {
    try {
      const ranking = await PuntajeService.obtenerRanking();

      return res.json({
        mensaje: "Ranking obtenido correctamente",
        ranking
      });
    } catch (error) {
      return res.status(500).json({
        mensaje: "Error al obtener ranking",
        error
      });
    }
  }
}