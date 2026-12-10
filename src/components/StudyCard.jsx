import { Link } from 'react-router-dom'
import './StudyCard.css'
import ProgressBar from './ProgressBar'
import Button from './Button'
import { obterStatusSessao } from '../utils/studyUtils'

function StudyCard({ sessao, onConcluir, sessaoEmAtualizacao }) {
  const status = obterStatusSessao(sessao.progresso)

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

      <ProgressBar
        value={sessao.progresso}
        label={`Progresso em ${sessao.materia}`}
      />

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