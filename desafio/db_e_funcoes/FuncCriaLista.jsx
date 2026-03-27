export default function CriaLista({ lista, onRemove }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {lista.map((gato, index) => (
        <li key={index} style={{ border: "2px solid blue", margin: "10px", padding: "15px", borderRadius: "10px", display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "#f0f8ff" }}>
          <p style={{ color: "blue", margin: "5px 0" }}><strong>Nome:</strong> {gato.nome}</p>
          <p style={{ color: "blue", margin: "5px 0" }}><strong>Idade:</strong> {gato.idade}</p>
          <div style={{ margin: "10px 0" }}>
            <img src={gato.foto} alt={`Foto de ${gato.nome}`} style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
          </div>
          <button onClick={() => onRemove(index)} style={{ padding: "8px 20px", backgroundColor: "red", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}
