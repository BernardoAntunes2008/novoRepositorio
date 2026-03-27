import Cat1 from "../desafio/components/Imagem1";
import Cat2 from "../desafio/components/Imagem2";
import Cadastrar from "./db_e_funcoes/FuncCadastrar";
import "../desafio/desafio.css";

export function CatForm({ onAdd }) {
  const handleCadastrar = () => {
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const fotoFile = document.getElementById("gato").files[0];
    
    const sucesso = Cadastrar(nome, idade, fotoFile, onAdd);
    
    if (sucesso) {
      document.getElementById("nome").value = "";
      document.getElementById("idade").value = "";
      document.getElementById("gato").value = "";
    }
  };

  return (
    <div id="Formulario">
      <Cat1 />
      <div>
        <h1>Cadastro de Gatinhos!</h1>
        <div>
          <p>
            <h3>Nome:</h3>
            <input type="text" id="nome" placeholder="Nome" />
          </p>
          <br />
          <p>
            <h3>Idade:</h3>
            <input type="number" id="idade" placeholder="Idade" />
          </p>
          <br />
          <p id="foto">
            <h3>Foto:</h3>
            <input id="gato" type="file" accept="image/*" />
          </p>
          <br />
        </div>
        <button id="btnCad" onClick={handleCadastrar} style={{cursor: "pointer", padding: "10px", backgroundColor: "#00ff00", border: "none", borderRadius: "8px", fontWeight: "bold"}}>
          Cadastrar Gatinho
        </button>
      </div>
      <Cat2 />
    </div>
  );
}
