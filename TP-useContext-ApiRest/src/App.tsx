import { useState, useMemo } from 'react';
import { Participante } from './models/Participante';
import Formulario from './components/Formulario';
import Filtros from './components/Filtros';
import ParticipanteCard from './components/ParticipanteCard';
import { AnimatePresence, motion } from 'framer-motion';
import { useParticipantes } from './context/ParticipantesContext';

function App() {

  const { participantes, eliminar, agregar, resetear } = useParticipantes();

  const [filtros, setFiltros] = useState({
    nombre: '',
    nivel: 'Todos',
    modalidad: 'Todas'
  });


  const participantesFiltrados = useMemo(() => {
    return participantes.filter((p) => {
      const matchNombre = p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase());
      const matchNivel = filtros.nivel === 'Todos' || p.nivel === filtros.nivel;
      const matchMod = filtros.modalidad === 'Todas' || p.modalidad === filtros.modalidad;
      return matchNombre && matchNivel && matchMod;
    });
  }, [participantes, filtros]);

  const agregarParticipante = (nombre: string, nivel: string, modalidad: string) => {
    const nuevo = new Participante(nombre, nivel, modalidad);
    agregar(nuevo);
  };


  return (
    <div className="max-w-6xl mx-auto p-6 bg-slate-50 min-h-screen">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight uppercase">
          Sistema de Registro de Eventos
        </h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">UTN - Programación 4</p>
      </header>

      <div className="mb-10">
        <Formulario onAgregar={agregarParticipante} />
      </div>

      <div className="mb-8">
        <Filtros 
          filtros={filtros} 
          setFiltros={setFiltros} 
          onLimpiar={() => setFiltros({ nombre: '', nivel: 'Todos', modalidad: 'Todas' })} 
          onReset={() => { if(confirm("¿Resetear datos?")) resetear(); }} 
          totalRegistrados={participantes.length}
        />
      </div>

      <div className="mb-6 px-2">
        <p className="text-sm font-bold text-gray-600">
          Mostrando <span className="text-blue-600">{participantesFiltrados.length}</span> de {participantes.length} participantes
        </p>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode='popLayout'>
          {participantesFiltrados.length > 0 ? (
            participantesFiltrados.map(p => (
              <ParticipanteCard key={p.id} p={p} onEliminar={eliminar} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-300 rounded-xl bg-white">
              <p className="text-gray-400 italic">No hay participantes que coincidan con la búsqueda</p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default App;