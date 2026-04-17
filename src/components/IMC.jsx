import React, { useState } from "react";

export default function IMC() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState(null);

  const calcular = () => {
    const resultado = peso / (altura * altura);
    setImc(resultado.toFixed(2));
  };

  return (
    <div>
      <h2>IMC</h2>
      <input placeholder="Peso" onChange={(e) => setPeso(e.target.value)} />
      <input placeholder="Altura" onChange={(e) => setAltura(e.target.value)} />
      <button onClick={calcular}>Calcular</button>
      {imc && <h3>{imc}</h3>}
    </div>
  );
}