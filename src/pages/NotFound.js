import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="stack center gap-md">
      <h1>404</h1>
      <p>Página no encontrada.</p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </section>
  );
}
