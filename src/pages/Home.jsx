import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import silueta from "../assets/silueta.webp";
import FormularioContacto from "../components/FormularioContacto";

function Home() {
  const [modoClaro, setModoClaro] = useState(
    localStorage.getItem("modo") === "claro",
  );
  const [modalAbierto, setModalAbierto] = useState(true);

  useEffect(() => {
    if (modoClaro) {
      document.body.classList.add("claro");
    } else {
      document.body.classList.remove("claro");
    }
    localStorage.setItem("modo", modoClaro ? "claro" : "oscuro");
  }, [modoClaro]);

  return (
    <>
      {modalAbierto && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setModalAbierto(false)}
        >
          <div id="miModal" onClick={(e) => e.stopPropagation()}>
            <h2>BIENVENIDO!!!</h2>
            <p>Este es mi portafolio del curso de Programación.</p>
            <button onClick={() => setModalAbierto(false)}>Cerrar</button>
          </div>
        </div>
      )}

      <Navbar modoClaro={modoClaro} setModoClaro={setModoClaro} />

      <header>
        <div className="contenedor-header">
          <div className="texto-header">
            <h1 className="efecto-neon">Jefferson Alexander Ramos Alvarez</h1>
            <p>Y este es mi portafolio</p>
          </div>
          <img src={silueta} alt="Jefferson" className="imagen-circular" />
        </div>
      </header>

      <section id="sobre-mi">
        <h2>Sobre mí</h2>
        <div className="tarjeta">
          <p>
            Mi nombre es <strong>Jefferson Alexander Ramos Alvarez</strong>.
            Estoy cursando la <strong>carrera de Ingeniería de Sistemas</strong>{" "}
            y conforme avance en el curso de Taller de Programación, iré
            agregando más y más contenido a este portafolio.
          </p>
        </div>
      </section>

      <section id="contacto">
        <h2>Contacto</h2>

        <FormularioContacto />
      </section>

      <section id="semanas">
        <h2>Taller de Programación — Semanas</h2>
        <p className="subtitulo">
          Aquí quedará registrado todo los temas del curso en este ciclo. Haz
          clic en una semana para ver su contenido.
        </p>
        <div className="semanas-grid">
          <Link to="/semana/1" className="semana-tarjeta">
            <span className="semana-num">S1</span>
            <span className="semana-nombre">Semana 1</span>
            <span className="semana-tema">Programación Web</span>
            <span className="semana-flecha">→</span>
          </Link>
          <Link to="/semana/2" className="semana-tarjeta">
            <span className="semana-num">S2</span>
            <span className="semana-nombre">Semana 2</span>
            <span className="semana-tema">Estilos - CSS</span>
            <span className="semana-flecha">→</span>
          </Link>
          {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((n) => (
            <div key={n} className="semana-tarjeta proximamente">
              <span className="semana-num">S{n}</span>
              <span className="semana-nombre">Semana {n}</span>
              <span className="semana-tema">Próximamente</span>
              <span className="semana-flecha">🔒</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
