import type { NivelJuego, Question } from "../models/Question";
import type { ScorePayload } from "../models/Score";

export interface GameSnapshot {
  preguntaActual: Question | null;
  indiceActual: number;
  totalPreguntas: number;
  puntos: number;
  aciertos: number;
  errores: number;
  terminado: boolean;
}

export class QuizGame {
  private questions: Question[];
  private currentIndex: number;
  private score: number;
  private correctAnswers: number;
  private wrongAnswers: number;
  private startTime: number;

  constructor(questions: Question[]) {
    this.questions = questions;
    this.currentIndex = 0;
    this.score = 0;
    this.correctAnswers = 0;
    this.wrongAnswers = 0;
    this.startTime = Date.now();
  }

  getCurrentQuestion(): Question | null {
    if (this.currentIndex >= this.questions.length) {
      return null;
    }

    return this.questions[this.currentIndex];
  }

  answerQuestion(selectedOption: number): boolean {
    const currentQuestion = this.getCurrentQuestion();

    if (!currentQuestion) {
      return false;
    }

    const isCorrect = selectedOption === currentQuestion.respuesta;

    if (isCorrect) {
      this.score += 100;
      this.correctAnswers++;
    } else {
      this.wrongAnswers++;
    }

    this.currentIndex++;

    return isCorrect;
  }

  isFinished(): boolean {
    return this.currentIndex >= this.questions.length;
  }

  getElapsedSeconds(): number {
    return Math.floor((Date.now() - this.startTime) / 1000);
  }

  getSnapshot(): GameSnapshot {
    return {
      preguntaActual: this.getCurrentQuestion(),
      indiceActual: this.currentIndex,
      totalPreguntas: this.questions.length,
      puntos: this.score,
      aciertos: this.correctAnswers,
      errores: this.wrongAnswers,
      terminado: this.isFinished()
    };
  }

  getFinalResult(nombre: string, nivel: NivelJuego): ScorePayload {
    return {
      nombre,
      puntos: this.score,
      tiempo_segundos: this.getElapsedSeconds(),
      nivel,
      aciertos: this.correctAnswers,
      errores: this.wrongAnswers
    };
  }
}