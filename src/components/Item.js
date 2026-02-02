import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';


export default function Item({ item, onDelete }) {
return (
<article className="card">
<div className="card__body">
<header className="item__header">
<h3 className="item__title">{item.name}</h3>
<span className="item__price">$ {Number(item.price).toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
</header>
<p className="item__desc">{item.description}</p>
</div>
<footer className="card__footer item__actions">
<Link to={`/edit/${item.id}`} className="btn btn--ghost">Editar</Link>
<button className="btn btn--danger" onClick={() => onDelete?.(item.id)}>Eliminar</button>
</footer>
</article>
);
}


Item.propTypes = {
item: PropTypes.shape({
id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
name: PropTypes.string.isRequired,
description: PropTypes.string,
price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}).isRequired,
onDelete: PropTypes.func,
};