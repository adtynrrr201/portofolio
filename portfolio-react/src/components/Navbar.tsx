import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <nav className="site-navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          Aditya
        </NavLink>
        <div className="spacer" />
        <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle navigation">
          <i className={isOpen ? 'bi bi-x-lg' : 'bi bi-list'}></i>
        </button>
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            Projects
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

