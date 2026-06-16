import { createPaciente } from "../services/pacienteService";
import { useState } from "react";

function PacienteForm({ onSave }) {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [peso, setPeso] = useState("");

  const categoria_edad =
    edad > 65 ? "Traer silla de rueda porque es un anciano" : "Es joven adulto";
  const categoria_peso =
    peso > 210 ? "Esta en sobre peso" : "Tiene un peso normal";
  const estado =
    categoria_peso === "Esta en sobre peso"
      ? "Estado delicado"
      : "Esta en salud";

  //ojo aqui
  async function handleSave() {
    await createPaciente({
      nombre,
      edad,
      peso,
      categoria_edad,
      categoria_peso,
      estado,
    });
    onSave();
    setNombre("");
    setEdad("");
    setPeso("");
  }

  return (
    <div>
      <label>Nombre </label>
      <input
        type="text"
        placeholder="Ingrese nombre paciente"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br />

      <label>Edad </label>
      <input
        type="number"
        placeholder="Ingrese su edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
      />
      <br />

      <label>Peso </label>
      <input
        type=""
        placeholder="Ingrese su peso"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />
          <br />
          
          <p>Categoria edad = {categoria_edad}</p>
          <br />
          <p>Categoria peso = {categoria_peso}</p>
          <br />
          <p>{estado}</p>
          <br />
          <button onClick={handleSave}>Registrar paciente</button>
    </div>
  );
}

export default PacienteForm