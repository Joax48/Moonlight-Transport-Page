import React from "react";
import Header from "../../components/Header";

import transport from "../../assets/mct/mct7.jpg";
import equipment from "../../assets/mct/cot4.jpg";
import parking from "../../assets/mct/predio.JPG";


import '/src/styles/About.css';

export default function Services() {
  return (
    <>
    <Header title="Services" />

      <section id="intro-services">
        <div className="row">
          <div className="more-about">
            <h1>Transport</h1>
            <p>
              Specialized in transport, which has complete equipment (gen set, semi-trailers) of its own and subcontracted, for the transport of the following:
              <br />• Commercial cargo.
              <br />• Cargo of perishable products.
              <br />• High value cargo.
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
            <h1>Container Handling Equipment</h1>
            <p>
              Our sister company Cotrosa has 5 container cranes, 2 for empty ones and 3 for loaded ones, it operates in Limón and Caldera.
              <br />
              The cranes have a maximum lifting capacity of 45 tons in the case of loaded containers.
              <br />
              Counting on highly renowned clients in the country such as Sociedad Portuaria de Caldera and RADA Caldera.
            </p>
          </div>

          <div className="more-about">
            <h1>Temporary parking rental</h1>
            <p>
              We have an area set up for the storage of vehicles, machinery of all kinds, chassis and containers. They have officers and security cameras, it has easy access to the main road, close to the main ports of the country.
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
