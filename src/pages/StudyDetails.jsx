import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'


import { buscarSessaoPorId } from '../services/studyService'

function StudyDetails() {
  const { id } = useParams()

  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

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

      <Link to="/sessoes">
        Voltar para sessões
      </Link>
    </main>
  )
}

export default StudyDetails