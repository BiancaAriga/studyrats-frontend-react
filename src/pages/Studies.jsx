import { useEffect, useState } from 'react'

import { buscarSessoes } from '../services/studyService'

function Studies() {
  return (
    <main>
      <h1>Sessões de estudo</h1>

      <p>
        Aqui você poderá visualizar suas sessões de estudo.
      </p>
    </main>
  )
}

export default Studies