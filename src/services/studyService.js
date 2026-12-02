export async function buscarSessoes() {
  const response = await fetch('/src/data/studies.json')

  if (!response.ok) {
    throw new Error('Falha ao buscar sessões')
  }

  return response.json()
}