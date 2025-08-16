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
      <h1>Why you should work with us</h1>
      <div className="fea-base">
        <div className="fea-box">
          <i className="fa-solid fa-hourglass-end"></i>
          <h3>Experience</h3>
          <p>We are backed by 25 years in the transportation market.</p>
        </div>

        <div className="fea-box">
          <i className="fa-solid fa-location-pin-lock"></i>
          <h3>Security</h3>
          <p>
            It offers the possibility of monitoring through the GPS service; which
            guarantees your load.
          </p>
        </div>

        <div className="fea-box">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          <h3>Quality of service</h3>
          <p>
            We make sure that your cargo arrives at the stipulated time and in the
            correct way, which will provide the response that your business needs.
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
        <h1 className="heading">Who are we</h1>
        <div className="more-about">
          <p>
            Moonlight Caribbean Transport, is a family company that is dedicated to
            the transport of perishable products, commercial cargo and high value
            cargo, with 25 years of experience in the market. Counting on
            high-renown clients in the region such as Grupo Acón, Sealand, Maersk
            among others.
            <br />
            We have teams for container handling and road rescues 24/7 so that the
            service is complete, timely and customers receive their loads in a
            timely manner.
          </p>
          <Link to="/en/acerca">Read more</Link>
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
      <h1>Trusted by</h1>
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
        <h2>Welcome to Moonlight Caribbean Transport S.A</h2>
        <p>Moving Forward!</p>
      </section>

      <Features />
      <Intro />
      <Trust />
    </>
  );
}
