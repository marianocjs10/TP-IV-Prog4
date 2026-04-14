import React from 'react';

interface FiltrosData {
    nombre: string;
    nivel: string;
    modalidad: string;
}

interface Props {
    filtros: FiltrosData;
    setFiltros: React.Dispatch<React.SetStateAction<FiltrosData>>;
    onLimpiar: () => void;
    onReset: () => void;
    totalRegistrados: number;
}

const Filtros: React.FC<Props> = ({ filtros, setFiltros, onLimpiar, onReset, totalRegistrados }) => {
    return (
        <section className="bg-white p-6 rounded-xl shadow-sm mb-8 border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-lg font-bold text-gray-700">Filtros de Búsqueda</h2>
                <div className="flex items-center gap-3">
                    <button className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition">
                        Exportar datos
                    </button>
                    <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg font-bold text-xs">
                        Registrados: {totalRegistrados} 
                    </span>
                    <div className="flex gap-1 ml-2">
                        <button onClick={onLimpiar} className="text-[10px] bg-gray-100 p-1 rounded hover:bg-gray-200" title="Limpiar">
                            🧹
                        </button>
                        <button onClick={onReset} className="text-[10px] bg-red-50 text-red-500 p-1 rounded hover:bg-red-100" title="Reset">
                            🗑️
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input 
                    type="text" placeholder="🔍 Buscar nombre..." 
                    className="border border-gray-200 p-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100" 
                    value={filtros.nombre}
                    onChange={(e) => setFiltros({...filtros, nombre: e.target.value})} 
                />
                <select 
                    className="border border-gray-200 p-2 rounded-lg text-sm bg-white" 
                    value={filtros.modalidad}
                    onChange={(e) => setFiltros({...filtros, modalidad: e.target.value})}
                >
                    <option value="Todas">Todas las Modalidades</option>
                    <option value="Presencial">Presencial</option>
                    <option value="Virtual">Virtual</option>
                    <option value="Híbrido">Híbrido</option>
                </select>
                <select 
                    className="border border-gray-200 p-2 rounded-lg text-sm bg-white" 
                    value={filtros.nivel}
                    onChange={(e) => setFiltros({...filtros, nivel: e.target.value})}
                >
                    <option value="Todos">Todos los Niveles</option>
                    <option value="Principiante">Principiante</option>
                    <option value="Intermedio">Intermedio</option>
                    <option value="Avanzado">Avanzado</option>
                </select>
            </div>
        </section>
    );
};

export default Filtros;