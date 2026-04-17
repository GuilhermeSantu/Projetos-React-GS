import React, { useState } from "react";

export default function Calculadora() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [res, setRes] = useState(0);

  const num1 = Number(n1);
  const num2 = Number(n2);

  return (
    <div>
      <h2>Calculadora</h2>

      <input type="number" onChange={(e) => setN1(e.target.value)} />
      <input type="number" onChange={(e) => setN2(e.target.value)} />

      <button onClick={() => setRes(num1 + num2)}>+</button>
      <button onClick={() => setRes(num1 - num2)}>-</button>
      <button onClick={() => setRes(num1 * num2)}>*</button>
      <button onClick={() => setRes(num1 / num2)}>/</button>

      <h3>Resultado: {res}</h3>
    </div>
  );
}