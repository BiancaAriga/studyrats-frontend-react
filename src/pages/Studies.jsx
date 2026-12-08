import { useEffect, useState } from 'react'
import { buscarSessoes } from '../services/studyService'
import StudyCard from '../components/StudyCard'
import StatusMessage from '../components/StatusMessage'
import SearchBar from '../components/SearchBar'
import './Studies.css'

function Studies() {
  const [sessoes, setSessoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')

  useEffect(() => {
    async function carregarSessoes() {
      try {
        const dados = await buscarSessoes()
        setSessoes(dados)
      } catch (error) {
        setErro(error.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarSessoes()
  }, [])

  
  if (carregando) {
    return (
      <main>
        <h1>Sessões de estudo</h1>
        <StatusMessage
          type="loading"
          message="Carregando sessões..."
        />
      </main>
    )
  }

  if (erro) {
    return (
      <main>
        <h1>Sessões de estudo</h1>
        <StatusMessage
          type="error"
          message={erro}
        />
      </main>
    )
  }

  const sessoesFiltradas = sessoes.filter((sessao) =>
    sessao.materia.toLowerCase().includes(busca.trim().toLowerCase())
  )


  return (
    <main>
      <h1>Sessões de estudo</h1>

      <SearchBar
        value={busca}
        onChange={(event) => setBusca(event.target.value)}
      />

      {sessoesFiltradas.length === 0 ? (
        <StatusMessage
          type="empty"
          message="Nenhuma sessão encontrada para essa busca."
        />
      ) : (
        <div className="studies-grid">
          {sessoesFiltradas.map((sessao) => (
            <StudyCard key={sessao.id} sessao={sessao} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Studies