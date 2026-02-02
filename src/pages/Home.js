import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../service/api';
import { useAppContext } from '../context/AppContext';
import List from '../components/List';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { notify } = useAppContext();

  //

  const handleDelete = async (id) => {
    try {
      await api.items.remove(id);
      setItems(prev => prev.filter(item => item.id !== id));
      notify({ type: 'success', message: 'Ítem eliminado' });
    } catch (error) {
      notify({ type: 'error', message: 'Error al eliminar' });
    }
  };

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await api.items.list();
        setItems(data);
      } catch (error) {
        notify({ type: 'error', message: 'Error al cargar los items' });
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [notify]);

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <section className="stack gap-lg">
      <div className="stack stack--row between center">
        <h1>Lista de Items</h1>
        <Link to="/create" className="btn btn-primary">
          Nuevo Item
        </Link>
      </div>

      {items.length === 0 ? (
        <p>No hay items. <Link to="/create">Crear el primero</Link></p>
      ) : (
        <List items={items} onDelete={handleDelete} />
      )}
    </section>
  );
}