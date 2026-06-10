import { Link } from "react-router-dom";
import "../styles/S1.css";
import programacion1 from "../assets/programacion1.jpg";
import usosProgramacion from "../assets/usos-programacion.jpeg";
import binario from "../assets/binario.jpg";
import lenguajes from "../assets/lenguajes.jpg";
import algoritmos from "../assets/algoritmos.jpg";
import enPrSa from "../assets/EnPrSa.jpg";
import editoresCodigo from "../assets/editoresCodigo.jpg";

function Semana1() {
  return (
    <>
      <nav>
        <Link to="/" className="nav-volver">
          ← Volver al portafolio
        </Link>
        <span className="nav-titulo">Semana 1 — Programación</span>
      </nav>

      <header>
        <p className="semana-tag">Semana 1</p>
        <h1>PROGRAMACION WEB</h1>
        <p className="header-sub">Taller de Programación · Jefferson Ramos</p>
      </header>

      <main>
        <section className="bloque-tema">
          <h2>¿Qué es programar?</h2>
          <p>
            Programar es el proceso de escribir instrucciones que una
            computadora puede entender y ejecutar. Estas instrucciones se llaman{" "}
            <strong>código</strong>, y se escriben usando un lenguaje de
            programación.
          </p>
          <p>
            Así como para hablar con una persona usamos el español o el inglés,
            para hablar con una computadora usamos lenguajes como Python, Java,
            C++, o JavaScript.
          </p>
          <div className="imagen-contenedor">
            <img src={programacion1} alt="¿Qué es programar?" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>¿Para qué sirve la programación?</h2>
          <p>
            La programación está en casi todo lo que usamos en el día a día.
          </p>
          <ul>
            <li>Crear aplicaciones móviles y sitios web.</li>
            <li>Automatizar tareas repetitivas.</li>
            <li>Analizar grandes cantidades de datos.</li>
            <li>Desarrollar videojuegos.</li>
            <li>Controlar robots y sistemas inteligentes.</li>
            <li>Resolver problemas matemáticos o científicos.</li>
          </ul>
          <div className="imagen-contenedor">
            <img src={usosProgramacion} alt="Usos de la programación" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>¿Cómo piensa una computadora?</h2>
          <p>
            Una computadora no piensa como un humano. Sigue instrucciones de
            manera exacta, una por una. La computadora trabaja con{" "}
            <strong>0</strong> y <strong>1</strong> (código binario).
          </p>
          <div className="imagen-contenedor">
            <img src={binario} alt="Código binario" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Tipos de lenguajes de programación</h2>
          <div className="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Lenguaje</th>
                  <th>¿Para qué se usa?</th>
                  <th>Dificultad</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Python</td>
                  <td>Inteligencia artificial, análisis de datos</td>
                  <td>Fácil</td>
                </tr>
                <tr>
                  <td>JavaScript</td>
                  <td>Páginas web interactivas</td>
                  <td>Media</td>
                </tr>
                <tr>
                  <td>Java</td>
                  <td>Aplicaciones de escritorio, Android</td>
                  <td>Media</td>
                </tr>
                <tr>
                  <td>C++</td>
                  <td>Videojuegos, sistemas operativos</td>
                  <td>Difícil</td>
                </tr>
                <tr>
                  <td>HTML/CSS</td>
                  <td>Estructura y estilo de páginas web</td>
                  <td>Fácil</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="imagen-contenedor">
            <img src={lenguajes} alt="Lenguajes de programación" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>¿Qué es un algoritmo?</h2>
          <p>
            Un <strong>algoritmo</strong> es una serie de pasos ordenados para
            resolver un problema.
          </p>
          <ol>
            <li>Tomar dos rebanadas de pan.</li>
            <li>Untar mantequilla en una rebanada.</li>
            <li>Colocar el relleno encima.</li>
            <li>Poner la otra rebanada encima.</li>
            <li>Listo, el sándwich está hecho.</li>
          </ol>
          <div className="imagen-contenedor">
            <img src={algoritmos} alt="Algoritmo" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Partes básicas de un programa</h2>
          <ul>
            <li>
              <strong>Entrada:</strong> Los datos que el programa recibe.
            </li>
            <li>
              <strong>Proceso:</strong> Lo que el programa hace con esos datos.
            </li>
            <li>
              <strong>Salida:</strong> El resultado que el programa muestra.
            </li>
          </ul>
          <div className="imagen-contenedor">
            <img src={enPrSa} alt="Entrada proceso salida" />
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Herramientas del programador</h2>
          <ul>
            <li>
              <strong>Editor de código:</strong> Visual Studio Code.
            </li>
            <li>
              <strong>Compilador / Intérprete:</strong> Traduce el código al
              lenguaje máquina.
            </li>
            <li>
              <strong>Terminal o consola:</strong> Ejecuta programas.
            </li>
            <li>
              <strong>Navegador web:</strong> Para probar páginas web.
            </li>
          </ul>
          <div className="imagen-contenedor">
            <img src={editoresCodigo} alt="Visual Studio Code" />
          </div>
        </section>

        <section className="bloque-pdf">
          <h2>📄 Clase en PDF</h2>
          <a
            href="/Clases/ProgramacionWeb.pdf"
            target="_blank"
            className="boton-pdf"
          >
            📂 Abrir clase — Semana 1
          </a>
        </section>
      </main>

      <footer>
        <p>
          Jefferson Alexander Ramos Alvarez · Semana 1 · Taller de Programación
        </p>
        <Link to="/">← Volver al portafolio</Link>
      </footer>
    </>
  );
}

export default Semana1;
