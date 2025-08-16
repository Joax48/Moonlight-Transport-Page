import React from "react";
import { Link } from "react-router-dom";

import Header from "../../components/Header";

import img3 from "../../assets/mct/img3.jpg";
import ind from "../../assets/mct/ind.JPG";
import viz12 from "../../assets/vizcaya/viz12.jpg";

import '/src/styles/About.css';

export default function About() {
  return (
    <>
    <Header title="Acerca de Moonlight" />

      <section id="about-intro">
        <div className="box">
          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-bullseye"></i>
            </div>
            <div className="text">
              <h3>Misión</h3>
              <p>
                Ofrecer a nuestros clientes servicios de alta calidad en un entorno confiable y 
                seguro respaldado por nuestra experiencia y compromiso con la excelencia de forma 
                sostenible, generando asociaciones a largo plazo con nuestros clientes.
              </p>
            </div>
          </div>

          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-eye"></i>
            </div>
            <div className="text">
              <h3>Visión</h3>
              <p>
                Ser reconocido como una empresa líder en el mercado con una formación 
                profesional capaz de desarrollar innovación en busca de una mejora constante para
                servir mejor a nuestros clientes.
              </p>
            </div>
          </div>

          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-gem"></i>
            </div>
            <div className="text">
              <h3>Valores</h3>
              <p>
                Responsabilidad
                <br />
                Proactividad
                <br />
                Perseverancia
                <br />
                Aprendizaje
                <br />
                Seguridad
                <br />
                Respeto
                <br />
                Tolerancia
                <br />
                Solidaridad
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="intro-services">
        <div className="row">
          <div className="more-about">
            <h1>Historia de Moonlight</h1>
            <p>
              Moonlight se inicia en 1994, cuando José Rafael Garrón Velázquez y Juliette Madrigal 
              Monge compran su primer camión, donde el Sr. Garrón inicia trabajando como chofer 
              independiente en los primeros años en la Zona de Sixaola (Limón, Costa Rica).
            </p>
            <Link to="/blogs/historia">Leer más</Link>
            <br />
            <br />
          </div>

          <div className="more-about">
            <img src={img3} alt="Moonlight history" />
            <br />
            <br />
          </div>

          <br />
          <br />

          <div className="more-about1">
            <img src={ind} alt="Social responsibility" />
          </div>

          <div className="more-about1">
            <h1>Responsabilidad social</h1>
            <p>
              Moonlight aporta principalmente donaciones y colaboraciones de tipo 
              social en los pueblos indígenas de la zona de Limón, incluida la salud mental 
              y el bienestar de la sociedad.
            </p>
            <Link to="/blogs/responsabilidad-social">Leer más</Link>
            <br />
            <br />
          </div>

          <div className="more-about">
            <h1>Nuestro compromiso con el medio ambiente</h1>
            <p>
              Se cuenta con un contrato firmado en 2012 con FONAFIFO 
              (Fondo nacional de financiamiento forestal), fundamentado en la ley forestal N°7575, 
              en el cual se comprometen a prestar servicios ambientales para el desarrollo de 
              actividades de protección de bosque en las 142.6 hectáreas que comprende nuestra 
              finca Vizcaya, la cual se encuentra ubicada en Costa Rica, Limón.
            </p>
            <Link to="/blogs/medio-ambiente">Leer más</Link>
          </div>

          <div className="more-about">
            <img src={viz12} alt="Commitment to environment" />
          </div>
        </div>
      </section>
    </>
  );
}
