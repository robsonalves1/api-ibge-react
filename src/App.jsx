import { useState } from 'react'

function App() {
  const [estados, setEstados] = useState([]);

  async function getDadosEstados() {
    const res = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome");
    const dados = await res.json();
    setEstados(dados);
  }

  return (
    <>
      <h1>Estados brasileiros</h1>
      <button type="button" id="btn-estados" onClick={getDadosEstados}>
          Veja quais são os estados brasileiros
      </button>
      <ul id="ul-estados">
        {estados.map((estado) => (
          <li key={estado.id}>{estado.nome}</li>
        ))}
      </ul>
    </>
  )
}

export default App
