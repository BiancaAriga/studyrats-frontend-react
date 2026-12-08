export async function buscarSessoes() {
  const response = await fetch('/data/studies.json')

  if (!response.ok) {
    throw new Error('Falha ao buscar sessões')
  }

  return response.json()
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