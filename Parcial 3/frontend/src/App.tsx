import { useEffect, useRef, useState } from "react";
import "./App.css";

import { QuizGame } from "./core/QuizGame";
import type { GameSnapshot } from "./core/QuizGame";
import type { NivelJuego } from "./models/Question";
import type { RankingItem } from "./models/Score";

import {
  guardarPuntaje,
  obtenerEjercicios,
  obtenerRanking
} from "./services/api";

type Vista = "repaso" | "quiz";
type PantallaJuego = "inicio" | "jugando" | "resultado";

const niveles: {
  value: NivelJuego;
  title: string;
  subtitle: string;
  icon: string;
}[] = [
  {
    value: "facil",
    title: "Nivel 1",
    subtitle: "Recordemos la resta",
    icon: "⭐"
  },
  {
    value: "medio",
    title: "Nivel 2",
    subtitle: "Restas prestando",
    icon: "🧠"
  },
  {
    value: "dificil",
    title: "Nivel 3",
    subtitle: "Restas de tres cifras",
    icon: "🚀"
  },
  {
    value: "cinta",
    title: "Nivel 4",
    subtitle: "Gráfica de cinta",
    icon: "📏"
  }
];

function App() {
  const gameRef = useRef<QuizGame | null>(null);

  const [vista, setVista] = useState<Vista>("repaso");
  const [pantalla, setPantalla] = useState<PantallaJuego>("inicio");

  const [nombre, setNombre] = useState("");
  const [nivel, setNivel] = useState<NivelJuego>("facil");

  const [snapshot, setSnapshot] = useState<GameSnapshot | null>(null);
  const [ranking, setRanking] = useState<RankingItem[]>([]);

  const [mensaje, setMensaje] = useState("");
  const [tiempo, setTiempo] = useState(0);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarRanking();
  }, []);

  useEffect(() => {
    let intervalo: number | undefined;

    if (vista === "quiz" && pantalla === "jugando") {
      intervalo = window.setInterval(() => {
        if (gameRef.current) {
          setTiempo(gameRef.current.getElapsedSeconds());
        }
      }, 1000);
    }

    return () => {
      if (intervalo) {
        clearInterval(intervalo);
      }
    };
  }, [vista, pantalla]);

  async function cargarRanking() {
    try {
      const data = await obtenerRanking();
      setRanking(data);
    } catch {
      setRanking([]);
    }
  }

  function irAlQuiz() {
    setVista("quiz");
  }

  function irAlRepaso() {
    setVista("repaso");
  }

  async function iniciarJuego() {
    if (nombre.trim().length < 2) {
      setMensaje("Escribe tu nombre para iniciar el quiz.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const ejercicios = await obtenerEjercicios(nivel, 5);

      gameRef.current = new QuizGame(ejercicios);

      setSnapshot(gameRef.current.getSnapshot());
      setTiempo(0);
      setPantalla("jugando");
    } catch {
      setMensaje("No se pudieron cargar las preguntas. Revisa que el backend esté activo.");
    } finally {
      setCargando(false);
    }
  }

  async function responder(opcion: number) {
    if (!gameRef.current) {
      return;
    }

    const fueCorrecta = gameRef.current.answerQuestion(opcion);

    if (fueCorrecta) {
      setMensaje("¡Correcto! Ganaste 100 puntos.");
    } else {
      setMensaje("Casi. Sigue intentando, también estás aprendiendo.");
    }

    const nuevoSnapshot = gameRef.current.getSnapshot();
    setSnapshot(nuevoSnapshot);

if (gameRef.current.isFinished()) {
  const resultado = gameRef.current.getFinalResult(nombre.trim(), nivel);

  try {
    await guardarPuntaje(resultado);
    await cargarRanking();
  } catch {
    setMensaje("Terminaste el nivel, pero no se pudo guardar el puntaje.");
  }

  setTiempo(resultado.tiempo_segundos);
  setPantalla("resultado");
}
  }

function volverAlInicioQuiz() {
  gameRef.current = null;
  setSnapshot(null);
  setMensaje("");
  setTiempo(0);
  setPantalla("inicio");
  setVista("quiz");
}

async function reiniciarNivelActual() {
  try {
    setCargando(true);
    setMensaje("");

    const ejercicios = await obtenerEjercicios(nivel, 5);

    gameRef.current = new QuizGame(ejercicios);

    setSnapshot(gameRef.current.getSnapshot());
    setTiempo(0);
    setPantalla("jugando");
  } catch {
    setMensaje("No se pudo reiniciar el nivel. Revisa que el backend esté activo.");
  } finally {
    setCargando(false);
  }
}

function volverAlMenuDelQuiz() {
  gameRef.current = null;
  setSnapshot(null);
  setMensaje("");
  setTiempo(0);
  setPantalla("inicio");
  setVista("quiz");
}

  const preguntaActual = snapshot?.preguntaActual;

  return (
    <main className="app">
<Navbar
  vista={vista}
  quizActivo={vista === "quiz" && pantalla === "jugando"}
  onGoRepaso={irAlRepaso}
  onGoQuiz={irAlQuiz}
/>

      {vista === "repaso" && (
        <LandingPage onStartQuiz={irAlQuiz} />
      )}

      {vista === "quiz" && (
        <>
          <section className="hero">
            <div>
              <p className="badge">Quiz de restas</p>
              <h1>Dominando la resta</h1>
              <p className="hero-text">
                Responde preguntas de resta, elige una de las 4 opciones y acumula puntos.
                El tiempo se contará durante todo el nivel.
              </p>
            </div>

            <div className="hero-card">
              <span>Puntos</span>
              <strong>{snapshot?.puntos ?? 0}</strong>
              <small>Tiempo: {tiempo}s</small>
            </div>
          </section>

          {pantalla === "inicio" && (
            <section className="layout">
              <article className="panel principal">
                <h2>Comienza tu partida</h2>
                <p>
                  Escribe tu nombre, selecciona un nivel y responde 5 preguntas.
                  Tómate tu tiempo y piensa antes de elegir.
                </p>

                <label>Nombre del jugador</label>
                <input
                  type="text"
                  placeholder="Ejemplo: David"
                  value={nombre}
                  onChange={(event) => setNombre(event.target.value)}
                />

                <label>Nivel</label>

                <div className="levels">
                  {niveles.map((item) => (
                    <button
                      key={item.value}
                      className={nivel === item.value ? "level active" : "level"}
                      onClick={() => setNivel(item.value)}
                    >
                      <span className="level-icon">{item.icon}</span>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </button>
                  ))}
                </div>

                <button
                  className="btn-primary"
                  onClick={iniciarJuego}
                  disabled={cargando}
                >
                  {cargando ? "Cargando preguntas..." : "Iniciar juego"}
                </button>

                {mensaje && <p className="message">{mensaje}</p>}
              </article>

              <Ranking ranking={ranking} />
            </section>
          )}

          {pantalla === "jugando" && preguntaActual && snapshot && (
            <section className="quiz-screen">
<div className="quiz-header">
  <div>
    <p className="badge">
      Pregunta {snapshot.indiceActual + 1} de {snapshot.totalPreguntas}
    </p>

    <h2>{preguntaActual.pregunta}</h2>

    <div className="quiz-actions">
      <button
        className="btn-secondary"
        onClick={reiniciarNivelActual}
        disabled={cargando}
      >
        Reiniciar nivel
      </button>

      <button
        className="btn-secondary ghost"
        onClick={volverAlMenuDelQuiz}
      >
        Volver al menú
      </button>
    </div>
  </div>

  <div className="timer-box">
    <span>Tiempo</span>
    <strong>{tiempo}s</strong>
  </div>
</div>

              <div className="answers-grid">
                {preguntaActual.opciones.map((opcion, index) => (
                  <button
                    key={`${opcion}-${index}`}
                    className={`answer answer-${index + 1}`}
                    onClick={() => responder(opcion)}
                  >
                    {opcion}
                  </button>
                ))}
              </div>

              {mensaje && <p className="message center">{mensaje}</p>}

              <div className="stats">
                <span>Puntos: {snapshot.puntos}</span>
                <span>Aciertos: {snapshot.aciertos}</span>
                <span>Errores: {snapshot.errores}</span>
              </div>
            </section>
          )}

          {pantalla === "resultado" && snapshot && (
            <section className="layout">
              <article className="panel resultado">
                <p className="badge">Resultado final</p>
                <h2>¡Nivel completado!</h2>
          
                <div className="score-card">
                  <span>Tu puntuación</span>
          
                  <strong className="score-number">
                    {snapshot.aciertos}/{snapshot.totalPreguntas}
                  </strong>
          
                  <StarRating
                    aciertos={snapshot.aciertos}
                    total={snapshot.totalPreguntas}
                  />
                </div>
          
                <div className="result-grid">
                  <div>
                    <span>Puntos</span>
                    <strong>{snapshot.puntos}</strong>
                  </div>
          
                  <div>
                    <span>Tiempo</span>
                    <strong>{tiempo}s</strong>
                  </div>
          
                  <div>
                    <span>Aciertos</span>
                    <strong>{snapshot.aciertos}</strong>
                  </div>
          
                  <div>
                    <span>Errores</span>
                    <strong>{snapshot.errores}</strong>
                  </div>
                </div>
          
                <button className="btn-primary" onClick={volverAlInicioQuiz}>
                  Volver al inicio del quiz
                </button>
              </article>
          
              <Ranking ranking={ranking} />
            </section>
          )}
        </>
      )}
    </main>
  );
}

