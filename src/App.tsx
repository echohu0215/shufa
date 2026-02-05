import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import ArtworkDetail from './pages/ArtworkDetail'
import Masters from './pages/Masters'
import Practice from './pages/Practice'
import Basics from './pages/Basics'
import ScriptDetail from './pages/ScriptDetail'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:id" element={<ArtworkDetail />} />
            <Route path="/masters" element={<Masters />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/basics" element={<Basics />} />
            <Route path="/script/:id" element={<ScriptDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
