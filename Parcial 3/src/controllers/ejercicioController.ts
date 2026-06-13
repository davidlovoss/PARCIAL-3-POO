import { Request, Response } from "express";
import { EjercicioService } from "../services/ejercicioService";
import { NivelJuego } from "../models/puntaje";

export class EjercicioController {
  static obtenerEjercicios(req: Request, res: Response) {
    try {
      const nivel = (req.query.nivel as NivelJuego) || "facil";
      const cantidad = Number(req.query.cantidad) || 5;

      const nivelesPermitidos = ["facil", "medio", "dificil", "cinta"];

      if (!nivelesPermitidos.includes(nivel)) {
        return res.status(400).json({
          mensaje: "Nivel no válido. Usa: facil, medio, dificil o cinta."
        });
      }

      const ejercicios = EjercicioService.generarEjercicios(nivel, cantidad);

      return res.json({
        mensaje: "Ejercicios generados correctamente",
        ejercicios
      });
    } catch (error) {
      return res.status(500).json({
        mensaje: "Error al generar ejercicios",
        error
      });
    }
  }
}