import { Link } from 'react-router-dom'
import './StudyCard.css'
import Button from './Button'

function StudyCard({ sessao, onConcluir, sessaoEmAtualizacao }) {
  let status = ''

  if (sessao.progresso === 100) {
    status = 'Concluída'
  } else if (sessao.progresso === 0) {
    status = 'Não iniciada'
  } else {
    status = 'Em andamento'
  }

  const concluindo = sessaoEmAtualizacao === sessao.id

  return (
    <article className="study-card">
      <span
        className={`study-card__status study-card__status--${status
          .toLowerCase()
          .replace(' ', '-')}`}
      >
        {status}
      </span>

      <h2>{sessao.materia}</h2>
      <p>{sessao.descricao}</p>
      <p>Duração: {sessao.duracao} minutos</p>

      <div className="study-card__progress">
        <div className="study-card__progress-header">
          <span>Progresso</span>
          <strong>{sessao.progresso}%</strong>
        </div>

        <progress
          className="study-card__progress-bar"
          value={sessao.progresso}
          max="100"
          aria-label={`Progresso em ${sessao.materia}`}
        />
      </div>

      {sessao.progresso < 100 && (
        <Button
          onClick={() => onConcluir(sessao.id)}
          disabled={concluindo}
        >
          {concluindo ? 'Concluindo...' : 'Marcar como concluída'}
        </Button>
      )}

      <Link to={`/sessoes/${sessao.id}`}>
        Ver detalhes
      </Link>
    </article>
  )
}

export default StudyCard