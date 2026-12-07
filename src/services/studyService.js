export async function buscarSessoes() {
  const response = await fetch('/data/studies.json')

  if (!response.ok) {
    throw new Error('Falha ao buscar sessões')
  }

  return response.json()
}