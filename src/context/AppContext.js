import React, { createContext, useState, useContext } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [items, setItems] = useState([]); // ejemplo de estado global

  // función dummy de notificación (podés conectar con toast o alertas)
  const notify = ({ type, message }) => {
    console.log(`[${type.toUpperCase()}] ${message}`);
    alert(message); // temporal, reemplazalo con tu sistema de notificaciones real
  };

  return (
    <AppContext.Provider value={{ items, setItems, notify }}>
      {children}
    </AppContext.Provider>
  );
};

// 👇 Hook personalizado para usar en tus páginas
export const useAppContext = () => useContext(AppContext);
