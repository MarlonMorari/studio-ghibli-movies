import { Filmes } from './components/ListaFilmes'
import { Routes, Route } from 'react-router-dom'
import { FilmeIndividual } from './components/FilmeIndividual/index'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Filmes />} />
        <Route path="/filmes/:id" element={<FilmeIndividual />} />
      </Routes>
    </>
  )
}

export default App
