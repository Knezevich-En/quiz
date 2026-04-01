import React, { useState } from "react";
import axios from "axios";

const preguntas = [
  { texto: "El LOTO es obligatorio antes de limpiar.", respuesta: true },
  { texto: "Se puede dejar la llave del candado a otra persona.", respuesta: false },
  { texto: "El trabajador guarda la llave hasta finalizar.", respuesta: true }
];

function App() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [paso, setPaso] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [intentos, setIntentos] = useState(1);
  const [finalizado, setFinalizado] = useState(false);

  const handleRespuesta = (respuestaUsuario) => {
    if (respuestaUsuario === preguntas[paso].respuesta) {
      setPuntaje(puntaje + 1);
    }
    if (paso + 1 < preguntas.length) {
      setPaso(paso + 1);
    } else {
      setFinalizado(true);
      enviarDatos();
    }
  };

  const enviarDatos = () => {
    axios.post("TU_URL_DEL_SCRIPT", {
      nombre,
      correo,
      intentos,
      puntaje
    });
  };

  const mensajeFinal = puntaje >= 3
    ? "¡Excelente, eres un experto!"
    : puntaje === 2
    ? "Muy bien, sigue practicando."
    : "Necesitas repasar, ¡tú puedes!";

  if (!finalizado) {
    return paso === 0 ? (
      <div>
        <h2>¡Bienvenido!</h2>
        <input placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
        <input placeholder="Correo" onChange={(e) => setCorreo(e.target.value)} />
        <button onClick={() => setPaso(1)}>¡Empezar!</button>
      </div>
    ) : (
      <div>
        <h3>{preguntas[paso - 1].texto}</h3>
        <button onClick={() => handleRespuesta(true)}>Verdadero</button>
        <button onClick={() => handleRespuesta(false)}>Falso</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Tu puntaje: {puntaje} / {preguntas.length}</h2>
      <p>{mensajeFinal}</p>
    </div>
  );
}

export default App;
