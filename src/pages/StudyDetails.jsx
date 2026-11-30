import { useParams, useNavigate } from 'react-router-dom'

function StudyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  function voltarParaSessoes() {
    navigate('/sessoes')
  }

  return (
    <main>
      <h1>Detalhes da sessão</h1>

      <p>ID da sessão: {id}</p>
      
      <button onClick={voltarParaSessoes}>
        Voltar para sessões
      </button>
    </main>
  )
}

export default StudyDetails