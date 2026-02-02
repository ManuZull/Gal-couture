// src/pages/Edit.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../service/api";

import Form from "../components/Form";
import { useAppContext } from "../context/AppContext";



export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useAppContext();
  const [submitting, setSubmitting] = useState(false);
  const [initialData, setInitialData] = useState(null);

  //

  // Cargar datos del item
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const item = await api.items.get(id);
        setInitialData(item);
      } catch (error) {
        notify({ 
          type: "error", 
          message: "Error al cargar el item" 
        });
        navigate("/");
      }
    };

    if (id) {
      fetchItem();
    }
  }, [id, notify, navigate]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await api.items.update(id, data);
      notify({ type: "success", message: "Item actualizado correctamente." });
      navigate("/", { replace: true });
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          "Error desconocido al actualizar el item";
      
      notify({ 
        type: "error", 
        message: `Error al actualizar: ${errorMessage}` 
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!initialData) {
    return <div>Cargando...</div>;
  }

  return (
    <section className="stack gap-md">
      <div className="stack stack--row between center">
        <h1>Editar Item</h1>
        <Link to="/" className="btn btn-secondary">
          Cancelar
        </Link>
      </div>
      <Form 
        onSubmit={handleSubmit} 
        submitting={submitting} 
        initialValues={initialData}
      />
    </section>
  );
}