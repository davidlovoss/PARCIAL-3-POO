import type { NivelJuego } from "./puntaje";

export interface Ejercicio {
  id: number;
  nivel: NivelJuego;
  pregunta: string;
  opciones: number[];
  respuesta: number;
  pista: string;
}