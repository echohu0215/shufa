import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import logo from '../assets/logo.svg'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-brand">
        <Link to="/">
          <img src={logo} alt="墨韵书法 Logo" className="navbar-logo" />
        </Link>
      </div>
      <ul className="navbar-menu">
        <li className={location.pathname === '/' ? 'active' : ''}>
          <Link to="/">首页</Link>
        </li>
        <li className={location.pathname === '/basics' ? 'active' : ''}>
          <Link to="/basics">基础常识</Link>
        </li>
        <li className={location.pathname === '/gallery' ? 'active' : ''}>
          <Link to="/gallery">作品欣赏</Link>
        </li>
        <li className={location.pathname === '/masters' ? 'active' : ''}>
          <Link to="/masters">书法名家</Link>
        </li>
        <li className={location.pathname === '/practice' ? 'active' : ''}>
          <Link to="/practice">书法练习</Link>
        </li>
      </ul>
    </nav>
  )
}