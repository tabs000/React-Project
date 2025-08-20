import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Stethoscope, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isAuthenticated, logout } = useAuth()
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }
 
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])

  return (
    <header className="header">
      <div className="container">
        <div className="nav-brand">
          <Stethoscope className="logo-icon" />
          <span className="brand-text">MediCare</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          {!isAuthenticated ? (
            <>
              <Link to="/" className="nav-link" title="Home"> 
                Home
              </Link>
              <Link to="/login" className="nav-link" title="Login"> 
                Login
              </Link>
              <Link to="/register" className="nav-link" title="Register"> 
                Register
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} 
                title="Home"
              > 
                Home
              </Link>
              <Link 
                to="/dashboard" 
                className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`} 
                title="Dashboard"
              > 
                Dashboard
              </Link>
              <Link 
                to="/appointments" 
                className={`nav-link ${location.pathname === '/appointments' ? 'active' : ''}`} 
                title="Appointments"
              > 
                Appointments
              </Link>
              <Link 
                to="/prescriptions" 
                className={`nav-link ${location.pathname === '/prescriptions' ? 'active' : ''}`}
                title="Prescriptions"
              > 
                Prescriptions
              </Link>
              <Link 
                to="/book" 
                className={`nav-link ${location.pathname === '/book' ? 'active' : ''}`}
                title="Book Appointment"
              > 
                Book Appointment
              </Link>
            </>
          )}
        </nav>
        
        {isAuthenticated && (
          <button 
            onClick={logout} 
            className="logout-btn"
            title="Logout"
          >
            <LogOut size={18} />
            <span className="logout-text">Logout</span>
          </button>
        )}
        
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

export default Header
