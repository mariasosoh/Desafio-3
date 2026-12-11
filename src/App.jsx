import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </BrowserRouter>
  )
}

<footer> Desenvolvido por Maria Sophia </footer>
export default App
