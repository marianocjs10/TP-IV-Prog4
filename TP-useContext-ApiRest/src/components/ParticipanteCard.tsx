import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Participante } from '../models/Participante';

interface Props {
  p: Participante;
  onEliminar: (id: number) => void;
}

const ParticipanteCard: React.FC<Props> = ({ p, onEliminar }) => {
  const [confirmarId, setConfirmarId] = useState<boolean>(false);

  const obtenerEstiloNivel = (nivel: string) => {
  switch (nivel) {
    case 'Principiante':
      return 'bg-green-100 border-green-400';
    case 'Intermedio':
      return 'bg-yellow-100 border-yellow-400';
    case 'Avanzado':
      return 'bg-red-100 border-red-400';
    default:
      return 'bg-white border-gray-200';
  }
};

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={`relative p-4 rounded-xl shadow-sm border ${obtenerEstiloNivel(p.nivel)} transition-colors`}
    >
      <AnimatePresence>
        {confirmarId && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/95 z-10 flex flex-col items-center justify-center p-4 rounded-xl text-center"
          >
            <p className="text-sm font-bold mb-3 italic text-gray-800">¿Eliminar registro?</p>
            <div className="flex gap-2 w-full">
              <button onClick={() => { if(p.id) onEliminar(p.id); setConfirmarId(false); }} className="flex-1 bg-red-600 text-white py-1.5 rounded-lg text-xs font-bold hover:bg-red-700">Confirmar</button>
              <button onClick={() => setConfirmarId(false)} className="flex-1 bg-gray-200 text-gray-700 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-300">Cancelar</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-lg text-gray-900 leading-tight">{p.nombre}</h3>
          <p className="text-xs text-gray-500 font-medium">Argentina</p>
        </div>
        <span className="text-[10px] bg-white/50 px-2 py-0.5 rounded-full text-gray-400 border border-gray-200">
          ID: {p.id ? p.id.toString().slice(-4):"----"}
        </span>
      </div>
      
      <div className="space-y-1.5 border-t border-black/5 pt-3 mt-2 text-[13px]">
        <p className="text-gray-700"><strong>Modo:</strong> {p.modalidad}</p>
        <p className="text-gray-700"><strong>Nivel:</strong> {p.nivel}</p>
        <p className="text-blue-700 font-medium">
          <strong>Tecnologías:</strong> React • Node • Python • Java
        </p>
      </div>

      <button 
        onClick={() => setConfirmarId(true)}
        className="mt-4 w-full text-red-500 text-[10px] font-extrabold uppercase tracking-widest hover:text-red-700 transition-colors pt-2 border-t border-black/5"
      >
        ELIMINAR REGISTRO
      </button>
    </motion.div>
  );
};

export default ParticipanteCard;