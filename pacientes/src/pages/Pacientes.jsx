import { getPaciente, deletePaciente } from "../services/pacienteService";
import { useState, useEffect } from "react";
import PacienteForm from "../components/PacienteForm";

function Paciente() {
  const [pacientes, setPaciente] = useState([]);

  async function loadPaciente() {
    const data = await getPaciente();
    setPaciente(data);
  }

  useEffect(() => {
    loadPaciente();
  }, []);

  async function handleDelete(id) {
    await deletePaciente(id);
    loadPaciente();
  }

  return (
    <div>
      <h1>Registro de pacientes</h1>
      <br />
      <PacienteForm onSave={loadPaciente} />
      {pacientes.map((paciente) => (
        <div key={paciente.id}>
          <h2>{paciente.nombre}</h2>
          <p>Edad = {paciente.edad}</p>
          <p>Peso = {paciente.peso}</p>
          <p>Categoria edad = {paciente.categoria_edad}</p>
          <p>Categoria peso = {paciente.categoria_peso}</p>
          <p>{paciente.estado}</p>
          <br />
          <button onClick={() => handleDelete(paciente.id)}>
            Eliminar paciente
          </button>
        </div>
      ))}
    </div>
  );
}

export default Paciente
