import React from "react";

import Header from "../../components/Header";

import '/src/styles/Contact.css';


export default function Contact() {
  return (
    <>
      <Header title="Contacto" />
      <section id="contact">

        <div className="getin">
          <h2>Contáctanos</h2>
          <p>Requieres asistencia? Llena el formulario y consulta acerca de cualquier duda.</p>

          <div className="gettin-details">
            <h3>Ubicado en</h3>
            <div>
              <i className="fa-solid fa-house get"></i>
              <p>Limón, Costa Rica</p>
            </div>

            <h3>Número  de teléfono</h3>
            <div>
              <i className="fa-solid fa-phone get"></i>
              <p>
                (+506) 6088 2669
                <br />
                (+506) 8923 6096
              </p>
            </div>

            <h3>Email</h3>
            <div>
              <i className="fa-regular fa-envelope get"></i>
              <p>info@mctcr.com</p>
            </div>

            <h3>Síguenos</h3>
            <div className="links">
              <a
                href="https://instagram.com/moonlight.caribbean?igshid=YmMyMTA2M2Y="
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a
                href="http://linkedin.com/company/mct-cr"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=50660882669"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="form">
          <h4>Escríbenos</h4>
          <p>Responderemos lo más pronto posible</p>
          <form action="https://formspree.io/f/xdoveawn" method="POST">
            <div className="form-row">
              <input type="text" name="Name" placeholder="Nombre" required />
              <input type="email" name="Email" placeholder="Email" required />
            </div>
            <div className="form-col">
              <input type="text" name="Subject" placeholder="Asunto" required />
            </div>

            <div className="form-col">
              <textarea
                cols="30"
                rows="8"
                name="Message"
                placeholder="¿Como te podemos ayudar?"
                required
              ></textarea>
            </div>

            <div className="form-col">
              <button type="submit">Enviar mensaje</button>
            </div>
          </form>
        </div>
      </section>

      <section id="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5201.732307622344!2d-83.17117202852074!3d9.995563686285625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa7197f0af83bd5%3A0xc1be7e06994485ce!2sMoon%20Light%20Caribean%20Transport!5e0!3m2!1ses!2scr!4v1675177571791!5m2!1ses!2scr"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Moon Light Caribean Transport Location"
        ></iframe>
      </section>
    </>
  );
}
