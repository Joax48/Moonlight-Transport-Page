import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function BlogPost({
  imgSrc,
  imgAlt,
  extraTitle,   
  title,        
  content,      
  linkReturn,
  linkNext,
  lang = "en",
}) {
  const navigate = useNavigate();

  // Textos según idioma
  const texts = {
    en: {
      textReturn: " ← ",
      textNext: "Read Next?"
    },
    es: {
      textReturn: " ← ",
      textNext: "Leer siguiente?"
    }
  };

  const { textReturn, textNext } = texts[lang] || texts.en;

  return (
    <section id="about-container">
      <div className="blogs blogpost">
        <div className="post">
          <img src={imgSrc} alt={imgAlt} />
          <div style={{ marginTop: "10px" }}>
            <button
              onClick={() => navigate(linkReturn)}
              style={{
                marginRight: "10px",
                border: "none",
                background: "none",
                fontSize: "22px",
                cursor: "pointer"
              }}
              aria-label={textReturn.trim()}
            >
              {textReturn}
            </button>
          </div>
          {extraTitle && <h2>{extraTitle}</h2>}
          <h3>{title}</h3>
          <div dangerouslySetInnerHTML={{ __html: content }}></div>
          <div className="control-btns" style={{ marginTop: "20px" }}>
            <Link to={linkNext}>{textNext}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
