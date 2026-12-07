import { useEffect, useState } from 'react'
import { buscarSessoes } from '../services/studyService'
import StudyCard from '../components/StudyCard'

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
        <p>Carregando sessões...</p>
      </main>
    )
  }

  if (erro) {
    return (
      <main>
        <h1>Sessões de estudo</h1>
        <p>{erro}</p>
      </main>
    )
  }

  return (
    <main>
      <h1>Sessões de estudo</h1>

      {sessoes.length === 0 ? (
        <p>Nenhuma sessão encontrada.</p>
      ) : (
        sessoes.map((sessao) => (
          <StudyCard key={sessao.id} sessao={sessao} />
        ))
      )}
    </main>
  )
}

export default Studies