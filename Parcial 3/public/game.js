let ejercicios = [];
let indice = 0;
let puntos = 0;
let aciertos = 0;
let errores = 0;
let tiempo = 0;
let intervalo = null;
let nivelActual = "facil";

const nombreInput = document.getElementById("nombre");
const nivelSelect = document.getElementById("nivel");
const btnIniciar = document.getElementById("btnIniciar");
const btnResponder = document.getElementById("btnResponder");
const pregunta = document.getElementById("pregunta");
const respuestaInput = document.getElementById("respuesta");
const mensaje = document.getElementById("mensaje");
const puntosSpan = document.getElementById("puntos");
const contadorSpan = document.getElementById("contador");
const tiempoSpan = document.getElementById("tiempo");
const rankingBody = document.getElementById("ranking");

btnIniciar.addEventListener("click", iniciarJuego);
btnResponder.addEventListener("click", responder);

async function iniciarJuego() {
  const nombre = nombreInput.value.trim();

  if (!nombre) {
    mensaje.textContent = "Escribe tu nombre para iniciar.";
    return;
  }

  nivelActual = nivelSelect.value;

  const response = await fetch(`/api/ejercicios?nivel=${nivelActual}&cantidad=5`);
  const data = await response.json();

  ejercicios = data.ejercicios;
  indice = 0;
  puntos = 0;
  aciertos = 0;
  errores = 0;
  tiempo = 0;

  puntosSpan.textContent = puntos;
  contadorSpan.textContent = "1";
  tiempoSpan.textContent = tiempo;
  mensaje.textContent = "";

  clearInterval(intervalo);

  intervalo = setInterval(() => {
    tiempo++;
    tiempoSpan.textContent = tiempo;
  }, 1000);

  mostrarEjercicio();
}

function mostrarEjercicio() {
  if (indice >= ejercicios.length) {
    finalizarJuego();
    return;
  }

  const ejercicio = ejercicios[indice];

  pregunta.textContent = ejercicio.pregunta;
  respuestaInput.value = "";
  contadorSpan.textContent = indice + 1;
}

function responder() {
  if (indice >= ejercicios.length) {
    return;
  }

  const ejercicio = ejercicios[indice];
  const respuestaUsuario = Number(respuestaInput.value);

  if (respuestaUsuario === ejercicio.respuesta) {
    puntos += 20;
    aciertos++;
    mensaje.textContent = "¡Correcto! Muy bien.";
  } else {
    errores++;
    mensaje.textContent = `Incorrecto. Pista: ${ejercicio.pista}`;
  }

  puntosSpan.textContent = puntos;
  indice++;

  setTimeout(() => {
    mostrarEjercicio();
  }, 1000);
}

async function finalizarJuego() {
  clearInterval(intervalo);

  pregunta.textContent = "Juego finalizado.";
  mensaje.textContent = `Obtuviste ${puntos} puntos en ${tiempo} segundos.`;

  await fetch("/api/puntajes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nombre: nombreInput.value.trim(),
      puntos,
      tiempo_segundos: tiempo,
      nivel: nivelActual,
      aciertos,
      errores
    })
  });

  cargarRanking();
}

async function cargarRanking() {
  const response = await fetch("/api/puntajes/ranking");
  const data = await response.json();

  rankingBody.innerHTML = "";

  data.ranking.forEach((item) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${item.nombre}</td>
      <td>${item.puntos}</td>
      <td>${item.tiempo_segundos}s</td>
      <td>${item.nivel}</td>
    `;

    rankingBody.appendChild(fila);
  });
}

cargarRanking();