interface NavbarProps {
  vista: Vista;
  onGoRepaso: () => void;
  onGoQuiz: () => void;
}

interface NavbarProps {
  vista: Vista;
  quizActivo: boolean;
  onGoRepaso: () => void;
  onGoQuiz: () => void;
}

function Navbar({ vista, quizActivo, onGoRepaso, onGoQuiz }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="brand-icon">−</div>

        <div>
          <strong>Dominando la resta</strong>
          <span>Números y formas</span>
        </div>
      </div>

      {vista === "repaso" && (
        <button className="nav-button" onClick={onGoQuiz}>
          Ir al quiz
        </button>
      )}

      {vista === "quiz" && !quizActivo && (
        <button className="nav-button" onClick={onGoRepaso}>
          Ver repaso
        </button>
      )}

      {vista === "quiz" && quizActivo && (
        <button className="nav-button disabled" disabled>
          Quiz activo
        </button>
      )}
    </nav>
  );
}

interface LandingPageProps {
  onStartQuiz: () => void;
}

function LandingPage({ onStartQuiz }: LandingPageProps) {
  return (
    <>
      <section className="landing-hero">
        <div className="landing-copy">
          <p className="badge">Antes de jugar</p>

          <h1>Repasemos la resta</h1>

          <p className="hero-text">
            Mira estos recordatorios rápidos. Son cortos, fáciles y te ayudarán
            a responder mejor el quiz.
          </p>

          <button className="btn-primary landing-button" onClick={onStartQuiz}>
            Estoy listo para jugar
          </button>
        </div>

        <div className="mascot-card">
          <div className="mascot-face">😊</div>
          <strong>Piensa, resta y gana puntos</strong>
          <span>No hay prisa. El tiempo cuenta, pero puedes pensar con calma.</span>
        </div>
      </section>

      <section className="learn-grid">
        <article className="learn-card big-card">
          <div className="card-number">1</div>
          <h2>¿Qué es restar?</h2>
          <p>
            Restar es quitar, separar o encontrar cuánto falta.
          </p>

          <div className="visual-operation">
            <span>12</span>
            <b>−</b>
            <span>5</span>
            <b>=</b>
            <span className="gold-number">7</span>
          </div>

          <p className="mini-text">
            Tenía 12 estrellas, quité 5 y quedaron 7.
          </p>
        </article>

        <article className="learn-card">
          <div className="card-number">2</div>
          <h2>Resta sin prestar</h2>

          <div className="vertical-operation">
            <span>56</span>
            <span>−24</span>
            <hr />
            <strong>32</strong>
          </div>

          <p>
            Si el número de arriba alcanza, restamos normal.
          </p>
        </article>

        <article className="learn-card">
          <div className="card-number">3</div>
          <h2>Resta prestando</h2>

          <div className="vertical-operation">
            <span>42</span>
            <span>−15</span>
            <hr />
            <strong>27</strong>
          </div>

          <p>
            Si las unidades no alcanzan, pedimos prestada una decena.
          </p>
        </article>

        <article className="learn-card">
          <div className="card-number">4</div>
          <h2>Tres cifras</h2>

          <div className="place-grid">
            <span>C</span>
            <span>D</span>
            <span>U</span>
            <strong>3</strong>
            <strong>5</strong>
            <strong>6</strong>
          </div>

          <p>
            Revisamos centenas, decenas y unidades.
          </p>
        </article>

        <article className="learn-card big-card">
          <div className="card-number">5</div>
          <h2>Gráfica de cinta</h2>

          <div className="tape-model">
            <div className="tape-total">Total: 80</div>

            <div className="tape-parts">
              <span>35</span>
              <span>?</span>
            </div>
          </div>

          <div className="visual-operation small-operation">
            <span>80</span>
            <b>−</b>
            <span>35</span>
            <b>=</b>
            <span className="gold-number">45</span>
          </div>

          <p className="mini-text">
            Si conozco el total y una parte, resto para encontrar la parte que falta.
          </p>
        </article>

<article className="learn-card tips-card">
  <div className="card-number">✓</div>

  <h2>Antes de responder</h2>

  <div className="tip-steps">
    <div className="tip-step">
      <span>1</span>
      <p>Lee la pregunta con calma.</p>
    </div>

    <div className="tip-step">
      <span>2</span>
      <p>Busca si dice quitar, regalar, prestar o faltar.</p>
    </div>

    <div className="tip-step">
      <span>3</span>
      <p>Mira las 4 opciones antes de elegir.</p>
    </div>

    <div className="tip-step">
      <span>4</span>
      <p>Si una columna no alcanza, recuerda prestar.</p>
    </div>
  </div>

  <div className="tip-reminder">
    <strong>Truco rápido</strong>
    <p>
      Si conoces el total y una parte, casi siempre debes restar para encontrar
      la parte que falta.
    </p>
  </div>
</article>
      </section>
    </>
  );
}

interface RankingProps {
  ranking: RankingItem[];
}

function Ranking({ ranking }: RankingProps) {
  return (
    <aside className="panel ranking">
      <h2>Ranking</h2>

      {ranking.length === 0 && (
        <p>Todavía no hay puntajes registrados.</p>
      )}

      <div className="ranking-list">
        {ranking.map((item, index) => (
          <div className="ranking-item" key={`${item.nombre}-${index}`}>
            <div className="ranking-position">{index + 1}</div>

            <div>
              <strong>{item.nombre}</strong>
              <span>{item.nivel} · {item.tiempo_segundos}s</span>
            </div>

            <b>{item.puntos}</b>
          </div>
        ))}
      </div>
    </aside>
  );
}

interface StarRatingProps {
  aciertos: number;
  total: number;
}

function StarRating({ aciertos, total }: StarRatingProps) {
  return (
    <div className="stars" aria-label={`Puntuación ${aciertos} de ${total}`}>
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={index < aciertos ? "star active" : "star"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default App;