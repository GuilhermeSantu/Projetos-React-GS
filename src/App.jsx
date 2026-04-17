import React, { useState } from "react";
import "./App.css";

import Login from "./components/Login";
import Relogio from "./components/Relogio";
import Calculadora from "./components/Calculadora";
import IMC from "./components/IMC";
import Tarefas from "./components/Tarefas";
import Cep from "./components/Cep";

export default function App() {
  const [pagina, setPagina] = useState("login");

  const renderizar = () => {
    switch (pagina) {
      case "login": return <Login />;
      case "relogio": return <Relogio />;
      case "calc": return <Calculadora />;
      case "imc": return <IMC />;
      case "tarefas": return <Tarefas />;
      case "cep": return <Cep />;
      default: return <Login />;
    }
  };

  return (
    <div className="container">
      <h1>Projetos React GS</h1>

      <div className="menu">
        <button onClick={() => setPagina("login")}>Login</button>
        <button onClick={() => setPagina("relogio")}>Relógio</button>
        <button onClick={() => setPagina("calc")}>Calculadora</button>
        <button onClick={() => setPagina("imc")}>IMC</button>
        <button onClick={() => setPagina("tarefas")}>Tarefas</button>
        <button onClick={() => setPagina("cep")}>CEP</button>
      </div>

      {renderizar()}
    </div>
  );
}