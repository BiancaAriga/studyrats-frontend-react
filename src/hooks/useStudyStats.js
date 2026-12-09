function useStudyStats(sessoes) {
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

  const somaProgresso = sessoes.reduce(
    (total, sessao) => total + sessao.progresso,
    0
  )

  const progressoGeral = sessoes.length > 0
    ? Math.round(somaProgresso / sessoes.length)
    : 0

  return {
    totalSessoes,
    sessoesConcluidas,
    sessoesEmAndamento,
    sessoesNaoIniciadas,
    progressoGeral
  }
}

export default useStudyStats
