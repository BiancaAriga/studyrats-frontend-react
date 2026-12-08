import { useEffect, useState } from 'react'
import { buscarSessoes } from '../services/studyService'
import StudyCard from '../components/StudyCard'
import StatusMessage from '../components/StatusMessage'
import './Studies.css'

function Studies() {
  const [sessoes, setSessoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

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


  return (
    <main>
      <h1>Sessões de estudo</h1>

      {sessoes.length === 0 ? (
        <StatusMessage
          type="empty"
          message="Nenhuma sessão encontrada."
        />
      ) : (
        <div className="studies-grid">
          {sessoes.map((sessao) => (
            <StudyCard key={sessao.id} sessao={sessao} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Studies