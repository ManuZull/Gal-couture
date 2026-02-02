// client/src/components/List.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/List.css';

export default function List({ items, onDelete }) {
  return (
    <div className="page-center">          {/* horizontal centre wrapper */}
      <section className="centered-cards"> {/* vertical stack */}
        {items.map((item, idx) => (
          <article
            key={item.id}
            className="card stair-card"
            style={{ marginLeft: `${idx * 24}px` }} // stair shift
          >
            <div className="card__body">
              <h3 className="card__title">{item.name}</h3>
              <p className="card__desc">{item.description}</p>
              <p className="card__price"><strong>${item.price}</strong> ARS</p>
            </div>

            <footer className="card__footer-right">
              <Link to={`/edit/${item.id}`} className="btn btn-secondary btn-sm">
                Editar
              </Link>
              <button onClick={() => onDelete(item.id)} className="btn btn-danger btn-sm">
                Eliminar
              </button>
            </footer>
          </article>
        ))}
      </section>
    </div>
  );
}