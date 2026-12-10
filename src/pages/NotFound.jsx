import { useNavigate } from 'react-router-dom'

import Button from '../components/Button'

function NotFound() {
  const navigate = useNavigate()

  function voltarInicio() {
    navigate('/')
  }

  return (
    <main>
      <div className="container">
        <h1>404</h1>

        <p>
          Página não encontrada.
        </p>

        <Button onClick={voltarInicio}>
          Voltar ao início
        </Button>
      </div>
    </main>
  )
}
export default NotFound