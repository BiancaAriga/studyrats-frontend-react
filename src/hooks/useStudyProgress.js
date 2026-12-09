import { useState } from 'react'
import { atualizarProgressoSessao } from '../services/studyService'

function useStudyProgress() {
  const [erroAcao, setErroAcao] = useState('')
  const [mensagemSucesso, setMensagemSucesso] = useState('')
  const [sessaoEmAtualizacao, setSessaoEmAtualizacao] = useState(null)

  async function concluirSessao(id) {
    if (sessaoEmAtualizacao !== null) return null

    try {
        setSessaoEmAtualizacao(id)
        setErroAcao('')
        setMensagemSucesso('')

        const sessaoAtualizada = await atualizarProgressoSessao(id, 100)

        setMensagemSucesso(
        `Sessão de ${sessaoAtualizada.materia} concluída com sucesso!`
        )

        return sessaoAtualizada
    } catch (error) {
        setErroAcao(error.message)
        return null
    } finally {
        setSessaoEmAtualizacao(null)
    }
  }

  return {
    concluirSessao,
    erroAcao,
    mensagemSucesso,
    sessaoEmAtualizacao,
  }
}

export default useStudyProgress