import { Link } from 'react-router-dom'

function StudyCard({ sessao }) {
  return (
    <article>
      <h2>{sessao.materia}</h2>
      <p>{sessao.descricao}</p>
      <p>Duração: {sessao.duracao} minutos</p>
      <p>Progresso: {sessao.progresso}%</p>

      <Link to={`/sessoes/${sessao.id}`}>
        Ver detalhes
      </Link>
    </article>
  )
}

export default StudyCard