import { useState, useEffect } from "react";
import { CatForm } from "../desafio/desafioApp";
import CriaLista from "./db_e_funcoes/FuncCriaLista";
import listaInicial from "./db_e_funcoes/lista.json";

export function Pagina() {
  const [gatinhos, setGatinhos] = useState(() => {
    const salvo = localStorage.getItem("gatinhos");
    if (salvo) return JSON.parse(salvo);
    return listaInicial;
  });

  useEffect(() => {
    localStorage.setItem("gatinhos", JSON.stringify(gatinhos));
  }, [gatinhos]);

  const adicionarGatinho = (novoGatinho) => {
    if (gatinhos.length >= 20) {
      alert("Limite de 20 gatinhos atingido!");
      return;
    }
    setGatinhos([...gatinhos, novoGatinho]);
  };

  const removerGatinho = (index) => {
    const novaLista = [...gatinhos];
    novaLista.splice(index, 1);
    setGatinhos(novaLista);
  };

  return (
    <div>
      <CatForm onAdd={adicionarGatinho} />
      <CriaLista lista={gatinhos} onRemove={removerGatinho} />
    </div>
  );
}
