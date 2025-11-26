import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Topics from './pages/Topics'
import Generator from './pages/Generator'
import Statistics from './pages/Statistics'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="nav">
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
        Главная
      </Link>
      <Link to="/topics" className={location.pathname === '/topics' ? 'active' : ''}>
        Темы
      </Link>
      <Link to="/statistics" className={location.pathname === '/statistics' ? 'active' : ''}>
        Статистика
      </Link>
    </nav>
  )
}

function App() {
  return (
    <Router>
      <div className="container">
        <div className="header">
          <h1>AI Study Helper - Базовая версия</h1>
        </div>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/generate/:topicId" element={<Generator />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

