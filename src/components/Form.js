// src/components/Form.js
import React from 'react';
import PropTypes from 'prop-types';
import { useForm } from '../hooks/useForm';
import { required, minLength, number, min } from '../utils/validators';
import '../styles/Form.css';

export default function Form({ initialValues, onSubmit, submitting = false }) {
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm({
    initialValues,
    validate: {
      name: (value) => required(value) || minLength(2)(value),
      description: (value) => required(value),
      price: (value) => required(value) || number(value) || min(0)(Number(value)),
    },
    onSubmit,
  });

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <div className="card__body grid">
        <div className="form__field">
          <label htmlFor="name">Nombre *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Vestido Gala"
            value={values.name || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!(touched.name && errors.name)}
          />
          {touched.name && errors.name && <small className="error">{errors.name}</small>}
        </div>

        <div className="form__field">
          <label htmlFor="description">Descripción *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Descripción breve de la prenda"
            value={values.description || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={4}
            aria-invalid={!!(touched.description && errors.description)}
          />
          {touched.description && errors.description && <small className="error">{errors.description}</small>}
        </div>

        <div className="form__field">
          <label htmlFor="price">Precio (ARS) *</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={values.price || ''}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={!!(touched.price && errors.price)}
          />
          {touched.price && errors.price && <small className="error">{errors.price}</small>}
        </div>
      </div>

      <div className="card__footer">
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Guardando…' : 'Crear Item'}
        </button>
      </div>
    </form>
  );
}

Form.propTypes = {
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
};

Form.defaultProps = {
  submitting: false,
};