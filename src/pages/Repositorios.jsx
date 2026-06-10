import { Link } from "react-router-dom";
import "../styles/repositorios.css";
import github from "../assets/GitHub.png";
import vercel from "../assets/vercel.png";
import netlify from "../assets/netlify.png";
import infinityfree from "../assets/infinityfree.png";
import byet from "../assets/byet.png";

function Repositorios() {
  const repos = [
    {
      nombre: "GitHub",
      img: github,
      url: "https://github.com/jeffer0408/PORTAFOLIO",
    },
    {
      nombre: "Vercel",
      img: vercel,
      url: "https://vercel.com/jeffer-s-projects/portafolio",
    },
    {
      nombre: "Netlify",
      img: netlify,
      url: "https://app.netlify.com/projects/vermillion-alpaca-636b69/deploys/6a17121603610748cc5f400d",
    },
    {
      nombre: "InfinityFree",
      img: infinityfree,
      url: "https://dash.infinityfree.com/accounts",
    },
    {
      nombre: "ByetHost",
      img: byet,
      url: "https://cpanel.byethost.com/panel/index.php",
    },
  ];

  return (
    <>
      <nav>
        <Link to="/" className="nav-volver">
          ← Volver al portafolio
        </Link>
      </nav>

      <header>
        <h1>Repositorios</h1>
        <p>Plataformas donde subo y despliego mis proyectos</p>
      </header>

      <main>
        <div className="repos-grid">
          {repos.map((repo) => (
            <a
              key={repo.nombre}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-card"
            >
              <div className="repo-img-contenedor">
                <img src={repo.img} alt={repo.nombre} />
              </div>
              <p className="repo-nombre">{repo.nombre}</p>
            </a>
          ))}
        </div>
      </main>

      <footer>
        <p>Jefferson Alexander Ramos Alvarez · Taller de Programación</p>
      </footer>
    </>
  );
}

export default Repositorios;
