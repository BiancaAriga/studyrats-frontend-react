import { useEffect, useState } from 'react'

import StatusMessage from '../components/StatusMessage'
import StatCard from '../components/StatCard'
import ProgressBar from '../components/ProgressBar'

import { buscarSessoes } from '../services/studyService'
import useStudyStats from '../hooks/useStudyStats'

import './Home.css'

function Home() {
  const [sessoes, setSessoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const {
    totalSessoes,
    sessoesConcluidas,
    sessoesEmAndamento,
    sessoesNaoIniciadas,
    progressoGeral
  } = useStudyStats(sessoes)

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
        <h1>StudyRats</h1>
        <StatusMessage
          type="loading"
          message="Carregando seu resumo..."
        />
      </main>
    )
  }

  if (erro) {
    return (
      <main>
        <h1>StudyRats</h1>
        <StatusMessage type="error" message={erro} />
      </main>
    )
  }

  return (
    <main>
      <div className="container">
        <section className="home__welcome">
          <h1>Olá, vamos estudar?</h1>
          <p>Organize seus estudos e acompanhe seu progresso.</p>
        </section>

        <section className="home-stats">
          <StatCard titulo="Total de sessões" valor={totalSessoes} />
          <StatCard titulo="Concluídas" valor={sessoesConcluidas} />
          <StatCard titulo="Em andamento" valor={sessoesEmAndamento} />
          <StatCard titulo="Não iniciadas" valor={sessoesNaoIniciadas} />
        </section>

        <section className="home__progress">
          <h2>Progresso geral</h2>

          <ProgressBar
            value={progressoGeral}
            label="Sua evolução nos estudos"
          />
        </section>
      </div>
    </main>
  )
}

export default Home
