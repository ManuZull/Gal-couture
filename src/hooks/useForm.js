// src/hooks/useForm.js
import { useState, useEffect } from 'react';

export const useForm = ({ initialValues, validate, onSubmit }) => {
  const [values, setValues] = useState({
    name: '',
    description: '',
    price: '',
    ...initialValues
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    if (validate && typeof validate[name] === 'function') {
      const error = validate[name](value);
      return error || '';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));

    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar todos los campos
    const newErrors = {};
    let hasErrors = false;
    
    Object.keys(values).forEach(key => {
      const error = validateField(key, values[key]);
      newErrors[key] = error;
      if (error) hasErrors = true;
    });
    
    setErrors(newErrors);
    setTouched(prev => ({ 
      ...prev, 
      ...Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {}) 
    }));

    // Si no hay errores, llamar al onSubmit
    if (!hasErrors && onSubmit) {
      onSubmit(values);
    }
  };

  // Solo sincronizar en modo edición (cuando initialValues existe y es diferente)
  useEffect(() => {
    if (initialValues && initialValues.name !== undefined) {
      setValues({
        name: initialValues.name || '',
        description: initialValues.description || '',
        price: initialValues.price !== undefined ? initialValues.price.toString() : '',
        ...initialValues
      });
      setErrors({});
      setTouched({});
    }
  }, [initialValues]);

  return { 
    values, 
    errors, 
    touched, 
    handleChange, 
    handleBlur, 
    handleSubmit, 
    setValues 
  };
};