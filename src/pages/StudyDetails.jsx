import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import Button from '../components/Button'
import StatusMessage from '../components/StatusMessage'
import ProgressBar from '../components/ProgressBar'

import useStudyProgress from '../hooks/useStudyProgress'
import { buscarSessaoPorId } from '../services/studyService'
import { obterStatusSessao } from '../utils/studyUtils'

function StudyDetails() {
  const { id } = useParams()

  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const {
    concluirSessao,
    erroAcao,
    mensagemSucesso,
    sessaoEmAtualizacao
  } = useStudyProgress()

  useEffect(() => {
    async function carregarSessao() {
      setCarregando(true)
      setErro('')
      setSessao(null)

      try {
        const dados = await buscarSessaoPorId(id)
        setSessao(dados)
      } catch (error) {
        setErro(error.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarSessao()
  }, [id])

  async function handleConcluirSessao() {
    const sessaoAtualizada = await concluirSessao(sessao.id)

    if (sessaoAtualizada) {
      setSessao(sessaoAtualizada)
    }
  }

  if (carregando) {
    return (
      <main>
        <StatusMessage
          type="loading"
          message="Carregando sessão..."
        />
      </main>
    )
  }

  if (erro) {
    return (
      <main>
        <h1>Ops!</h1>
        <StatusMessage type="error" message={erro} />

        <Link to="/sessoes">
          Voltar para sessões
        </Link>
      </main>
    )
  }
  
  const status = obterStatusSessao(sessao.progresso)

  return (
    <main>
      <div className="container">
        <h1>{sessao.materia}</h1>

        <p>{sessao.descricao}</p>

        <p>Duração: {sessao.duracao} minutos</p>

        <p>Status: {status}</p>

        <ProgressBar
          value={sessao.progresso}
          label={`Progresso em ${sessao.materia}`}
        />

        {erroAcao && (
          <StatusMessage type="error" message={erroAcao} />
        )}

        {mensagemSucesso && (
          <StatusMessage type="success" message={mensagemSucesso} />
        )}

        {sessao.progresso < 100 && (
          <Button
            onClick={handleConcluirSessao}
            disabled={sessaoEmAtualizacao === sessao.id}
          >
            {sessaoEmAtualizacao === sessao.id
              ? 'Concluindo...'
              : 'Marcar como concluída'}
          </Button>
        )}

        <Link to="/sessoes">
          Voltar para sessões
        </Link>
      </div>
    </main>
  )
}

export default StudyDetails