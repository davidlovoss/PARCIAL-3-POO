export type NivelJuego = "facil" | "medio" | "dificil" | "cinta";

export interface Question {
  id: number;
  nivel: NivelJuego;
  pregunta: string;
  opciones: number[];
  respuesta: number;
  pista: string;
}