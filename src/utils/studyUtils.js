export function obterStatusSessao(progresso) {
  if (progresso === 100) {
    return 'Concluída'
  }

  if (progresso === 0) {
    return 'Não iniciada'
  }

  return 'Em andamento'
}
