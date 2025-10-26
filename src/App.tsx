import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import './styles/animations.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </HashRouter>
  )
}

export default App
