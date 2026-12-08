import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const location = useLocation()

  return (
    <header>
      <nav>
        <Link to="/"
          className={location.pathname === '/' ? 'ativo' : ''}>
            Início
        </Link>

        <Link to="/sessoes"
          className={location.pathname.startsWith('/sessoes') ? 'ativo' : ''}>
          Sessões
        </Link>
      </nav>
    </header>
  )
}

export default Header