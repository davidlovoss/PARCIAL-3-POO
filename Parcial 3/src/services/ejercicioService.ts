import type { Ejercicio } from "../models/ejercicio";
import type { NivelJuego } from "../models/puntaje";

export class EjercicioService {
  private static readonly bancoPreguntas: Record<NivelJuego, Ejercicio[]> = {
    facil: [
      {
        id: 1,
        nivel: "facil",
        pregunta: "Si tienes 12 estrellas y quitas 5, ¿cuántas quedan?",
        opciones: [7, 6, 8, 9],
        respuesta: 7,
        pista: "Piensa en quitar 5 objetos de un grupo de 12."
      },
      {
        id: 2,
        nivel: "facil",
        pregunta: "Si tienes 24 globos y quitas 10, ¿cuántos quedan?",
        opciones: [14, 12, 10, 16],
        respuesta: 14,
        pista: "Quitar 10 significa quitar una decena."
      },
      {
        id: 3,
        nivel: "facil",
        pregunta: "Si tienes 35 lápices y prestas 12, ¿cuántos te quedan?",
        opciones: [23, 22, 25, 21],
        respuesta: 23,
        pista: "Resta primero unidades y luego decenas."
      },
      {
        id: 4,
        nivel: "facil",
        pregunta: "Si tienes 48 dulces y regalas 16, ¿cuántos quedan?",
        opciones: [32, 34, 30, 36],
        respuesta: 32,
        pista: "48 menos 16 es quitar una decena y seis unidades."
      },
      {
        id: 5,
        nivel: "facil",
        pregunta: "Si tienes 59 fichas y quitas 27, ¿cuántas quedan?",
        opciones: [32, 31, 34, 36],
        respuesta: 32,
        pista: "Resta 9 - 7 y luego 5 - 2."
      }
    ],

    medio: [
      {
        id: 1,
        nivel: "medio",
        pregunta: "Resuelve la resta: 32 - 15",
        opciones: [17, 18, 16, 15],
        respuesta: 17,
        pista: "Como 2 no puede quitar 5, debes prestar una decena."
      },
      {
        id: 2,
        nivel: "medio",
        pregunta: "Resuelve la resta: 41 - 18",
        opciones: [23, 24, 22, 21],
        respuesta: 23,
        pista: "Convierte el 1 en 11 prestando una decena."
      },
      {
        id: 3,
        nivel: "medio",
        pregunta: "Resuelve la resta: 54 - 27",
        opciones: [27, 28, 26, 25],
        respuesta: 27,
        pista: "Presta una decena para poder restar las unidades."
      },
      {
        id: 4,
        nivel: "medio",
        pregunta: "Resuelve la resta: 73 - 38",
        opciones: [35, 36, 34, 33],
        respuesta: 35,
        pista: "Primero resuelve las unidades prestando."
      },
      {
        id: 5,
        nivel: "medio",
        pregunta: "Resuelve la resta: 82 - 46",
        opciones: [36, 38, 34, 35],
        respuesta: 36,
        pista: "Presta una decena porque 2 no puede quitar 6."
      }
    ],

    dificil: [
      {
        id: 1,
        nivel: "dificil",
        pregunta: "Resuelve la resta de tres cifras: 245 - 123",
        opciones: [122, 132, 112, 124],
        respuesta: 122,
        pista: "Resta unidades, decenas y centenas en orden."
      },
      {
        id: 2,
        nivel: "dificil",
        pregunta: "Resuelve la resta de tres cifras: 356 - 124",
        opciones: [232, 242, 222, 230],
        respuesta: 232,
        pista: "En esta resta puedes avanzar columna por columna."
      },
      {
        id: 3,
        nivel: "dificil",
        pregunta: "Resuelve la resta de tres cifras: 421 - 206",
        opciones: [215, 225, 205, 216],
        respuesta: 215,
        pista: "Observa que en las decenas hay que tener cuidado con el cero."
      },
      {
        id: 4,
        nivel: "dificil",
        pregunta: "Resuelve la resta de tres cifras: 540 - 278",
        opciones: [262, 272, 252, 268],
        respuesta: 262,
        pista: "Puede que necesites prestar para restar las unidades."
      },
      {
        id: 5,
        nivel: "dificil",
        pregunta: "Resuelve la resta de tres cifras: 703 - 458",
        opciones: [245, 255, 235, 248],
        respuesta: 245,
        pista: "Cuando hay cero en medio, debes prestar con más cuidado."
      }
    ],

    cinta: [
      {
        id: 1,
        nivel: "cinta",
        pregunta: "En una cinta el total es 20 y una parte es 8. ¿Cuál es la parte que falta?",
        opciones: [12, 10, 14, 11],
        respuesta: 12,
        pista: "Si conoces el total y una parte, debes restar."
      },
      {
        id: 2,
        nivel: "cinta",
        pregunta: "En una cinta el total es 35 y una parte es 14. ¿Cuál es la parte que falta?",
        opciones: [21, 20, 19, 22],
        respuesta: 21,
        pista: "La parte faltante se encuentra con 35 - 14."
      },
      {
        id: 3,
        nivel: "cinta",
        pregunta: "En una cinta el total es 48 y una parte es 19. ¿Cuál es la parte que falta?",
        opciones: [29, 28, 30, 27],
        respuesta: 29,
        pista: "Resta la parte conocida al total."
      },
      {
        id: 4,
        nivel: "cinta",
        pregunta: "En una cinta el total es 76 y una parte es 28. ¿Cuál es la parte que falta?",
        opciones: [48, 46, 50, 47],
        respuesta: 48,
        pista: "La cinta completa representa el total."
      },
      {
        id: 5,
        nivel: "cinta",
        pregunta: "En una cinta el total es 120 y una parte es 47. ¿Cuál es la parte que falta?",
        opciones: [73, 72, 74, 70],
        respuesta: 73,
        pista: "Calcula 120 - 47 para encontrar la parte faltante."
      }
    ]
  };

  private static readonly posicionesCorrectas = [1, 3, 0, 2, 1];

  static generarEjercicios(nivel: NivelJuego, cantidad: number = 5): Ejercicio[] {
    const preguntas = this.bancoPreguntas[nivel] || this.bancoPreguntas.facil;

    return preguntas.slice(0, cantidad).map((pregunta, index) => {
      const posicionCorrecta = this.posicionesCorrectas[index] ?? 0;

      return {
        ...pregunta,
        opciones: this.ubicarRespuestaCorrecta(
          pregunta.opciones,
          pregunta.respuesta,
          posicionCorrecta
        )
      };
    });
  }

  private static ubicarRespuestaCorrecta(
    opcionesOriginales: number[],
    respuesta: number,
    posicionCorrecta: number
  ): number[] {
    const opcionesIncorrectas = opcionesOriginales.filter(
      (opcion) => opcion !== respuesta
    );

    const opcionesFinales = [...opcionesIncorrectas];

    opcionesFinales.splice(posicionCorrecta, 0, respuesta);

    return opcionesFinales.slice(0, 4);
  }
}