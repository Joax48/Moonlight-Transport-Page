import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logomct.png";
import menuIcon from "../assets/menuicon.png";
import engFlag from "../assets/engflag.png";
import spFlag from "../assets/spain.png";

import '/src/styles/Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isEnglish = location.pathname.startsWith("/en");

  const menuItems = isEnglish
    ? [
        { to: "/en/home", label: "Home" },
        { to: "/en/acerca", label: "About" },
        { to: "/en/servicios", label: "Services" },
        { to: "/en/galeria", label: "Gallery" },
        { to: "/en/contacto", label: "Contact" },
      ]
    : [
        { to: "/", label: "Inicio" },
        { to: "/acerca", label: "Acerca" },
        { to: "/servicios", label: "Servicios" },
        { to: "/galeria", label: "Galería" },
        { to: "/contacto", label: "Contacto" },
      ];

  const toggleLanguage = () => {
    if (isEnglish) {
      const newPath = location.pathname.replace(/^\/en/, "") || "/";
      navigate(newPath);
    } else {
      navigate("/en" + location.pathname);
    }
  };

  const langBtn = isEnglish ? (
    <>
      <img id="spain-btn" src={spFlag} alt="Español" />
      Español
    </>
  ) : (
    <>
      <img id="spain-btn" src={engFlag} alt="English" />
      English
    </>
  );

  return (
    <nav>
      <li>
        <NavLink to={isEnglish ? "/en" : "/"}>
          <img src={logo} alt="Moonlight Caribbean Transport" />
        </NavLink>
      </li>

      <div className="navigation">
        <ul className={menuOpen ? "active" : ""}>
          {menuOpen && (
            <li>
              <button
                onClick={() => setMenuOpen(false)}
                style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
              >
                X
              </button>
            </li>
          )}


          {menuItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) => (isActive ? "active" : undefined)}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}

          <li>
            <button
              onClick={() => {
                toggleLanguage();
                setMenuOpen(false);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {langBtn}
            </button>
          </li>
        </ul>

        <img
          id="menu-btn"
          src={menuIcon}
          alt="Menu"
          onClick={() => setMenuOpen(true)}
          style={{ cursor: "pointer" }}
        />
      </div>
    </nav>
  );
}
