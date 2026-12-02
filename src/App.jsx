import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'

import Header from './components/Header'
import Home from './pages/Home'
import Studies from './pages/Studies'
import StudyDetails from './pages/StudyDetails'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/sessoes" element={<Studies />} />

        <Route path="/sessoes/:id" element={<StudyDetails />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App