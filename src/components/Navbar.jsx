import { Link } from "react-router-dom";

function Navbar({ modoClaro, setModoClaro }) {
  return (
    <nav>
      <ul>
        <li>
          <a href="#sobre-mi">Sobre mí</a>
        </li>
        <li>
          <a href="#semanas">Semanas</a>
        </li>
        <li>
          <a href="#contacto">Contacto</a>
        </li>
        <li>
          <a
            href="https://jeffer0408.github.io/html5/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Maquetación
          </a>
        </li>
        <li>
          <Link to="/cv">CV</Link>
        </li>
        <li>
          <Link to="/repositorios">Repositorios</Link>
        </li>
      </ul>
      <button
        id="btn-modo"
        title="Cambiar modo"
        onClick={() => setModoClaro(!modoClaro)}
      >
        {modoClaro ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}

export default Navbar;
