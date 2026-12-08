import './StatCard.css'

function StatCard({ titulo, valor }) {
  return (
    <article className="stat-card">
      <h2>{titulo}</h2>
      <strong>{valor}</strong>
    </article>
  )
}

export default StatCard