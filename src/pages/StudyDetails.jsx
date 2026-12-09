import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import useStudyProgress from '../hooks/useStudyProgress'

import { buscarSessaoPorId } from '../services/studyService'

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
        <p>Carregando sessão...</p>
      </main>
    )
  }

  if (erro) {
    return (
      <main>
        <h1>Ops!</h1>
        <p>{erro}</p>

        <Link to="/sessoes">
          Voltar para sessões
        </Link>
      </main>
    )
  }

  return (
    <main>
      <h1>{sessao.materia}</h1>

      <p>{sessao.descricao}</p>
      <p>Duração: {sessao.duracao} minutos</p>
      <p>Progresso: {sessao.progresso}%</p>

      {erroAcao && (
        <p role="alert">{erroAcao}</p>
      )}

      {mensagemSucesso && (
        <p role="status">{mensagemSucesso}</p>
      )}

      {sessao.progresso < 100 && (
        <button
          onClick={handleConcluirSessao}
          disabled={sessaoEmAtualizacao === sessao.id}
        >
          {sessaoEmAtualizacao === sessao.id
            ? 'Concluindo...'
            : 'Marcar como concluída'}
        </button>
      )}

      <Link to="/sessoes">
        Voltar para sessões
      </Link>
    </main>
  )
}

export default StudyDetails