import React, { useState } from "react";
import Header from "../components/Header";
import "../styles/Gallery.css";

const mctImages = import.meta.glob("/src/assets/gallery/mct/*.{jpg,JPG,png}", { eager: true });
const vizImages = import.meta.glob("/src/assets/gallery/viz/*.{jpg,JPG,png}", { eager: true });
const cotImages = import.meta.glob("/src/assets/gallery/cot/*.{jpg,JPG,png}", { eager: true });

const formatImages = (imageObj, company) =>
  Object.values(imageObj).map((module) => ({
    src: module.default,
    company,
  }));

const images = [
  ...formatImages(mctImages, "mct"),
  ...formatImages(vizImages, "viz"),
  ...formatImages(cotImages, "cot"),
];

export default function Gallery({ en = false }) {
  const [selectedCompany, setSelectedCompany] = useState("all");

  const filteredImages =
    selectedCompany === "all"
      ? images
      : images.filter((img) => img.company === selectedCompany);

  // Traducciones
  const t = {
    all: en ? "All" : "Todas",
    gallery: en ? "Gallery" : "Galería",
  };

  return (
    <section id="gallery">
      <Header title={t.gallery} />

      {/* Barra de filtros */}
      <div className="filters">
        <button
          className={selectedCompany === "all" ? "active" : ""}
          onClick={() => setSelectedCompany("all")}
        >
          {t.all}
        </button>
        <button
          className={selectedCompany === "mct" ? "active" : ""}
          onClick={() => setSelectedCompany("mct")}
        >
          <img src="/src/assets/gallery/logomct.png" alt="MCT" />
        </button>
        <button
          className={selectedCompany === "viz" ? "active" : ""}
          onClick={() => setSelectedCompany("viz")}
        >
          <img src="/src/assets/gallery/Viz.png" alt="Viz" />
        </button>
        <button
          className={selectedCompany === "cot" ? "active" : ""}
          onClick={() => setSelectedCompany("cot")}
        >
          <img src="/src/assets/gallery/cotrosa.png" alt="COT" />
        </button>
      </div>

      {/* Galería */}
      <div className="image-grid">
        {filteredImages.map((img, index) => (
          <div key={index} className="pic">
            <img src={img.src} alt={`Foto ${index}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
