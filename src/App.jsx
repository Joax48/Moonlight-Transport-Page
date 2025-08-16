import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home_en from "./pages/english/Home_en";
import About_en from "./pages/english/About_en";
import Services_en from "./pages/english/Services_en";
import Contact_en from "./pages/english/Contact_en";
import AboutPages_en from "./pages/english/AboutPages_en";

import Home_es from "./pages/spanish/Home_es";
import About_es from "./pages/spanish/About_es";
import Services_es from "./pages/spanish/Services_es";
import Contact_es from "./pages/spanish/Contact_es";
import AboutPages_es from "./pages/spanish/AboutPages_es";

import Gallery from "./pages/Gallery";

export default function App() {
  return (
    <>
      <Navbar englishPage="/en" />
        <main style={{ paddingTop: "80px" }}>
          <Routes>

            <Route path="/" element={<Home_es />} />
            <Route path="/acerca" element={<About_es />} />
            <Route path="/servicios" element={<Services_es />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/contacto" element={<Contact_es />} />
            <Route path="/blogs/historia" element={<AboutPages_es />} />
            <Route path="/blogs/medio-ambiente" element={<AboutPages_es topic="nature" />} />
            <Route path="/blogs/responsabilidad-social" element={<AboutPages_es topic="social" />} />


            <Route path="/en" element={<Home_en />} />
            <Route path="/en/home" element={<Home_en />} />
            <Route path="/en/acerca" element={<About_en />} />
            <Route path="/en/servicios" element={<Services_en />} />
            <Route path="/en/galeria" element={<Gallery en = "true"/>} />
            <Route path="/en/contacto" element={<Contact_en />} />
            <Route path="/en/blogs/historia" element={<AboutPages_en />} />
            <Route path="/en/blogs/medio-ambiente" element={<AboutPages_en topic="nature" />} />
            <Route path="/en/blogs/responsabilidad-social" element={<AboutPages_en topic="social" />} />
            
          </Routes>
        </main>
      <Footer />
    </>
  );
}
