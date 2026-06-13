export type NivelJuego = "facil" | "medio" | "dificil" | "cinta";

export interface Puntaje {
  id_puntaje?: number;
  id_jugador?: number;
  nombre: string;
  puntos: number;
  tiempo_segundos: number;
  nivel: NivelJuego;
  aciertos: number;
  errores: number;
}