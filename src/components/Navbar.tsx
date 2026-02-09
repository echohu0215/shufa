import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import logo from '../assets/logo.svg'
import './Navbar.css'

const menuItems = [
  { path: '/', label: '首页' },
  { path: '/basics', label: '基础常识' },
  { path: '/gallery', label: '作品欣赏' },
  { path: '/masters', label: '书法名家' },
  { path: '/practice', label: '书法练习' },
]

export default function Navbar() {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const prevPath = useRef(location.pathname)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (prevPath.current !== location.pathname) {
      setIsDrawerOpen(false) // eslint-disable-line react-hooks/set-state-in-effect
      prevPath.current = location.pathname
    }
  }, [location.pathname])

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen)
  }

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-brand">
          <Link to="/">
            <img src={logo} alt="墨韵书法 Logo" className="navbar-logo" />
          </Link>
        </div>
        <ul className="navbar-menu">
          {menuItems.map(item => (
            <li key={item.path} className={location.pathname === item.path ? 'active' : ''}>
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <button className="menu-toggle" onClick={toggleDrawer} aria-label="菜单">
          <span className={`hamburger ${isDrawerOpen ? 'active' : ''}`}></span>
        </button>
      </nav>
      <div className={`drawer-overlay ${isDrawerOpen ? 'open' : ''}`} />
      <div className={`drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <span className="drawer-title">菜单</span>
          <button className="drawer-close" onClick={toggleDrawer} aria-label="关闭">×</button>
        </div>
        <ul className="drawer-menu">
          {menuItems.map(item => (
            <li key={item.path} className={location.pathname === item.path ? 'active' : ''}>
              <Link to={item.path} onClick={toggleDrawer}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}