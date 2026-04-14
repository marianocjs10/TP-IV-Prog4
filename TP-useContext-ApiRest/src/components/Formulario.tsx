import React, { useState } from 'react';

interface Props {
  onAgregar: (nombre: string, nivel: string, modalidad: string) => void;
}

const Formulario: React.FC<Props> = ({ onAgregar }) => {
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    email: '',
    edad: 0,
    pais: 'Argentina',
    modalidad: 'Presencial',
    tecnologias: [] as string[],
    nivel: 'Principiante',
    aceptaTerminos: false
  });

  const cambiarTecnologias = (tec: string) => {
    const actuales = datosForm.tecnologias;
    setDatosForm({
      ...datosForm,
      tecnologias: actuales.includes(tec) ? actuales.filter(t => t !== tec) : [...actuales, tec]
    });
  };

  const enviarFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!datosForm.aceptaTerminos) {
      alert("Debes aceptar los términos y condiciones del evento.");
      return;
    }
    onAgregar(datosForm.nombre, datosForm.nivel, datosForm.modalidad);
    setDatosForm({
      nombre: '', email: '', edad: 0, pais: 'Argentina',
      modalidad: 'Presencial', tecnologias: [], nivel: 'Principiante', aceptaTerminos: false
    });
  };

  return (
    <form onSubmit={enviarFormulario} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow-sm mb-8 border border-gray-100">
      <h2 className="md:col-span-2 text-xl font-bold border-b pb-2 mb-2 text-gray-800">Registro de Participante</h2>

      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">Nombre</label>
        <input type="text" value={datosForm.nombre} required className="border p-2 rounded outline-none focus:ring-1 focus:ring-blue-400" onChange={(e) => setDatosForm({ ...datosForm, nombre: e.target.value })} />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">Email</label>
        <input type="email" value={datosForm.email} className="border p-2 rounded outline-none focus:ring-1 focus:ring-blue-400" onChange={(e) => setDatosForm({ ...datosForm, email: e.target.value })} />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">Edad</label>
        <input type="number" value={datosForm.edad || ''} className="border p-2 rounded outline-none" onChange={(e) => setDatosForm({ ...datosForm, edad: parseInt(e.target.value) || 0 })} />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-semibold mb-1">País</label>
        <select className="border p-2 rounded bg-white" value={datosForm.pais} onChange={(e) => setDatosForm({ ...datosForm, pais: e.target.value })}>
          <option value="Argentina">Argentina</option>
          <option value="Chile">Chile</option>
          <option value="Uruguay">Uruguay</option>
          <option value="México">México</option>
          <option value="España">España</option>
        </select>
      </div>

      <div className="md:col-span-2 p-3 bg-gray-50 rounded text-sm">
        <span className="block font-semibold mb-2">Modalidad de asistencia:</span>
        <div className="flex gap-6">
          {['Presencial', 'Virtual', 'Híbrido'].map((mod) => (
            <label key={mod} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="modalidad" checked={datosForm.modalidad === mod} onChange={() => setDatosForm({ ...datosForm, modalidad: mod })} /> {mod}
            </label>
          ))}
        </div>
      </div>

      <div className="md:col-span-2">
        <label className="block font-semibold mb-2 text-sm">Tecnologías conocidas:</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-3 border rounded text-sm">
          {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map((tec) => (
            <label key={tec} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={datosForm.tecnologias.includes(tec)} onChange={() => cambiarTecnologias(tec)} /> {tec}
            </label>
          ))}
        </div>
      </div>

      <div className="md:col-span-2 flex flex-col">
        <label className="text-sm font-semibold mb-1 text-sm">Nivel de experiencia</label>
        <select className="border p-2 rounded bg-white" value={datosForm.nivel} onChange={(e) => setDatosForm({ ...datosForm, nivel: e.target.value })}>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
      </div>

      <div className="md:col-span-2 flex items-center gap-2">
        <input type="checkbox" id="terminos" checked={datosForm.aceptaTerminos} onChange={(e) => setDatosForm({ ...datosForm, aceptaTerminos: e.target.checked })} />
        <label htmlFor="terminos" className="text-xs">Acepto los términos y condiciones del evento</label>
      </div>

      <button type="submit" className="md:col-span-2 bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 transition shadow mt-2">
        Finalizar registro
      </button>
    </form>
  );
};

export default Formulario;