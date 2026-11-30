import { useParams } from 'react-router-dom'

function StudyDetails() {
  const { id } = useParams()

  return (
    <main>
      <h1>Detalhes da sessão</h1>

      <p>ID da sessão: {id}</p>
    </main>
  )
}

export default StudyDetails