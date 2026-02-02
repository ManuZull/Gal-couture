export const required = (value) => {
  if (!value && value !== 0) return 'Este campo es requerido.';
  return '';
};

export const minLength = (length) => (value) => {
  if (value && value.length < length) return `Mínimo ${length} caracteres.`;
  return '';
};

export const number = (value) => {
  if (value !== '' && (isNaN(value) || value < 0)) return 'Debe ser un número válido.';
  return '';
};

export const min = (minValue) => (value) => {
  if (value !== '' && Number(value) < minValue) return `Mínimo ${minValue}.`;
  return '';
};