import { createContext, useContext, useEffect, useState } from "react";
import { Participante } from "../models/Participante";

interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
}

const ParticipantesContext = createContext<ContextType | undefined>(undefined);

export const ParticipantesProvider = ({ children }: { children: React.ReactNode }) => {

  const [participantes, setParticipantes] = useState<Participante[]>([]);

  const API_URL = "http://localhost:8080/participantes"; // ⚠️ CAMBIAR SI ES NECESARIO

  // 🔹 GET (cargar desde backend)
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setParticipantes(data))
      .catch(err => console.error(err));
  }, []);

  // 🔹 POST
  const agregar = (p: Participante) => {
    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(p)
    })
      .then(res => res.json())
      .then(nuevo => setParticipantes([...participantes, nuevo]));
  };

  // 🔹 DELETE
  const eliminar = (id: number) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setParticipantes(participantes.filter(p => p.id !== id));
      });
  };

  const resetear = () => {
    setParticipantes([]);
  };

  return (
    <ParticipantesContext.Provider value={{ participantes, agregar, eliminar, resetear }}>
      {children}
    </ParticipantesContext.Provider>
  );
};

// Hook personalizado
export const useParticipantes = () => {
  const context = useContext(ParticipantesContext);
  if (!context) throw new Error("useParticipantes debe usarse dentro del Provider");
  return context;
};