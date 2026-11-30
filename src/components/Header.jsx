import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Início</Link>

        <Link to="/sessoes">
          Sessões
        </Link>
      </nav>
    </header>
  )
}

export default Header