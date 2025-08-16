import { useLocation } from "react-router-dom";
import "../styles/Footer.css";

export default function Footer() {
  const location = useLocation();
  const isEnglish = location.pathname.startsWith("/en");

  return (
    <footer>
      <p>
        &copy; {new Date().getFullYear()} Moonlight Caribbean Transport.{" "}
        {isEnglish
          ? "All rights reserved."
          : "Todos los derechos reservados."}
      </p>

      <div className="links">
        <a
          href="https://instagram.com/moonlight.caribbean?igshid=YmMyMTA2M2Y="
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <i className="fa-brands fa-instagram"></i>
        </a>
        <a
          href="http://linkedin.com/company/mct-cr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i className="fa-brands fa-linkedin-in"></i>
        </a>
        <a
          href="https://api.whatsapp.com/send?phone=50660882669"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      </div>
    </footer>
  );
}
