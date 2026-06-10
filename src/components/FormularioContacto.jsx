import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "../styles/FormularioContacto.css";

function FormularioContacto() {
  const [tipo, setTipo] = useState("gmail");

  const [correo, setCorreo] = useState("");
  const [mensajeCorreo, setMensajeCorreo] = useState("");
  const [enviando, setEnviando] = useState(false);

  const [numero, setNumero] = useState("");
  const [mensajeWhatsapp, setMensajeWhatsapp] = useState("");

  const enviarCorreo = async (e) => {
    e.preventDefault();

    if (!correo.trim() || !mensajeCorreo.trim()) {
      alert("Completa todos los campos.");
      return;
    }

    setEnviando(true);

    try {
      await emailjs.send(
        "service_an5kvc2",
        "template_w0d9vwk",
        {
          email: correo,
          name: correo,
          message: mensajeCorreo,
        },
        "xps6FEWf44NGLB4x1",
      );

      alert("Mensaje enviado correctamente.");

      setCorreo("");
      setMensajeCorreo("");
    } catch (error) {
      console.error("Error EmailJS:", error);
      alert("Ocurrió un error al enviar el mensaje.");
    }

    setEnviando(false);
  };

  const enviarWhatsApp = (e) => {
    e.preventDefault();

    if (!numero.trim() || !mensajeWhatsapp.trim()) {
      alert("Completa todos los campos.");
      return;
    }

    const texto = `Hola Jefferson.

Mi número es: ${numero}

Mensaje:
${mensajeWhatsapp}`;

    const url = `https://wa.me/51902820772?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");

    setNumero("");
    setMensajeWhatsapp("");
  };

  return (
    <div className="formulario-contacto">
      <div className="selector-contacto">
        <button
          type="button"
          className={tipo === "gmail" ? "activo" : ""}
          onClick={() => setTipo("gmail")}
        >
          <FaEnvelope />
        </button>

        <button
          type="button"
          className={tipo === "whatsapp" ? "activo" : ""}
          onClick={() => setTipo("whatsapp")}
        >
          <FaWhatsapp />
        </button>
      </div>

      {tipo === "gmail" ? (
        <form className="contact-form" onSubmit={enviarCorreo}>
          <div className="campo">
            <label>Correo:</label>
            <input
              type="email"
              placeholder="Ingresa tu correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div className="campo">
            <label>Mensaje:</label>
            <textarea
              rows="5"
              placeholder="Escribe tu mensaje"
              value={mensajeCorreo}
              onChange={(e) => setMensajeCorreo(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-enviar" disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar"}
          </button>
        </form>
      ) : (
        <form className="contact-form" onSubmit={enviarWhatsApp}>
          <div className="campo">
            <label>Número de WhatsApp:</label>
            <input
              type="tel"
              placeholder="Ej: 987654321"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
            />
          </div>

          <div className="campo">
            <label>Mensaje:</label>
            <textarea
              rows="5"
              placeholder="Escribe tu mensaje"
              value={mensajeWhatsapp}
              onChange={(e) => setMensajeWhatsapp(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-enviar">
            Enviar
          </button>
        </form>
      )}
    </div>
  );
}

export default FormularioContacto;
