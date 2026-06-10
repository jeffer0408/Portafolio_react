import { Link } from "react-router-dom";
import "../styles/CV.css";
import perfil from "../assets/perfil.jpeg";

function CV() {
  return (
    <>
      <div className="scan-line"></div>
      <div className="cv-wrapper">
        <aside className="sidebar">
          <div className="sidebar-glow"></div>

          <div className="photo-ring">
            <div className="ring-outer"></div>
            <div className="ring-inner"></div>
            <div className="photo-container">
              <img
                src={perfil}
                alt="Foto de perfil"
                className="profile-photo"
              />
            </div>
          </div>

          <div className="name-block">
            <h1 className="name">Jefferson Ramos</h1>
            <p className="profession">Estudiante</p>
            <div className="divider-neon"></div>
          </div>

          <div className="contact-block">
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>jeffersonra040805@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <span>+51 902 820 772</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-globe"></i>
              <span>www.webpersonal.com</span>
            </div>
          </div>

          <div className="social-block">
            <a href="#" className="social-icon">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="social-icon">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="social-icon">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>

          <div className="divider-neon thin"></div>

          <div className="skills-section">
            <h3 className="sidebar-title">
              <span className="title-bracket">[</span> Idiomas
              <span className="title-bracket">]</span>
            </h3>
            <div className="skills-grid">
              <div className="skill-item">
                <span className="skill-name">Idioma</span>
                <span className="skill-level neon-text">Nativo</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Idioma</span>
                <span className="skill-level neon-text">Nativo</span>
              </div>
            </div>
          </div>

          <div className="divider-neon thin"></div>

          <div className="skills-section">
            <h3 className="sidebar-title">
              <span className="title-bracket">[</span> Software
              <span className="title-bracket">]</span>
            </h3>
            <div className="skills-grid">
              <div className="skill-item">
                <span className="skill-name">Software</span>
                <span className="skill-level expert">Experto</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Software</span>
                <span className="skill-level expert">Experto</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Software</span>
                <span className="skill-level basic">Básico</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Software</span>
                <span className="skill-level basic">Básico</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="main-content">
          <section className="section">
            <h2 className="section-title">
              <span className="section-icon">◈</span>
              Experiencia
              <span className="title-line"></span>
            </h2>
            {[
              { empresa: "Nombre de la empresa", fecha: "2018 – 2022" },
              { empresa: "Nombre de la empresa", fecha: "2016 – 2018" },
              { empresa: "Nombre de la empresa", fecha: "2014 – 2016" },
              { empresa: "Nombre de la empresa", fecha: "2012 – 2014" },
            ].map((item, i) => (
              <div className="entry" key={i}>
                <div className="entry-header">
                  <span className="entry-company">{item.empresa}</span>
                  <span className="entry-date">{item.fecha}</span>
                </div>
                <p className="entry-role">Título del puesto</p>
                <p className="entry-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            ))}
          </section>

          <section className="section">
            <h2 className="section-title">
              <span className="section-icon">◈</span>
              Formación
              <span className="title-line"></span>
            </h2>
            {[
              { nombre: "Formación 1", fecha: "2018 – 2020" },
              { nombre: "Formación 2", fecha: "2016 – 2018" },
              { nombre: "Formación 3", fecha: "2014 – 2016" },
            ].map((item, i) => (
              <div className="entry" key={i}>
                <div className="entry-header">
                  <span className="entry-company">{item.nombre}</span>
                  <span className="entry-date">{item.fecha}</span>
                </div>
                <p className="entry-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            ))}
          </section>
        </main>
      </div>

      <div style={{ textAlign: "center", padding: "20px" }}>
        <Link to="/" style={{ color: "#a78bfa" }}>
          ← Volver al portafolio
        </Link>
      </div>
    </>
  );
}

export default CV;
