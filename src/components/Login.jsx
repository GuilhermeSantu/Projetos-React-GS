import React, { useState } from "react";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Usuário" onChange={(e) => setUser(e.target.value)} />
      <input type="password" placeholder="Senha" onChange={(e) => setPass(e.target.value)} />
      <button onClick={() => alert(user + " - " + pass)}>Entrar</button>
    </div>
  );
}