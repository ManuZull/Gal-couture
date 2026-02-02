// src/pages/Create.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../service/api";
 
import Form from "../components/Form";
import { useAppContext } from "../context/AppContext";

export default function Create() {
  const navigate = useNavigate();
  const { notify } = useAppContext();
  const [submitting, setSubmitting] = useState(false);
  

  const handleSubmit = async (data) => {
  setSubmitting(true);
  try {
    const newItem = await api.items.create(data); // ← capturás el nuevo objeto
    notify({ type: "success", message: "Item creado correctamente." });
    navigate(`/edit/${newItem.id}`, { replace: true }); // ← vas a editar
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || "Error desconocido al crear el item";
    notify({ type: "error", message: `Error al crear: ${errorMessage}` });
  } finally {
    setSubmitting(false);
  }
};

  return (
    <section className="stack gap-md">
      <div className="stack stack--row between center">
        <h1>Crear Item</h1>
        <Link to="/" className="btn btn-secondary">
          Cancelar
        </Link>
      </div>
      <Form onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );

 
}