import { useEffect, useState } from 'react'

import Button from '../components/Button'
import SearchBar from '../components/SearchBar'
import StatCard from '../components/StatCard'
import StatusMessage from '../components/StatusMessage'
import StudyCard from '../components/StudyCard'

import useStudyProgress from '../hooks/useStudyProgress'
import useStudyStats from '../hooks/useStudyStats'
import { buscarSessoes } from '../services/studyService'

import './Studies.css'

function Studies() {
  const [sessoes, setSessoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  
  const [busca, setBusca] = useState('')
  const [filtroProgresso, setFiltroProgresso] = useState('todas')

  const {
    concluirSessao,
    erroAcao,
    mensagemSucesso,
    sessaoEmAtualizacao
  } = useStudyProgress()

  const {
    totalSessoes,
    sessoesConcluidas,
    sessoesEmAndamento,
    sessoesNaoIniciadas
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

  async function handleConcluirSessao(id) {
    const sessaoAtualizada = await concluirSessao(id)

    if (sessaoAtualizada) {
      setSessoes((sessoesAtuais) =>
        sessoesAtuais.map((sessao) =>
          sessao.id === sessaoAtualizada.id
            ? sessaoAtualizada
            : sessao
        )
      )
    }
  }
  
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

  const sessoesFiltradas = sessoes.filter((sessao) => {
    const correspondeBusca = sessao.materia
      .toLowerCase()
      .includes(busca.trim().toLowerCase())

    const correspondeProgresso =
      filtroProgresso === 'todas' ||
      (filtroProgresso === 'concluidas' && sessao.progresso === 100) ||
      (filtroProgresso === 'andamento' &&
        sessao.progresso > 0 &&
        sessao.progresso < 100) ||
      (filtroProgresso === 'nao-iniciadas' && sessao.progresso === 0)

    return correspondeBusca && correspondeProgresso
  })

  return (
    <main>
      <div className="container">
        <h1>Sessões de estudo</h1>
        {erroAcao && (
          <StatusMessage type="error" message={erroAcao} />
        )}

        {mensagemSucesso && (
          <StatusMessage type="success" message={mensagemSucesso} />
        )}

        <div className="studies-stats">
          <StatCard
            titulo="Total de sessões"
            valor={totalSessoes}
          />

          <StatCard
            titulo="Concluídas"
            valor={sessoesConcluidas}
          />

          <StatCard
            titulo="Em andamento"
            valor={sessoesEmAndamento}
          />

          <StatCard
            titulo="Não iniciadas"
            valor={sessoesNaoIniciadas}
          />
        </div>

        <SearchBar
          value={busca}
          onChange={(event) => setBusca(event.target.value)}
        />

        <div className="progress-filter">
          <label htmlFor="progress-filter">
            Filtrar por progresso
          </label>

          <select
            id="progress-filter"
            value={filtroProgresso}
            onChange={(event) => setFiltroProgresso(event.target.value)}
          >
            <option value="todas">Todas as sessões</option>
            <option value="andamento">Em andamento</option>
            <option value="concluidas">Concluídas</option>
            <option value="nao-iniciadas">Não iniciadas</option>
          </select>
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            setBusca('')
            setFiltroProgresso('todas')
          }}
        >
          Limpar filtros
        </Button>

        {sessoesFiltradas.length === 0 ? (
          <StatusMessage
            type="empty"
            message="Nenhuma sessão encontrada para essa busca."
          />
        ) : (
          <div className="studies-grid">
            {sessoesFiltradas.map((sessao) => (
              <StudyCard
                key={sessao.id}
                sessao={sessao}
                onConcluir={handleConcluirSessao}
                sessaoEmAtualizacao={sessaoEmAtualizacao}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default Studies