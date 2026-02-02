// src/services/api.js
import axios from "axios";

// URL de tu backend (ajustala si usás otro puerto)
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000/api";


const instance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


// CRUD de items usando la instancia de axios
const items = {
  list: async () => (await instance.get('/items')).data,
  get: async (id) => (await instance.get(`/items/${id}`)).data,
  create: async (data) => (await instance.post('/items', data)).data,
  update: async (id, data) => (await instance.put(`/items/${id}`, data)).data,
  remove: async (id) => (await instance.delete(`/items/${id}`)).data,
};

const api = { items };
export default api;
