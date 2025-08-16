import React from "react";
import Header from "../../components/Header";

import transport from "../../assets/mct/mct7.jpg";
import equipment from "../../assets/mct/cot4.jpg";
import parking from "../../assets/mct/predio.JPG";


import '/src/styles/About.css';

export default function Services() {
  return (
    <>
    <Header title="Servicios" />

      <section id="intro-services">
        <div className="row">
          <div className="more-about">
            <h1>Transporte</h1>
            <p>
              Especializados en transporte, que cuenta con equipos completos (gen set, semi remolques) propios y subcontratados, para el transporte de los siguientes:
              <br />• Carga comercial.
              <br />• Carga de productos perecederos.
              <br />• Carga de gran valor.
              <br />
            </p>
          </div>

          <div className="more-about">
            <img src={transport} alt="Transport equipment" />
          </div>

          <div className="more-about1">
            <img src={equipment} alt="Container Handling Equipment" />
          </div>

          <div className="more-about1">
            <h1>Equipo para manejo de contenedores</h1>
            <p>
              Nuestra empresa hermana Cotrosa cuenta con 5 grúas portacontenedores 2 para vacíos y 3 para cargados, opera en Limón y Caldera.
              <br />
              Las grúas tienen una capacidad máxima de levantamiento de 45 toneladas en el caso de los contenedores cargados.
              <br />
              Contando con clientes de alto renombre en el país como Sociedad Portuaria de Caldera y RADA Caldera.
            </p>
          </div>

          <div className="more-about">
            <h1>Alquiler de estacionamientos transitorios</h1>
            <p>
              Contamos con un área habilitada para el almacenaje de vehículos, maquinaria de todo tipo, chasis y contenedores. Cuentan con oficiales y cámaras de seguridad, tiene fácil acceso a carretera principal, cercana a los puertos principales del país.
            </p>
          </div>

          <div className="more-about">
            <img src={parking} alt="Temporary parking rental area" />
          </div>
          <br />
          <br />
          <br />
        </div>
      </section>
    </>
  );
}
