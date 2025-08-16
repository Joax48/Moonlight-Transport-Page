import React from "react";
import { Link } from "react-router-dom";
import mct15 from "../../assets/mct/mct15.jpg";
import gacon from "../../assets/trust/gacon.png";
import maersk from "../../assets/trust/maersk.png";
import sealand from "../../assets/trust/sealand.png";
import seatrade from "../../assets/trust/seatrade.png";
import pressex from "../../assets/trust/pressex.png";

import '/src/styles/Home.css';


function Features() {
  return (
    <section id="features">
      <h1>Porque trabajar con nosotros</h1>
      <div className="fea-base">
        <div className="fea-box">
          <i className="fa-solid fa-hourglass-end"></i>
          <h3>Experiencia</h3>
          <p>Nos respaldan más de 25 años en el area de transporte nos ha otorgado una gran 
            cantidad de experiencia.</p>
        </div>

        <div className="fea-box">
          <i className="fa-solid fa-location-pin-lock"></i>
          <h3>Seguridad</h3>
          <p>
            Toda nuestra flota cuenta con localizadores GPS para garantizar la seguridad 
            e integridad de su producto.
          </p>
        </div>

        <div className="fea-box">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          <h3>Calidad de servicio</h3>
          <p>
            Nos aseguramos que su carga llegue en el tiempo estipulado y de la manera correcta lo que
            brindará la respuesta que su negocio necesita.
          </p>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section id="intro">
      <div className="row">
        <h1 className="heading">Quienes somos</h1>
        <div className="more-about">
          <p>
            Moonlight Caribbean Transport, es una compañía familiar que se dedica al transporte 
            de productos perecederos, carga comercial y cargas de gran valor, con 25 años de 
            experiencia en el mercado. Contando con clientes de alto renombre en la región tales 
            como el Grupo Acón, Sealand, Maersk entre otros.
            <br />
            Contamos con equipos para el manejo de contenedores y rescates en carretera 24/7 para que 
            el servicio sea completo y los clientes reciban sus cargas de manera oportuna.
          </p>
          <Link to="/acerca">Leer más</Link>
        </div>

        <div className="more-about">
          <img
            src={mct15}
            alt="Fleet of trucks from Moonlight Caribbean Transport"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section id="trust" style={{ marginTop: "4rem" }}>
      <h1>Nuestros Clientes</h1>
      <div className="trust-img">
        <img src={gacon} alt="Grupo Acón logo" loading="lazy" />
        <img src={maersk} alt="Maersk logo" loading="lazy" />
        <img src={sealand}alt="Sealand logo" loading="lazy" />
        <img src={seatrade} alt="Seatrade logo" loading="lazy" />
        <img src={pressex} alt="Pressex logo" loading="lazy" />
      </div>
    </section>
  );
}

export default function Home_es() {
  return (
    <>
      <section id="home">
        <h2>Bienvenido a Moonlight Caribbean Transport S.A</h2>
        <p>Moving Forward!</p>
      </section>

      <Features />
      <Intro />
      <Trust />
    </>
  );
}
