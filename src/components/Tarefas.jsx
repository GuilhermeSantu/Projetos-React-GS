import React, { useState } from "react";

export default function Tarefas() {
  const [tarefa, setTarefa] = useState("");
  const [lista, setLista] = useState([]);

  return (
    <div>
      <h2>Tarefas</h2>
      <input value={tarefa} onChange={(e) => setTarefa(e.target.value)} />
      <button onClick={() => setLista([...lista, tarefa])}>Adicionar</button>

      <ul>
        {lista.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  );
}