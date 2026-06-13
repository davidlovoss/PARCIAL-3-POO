import axios from "axios";
import type { NivelJuego, Question } from "../models/Question";
import type { RankingItem, ScorePayload } from "../models/Score";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function obtenerEjercicios(
  nivel: NivelJuego,
  cantidad: number
): Promise<Question[]> {
  const response = await axios.get(`${API_URL}/ejercicios`, {
    params: {
      nivel,
      cantidad
    }
  });

  return response.data.ejercicios;
}

export async function guardarPuntaje(data: ScorePayload): Promise<void> {
  await axios.post(`${API_URL}/puntajes`, data);
}

export async function obtenerRanking(): Promise<RankingItem[]> {
  const response = await axios.get(`${API_URL}/puntajes/ranking`);
  return response.data.ranking;
}