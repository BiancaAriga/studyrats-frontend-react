import { useEffect, useState } from 'react'
import {
  buscarSessoes,
  atualizarProgressoSessao
} from '../services/studyService'
import StudyCard from '../components/StudyCard'
import StatusMessage from '../components/StatusMessage'
import SearchBar from '../components/SearchBar'
import './Studies.css'
import Button from '../components/Button'
import StatCard from '../components/StatCard'

function Studies() {
  const [sessoes, setSessoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  
  const [busca, setBusca] = useState('')
  const [filtroProgresso, setFiltroProgresso] = useState('todas')

  const [mensagemSucesso, setMensagemSucesso] = useState('')
  const [erroAcao, setErroAcao] = useState('')

  async function handleConcluirSessao(id) {
    try {
      setMensagemSucesso('')
      setErroAcao('')

      const sessaoAtualizada = await atualizarProgressoSessao(id, 100)

      setSessoes((sessoesAtuais) =>
        sessoesAtuais.map((sessao) =>
          sessao.id === id ? sessaoAtualizada : sessao
        )
      )

      setMensagemSucesso('Sessão concluída com sucesso!')
    } catch (error) {
      setErroAcao(error.message)
    }
  }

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

  const totalSessoes = sessoes.length

  const sessoesConcluidas = sessoes.filter(
    (sessao) => sessao.progresso === 100
  ).length

  const sessoesEmAndamento = sessoes.filter(
    (sessao) => sessao.progresso > 0 && sessao.progresso < 100
  ).length

  const sessoesNaoIniciadas = sessoes.filter(
    (sessao) => sessao.progresso === 0
  ).length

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
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default Studies