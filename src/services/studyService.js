const STORAGE_KEY = 'studyrats-sessoes'

export async function buscarSessoes() {
  const response = await fetch('/data/studies.json')

  if (!response.ok) {
    throw new Error('Falha ao buscar sessões')
  }

  const sessoesOriginais = await response.json()

  const sessoesSalvas = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || '[]'
  )

  return sessoesOriginais.map((sessao) => {
    const sessaoSalva = sessoesSalvas.find(
      (item) => item.id === sessao.id
    )

    return sessaoSalva
      ? { ...sessao, progresso: sessaoSalva.progresso }
      : sessao
  })
}

export async function buscarSessaoPorId(id) {
  const sessoes = await buscarSessoes()

  const sessaoEncontrada = sessoes.find(
    (sessao) => sessao.id === Number(id)
  )

  if (!sessaoEncontrada) {
    throw new Error('Sessão não encontrada')
  }

  return sessaoEncontrada
}

export async function atualizarProgressoSessao(id, progresso) {
  const sessoes = await buscarSessoes()

  const sessaoExiste = sessoes.some(
    (sessao) => sessao.id === Number(id)
  )

  if (!sessaoExiste) {
    throw new Error('Sessão não encontrada')
  }

  if (!Number.isFinite(progresso) || progresso < 0 || progresso > 100) {
    throw new Error('Progresso inválido')
  }

  const sessoesAtualizadas = sessoes.map((sessao) =>
    sessao.id === Number(id)
      ? { ...sessao, progresso }
      : sessao
  )

  const dadosParaSalvar = sessoesAtualizadas.map((sessao) => ({
    id: sessao.id,
    progresso: sessao.progresso
  }))

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(dadosParaSalvar)
  )

  return sessoesAtualizadas.find(
    (sessao) => sessao.id === Number(id)
  )
}