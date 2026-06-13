import type { NivelJuego } from "./Question";

export interface ScorePayload {
  nombre: string;
  puntos: number;
  tiempo_segundos: number;
  nivel: NivelJuego;
  aciertos: number;
  errores: number;
}

export interface RankingItem {
  nombre: string;
  puntos: number;
  tiempo_segundos: number;
  nivel: NivelJuego;
  aciertos: number;
  errores: number;
}