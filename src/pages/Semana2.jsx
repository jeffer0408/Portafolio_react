import { Link } from "react-router-dom";
import "../styles/S2.css";

function Semana2() {
  return (
    <>
      <nav>
        <Link to="/" className="nav-volver">
          ← Volver al portafolio
        </Link>
        <span className="nav-titulo">Semana 2 — CSS</span>
      </nav>

      <header>
        <p className="semana-tag">Semana 2</p>
        <h1>CSS — Hojas de Estilo en Cascada</h1>
        <p className="header-sub">Taller de Programación · Jefferson Ramos</p>
      </header>

      <main>
        <section className="bloque-tema">
          <h2>¿Qué es CSS?</h2>
          <p>
            CSS significa <strong>Cascading Style Sheets</strong>, que en
            español se traduce como <strong>Hojas de Estilo en Cascada</strong>.
            Es el lenguaje que se usa para darle apariencia visual a una página
            web.
          </p>
          <p>
            Si HTML es el esqueleto de una página web, entonces CSS es la ropa y
            el maquillaje: define los colores, las fuentes, los tamaños, los
            espacios y las animaciones.
          </p>
        </section>

        <section className="bloque-tema">
          <h2>¿Cómo se escribe CSS?</h2>
          <p>
            CSS se escribe usando <strong>reglas</strong>. Cada regla tiene un{" "}
            <strong>selector</strong> y <strong>declaraciones</strong>:
          </p>
          <div className="codigo">
            <pre>{`selector {
    propiedad: valor;
    propiedad: valor;
}`}</pre>
          </div>
          <div className="codigo">
            <pre>{`h1 {
    color: purple;
    font-size: 32px;
}`}</pre>
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Formas de agregar CSS</h2>
          <h3>1. CSS en línea (inline)</h3>
          <div className="codigo">
            <pre>{`<p style="color: red;">Este texto es rojo</p>`}</pre>
          </div>
          <h3>2. CSS interno</h3>
          <div className="codigo">
            <pre>{`<head>
  <style>
    p { color: blue; }
  </style>
</head>`}</pre>
          </div>
          <h3>3. CSS externo (recomendado)</h3>
          <div className="codigo">
            <pre>{`<head>
  <link rel="stylesheet" href="estilos.css" />
</head>`}</pre>
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Selectores CSS</h2>
          <div className="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Ejemplo</th>
                  <th>¿A qué apunta?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Etiqueta</td>
                  <td>
                    <code>p {"{ }"}</code>
                  </td>
                  <td>Todos los párrafos</td>
                </tr>
                <tr>
                  <td>Clase</td>
                  <td>
                    <code>.boton {"{ }"}</code>
                  </td>
                  <td>Elementos con class="boton"</td>
                </tr>
                <tr>
                  <td>ID</td>
                  <td>
                    <code>#titulo {"{ }"}</code>
                  </td>
                  <td>El elemento con id="titulo"</td>
                </tr>
                <tr>
                  <td>Universal</td>
                  <td>
                    <code>* {"{ }"}</code>
                  </td>
                  <td>Todos los elementos</td>
                </tr>
                <tr>
                  <td>Hover</td>
                  <td>
                    <code>a:hover {"{ }"}</code>
                  </td>
                  <td>Enlace al pasar el mouse</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Colores en CSS</h2>
          <ul>
            <li>
              <strong>Por nombre:</strong> red, blue, purple
            </li>
            <li>
              <strong>Hexadecimal:</strong> #7c3aed
            </li>
            <li>
              <strong>RGB:</strong> rgb(124, 58, 237)
            </li>
            <li>
              <strong>RGBA:</strong> rgba(124, 58, 237, 0.5)
            </li>
          </ul>
          <div className="codigo">
            <pre>{`p {
    color: red;
    color: #7c3aed;
    color: rgb(124, 58, 237);
    background: rgba(0,0,0,0.5);
}`}</pre>
          </div>
        </section>

        <section className="bloque-tema">
          <h2>El modelo de caja (Box Model)</h2>
          <p>
            En CSS, <strong>cada elemento HTML es una caja</strong> con cuatro
            capas:
          </p>
          <ul>
            <li>
              <strong>Content:</strong> El contenido adentro.
            </li>
            <li>
              <strong>Padding:</strong> Espacio entre contenido y borde.
            </li>
            <li>
              <strong>Border:</strong> La línea que rodea al elemento.
            </li>
            <li>
              <strong>Margin:</strong> Espacio exterior entre elementos.
            </li>
          </ul>
          <div className="codigo">
            <pre>{`div {
    width: 200px;
    padding: 20px;
    border: 2px solid purple;
    margin: 30px;
}`}</pre>
          </div>
        </section>

        <section className="bloque-tema">
          <h2>Variables en CSS</h2>
          <div className="codigo">
            <pre>{`:root {
    --color-principal: #7c3aed;
    --color-fondo: #0d0d1a;
}

h1 {
    color: var(--color-principal);
}

body {
    background-color: var(--color-fondo);
}`}</pre>
          </div>
        </section>

        <section className="bloque-pdf">
          <h2>📄 Clase en PDF</h2>
          <a href="/Clases/CSS.pdf" target="_blank" className="boton-pdf">
            📂 Abrir clase — Semana 2
          </a>
        </section>
      </main>

      <footer>
        <p>
          Jefferson Alexander Ramos Alvarez · Semana 2 · Taller de Programación
        </p>
        <Link to="/">← Volver al portafolio</Link>
      </footer>
    </>
  );
}

export default Semana2;
