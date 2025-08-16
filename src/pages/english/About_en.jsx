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
    <Header title="About Moonlight" />

      <section id="about-intro">
        <div className="box">
          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-bullseye"></i>
            </div>
            <div className="text">
              <h3>Mission</h3>
              <p>
                To offer our clients high-quality services in a thrust worthy and
                safe environment backed up by our experience in a sustainable way,
                generating long-term bonds with our clients.
              </p>
            </div>
          </div>

          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-eye"></i>
            </div>
            <div className="text">
              <h3>Vision</h3>
              <p>
                To be recognized as a leading company with a professional
                formation capable of innovating our quality to serve our clients.
              </p>
            </div>
          </div>

          <div className="single-box">
            <div className="icon">
              <i className="fa-solid fa-gem"></i>
            </div>
            <div className="text">
              <h3>Values</h3>
              <p>
                Responsibility
                <br />
                Proactivity
                <br />
                Perseverance
                <br />
                Learning
                <br />
                Security
                <br />
                Respect
                <br />
                Tolerance
                <br />
                Solidarity
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="intro-services">
        <div className="row">
          <div className="more-about">
            <h1>Moonlight´s history</h1>
            <p>
              Moonlight began in 1994, when José Rafael Garrón Velázquez and Juliette
              Madrigal Monge bought their first truck, where Mr. Garrón began
              working as an independent driver in the early years in the Sixaola
              area (Limón, Costa Rica).
            </p>
            <Link to="/en/blogs/historia">Read more</Link>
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
            <h1>Social responsibility</h1>
            <p>
              Moonlight mainly contributes donations and social collaborations in
              the indigenous peoples of the Limón area, including mental health and
              the well-being of society.
            </p>
            <Link to="/en/blogs/responsabilidad-social">Read more</Link>
            <br />
            <br />
          </div>

          <div className="more-about">
            <h1>Our commitment to the environment</h1>
            <p>
              There is a contract signed in 2012 with FONAFIFO (National Forest
              Financing Fund), based on Forestry Law No. 7575, in which they commit
              to providing environmental services for the development of forest
              protection activities in the 142.6 hectares that includes our Vizcaya
              farm, which is located in Costa Rica, Limón.
            </p>
            <Link to="/en/blogs/medio-ambiente">Read more</Link>
          </div>

          <div className="more-about">
            <img src={viz12} alt="Commitment to environment" />
          </div>
        </div>
      </section>
    </>
  );
}
