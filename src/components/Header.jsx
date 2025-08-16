import React from "react";

import '/src/styles/main.css';

export default function Header({ title }) {
  return (
    <section id="header">
      <h2>{title}</h2>
    </section>
  );
}
