export default function Cadastrar(nome, idade, fotoFile, onAdd) {
  if (!nome || !idade) {
    alert("Preencha o nome e a idade!");
    return false;
  }
  
  let pathFinal = "../../desafio/img/gatinho1_azul_tentativa2.png"; 
  if (fotoFile) {
    pathFinal = URL.createObjectURL(fotoFile);
  }

  onAdd({ nome, idade, foto: pathFinal });
  return true;
}
