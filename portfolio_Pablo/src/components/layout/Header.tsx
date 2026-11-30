import { NavLink } from 'react-router'
import './Layout.css'

function Header() {
  const navItems = [
    { path: '/', label: '// home' },
    { path: '/cv', label: '// cv' },
    { path: '/proyectos', label: '// proyectos' },
    { path: '/contacto', label: '// contacto' },
  ]

  return (
    <header className="site-header">
      <div className="site-bar">
        <NavLink to="/" end className="site-brand">
          PabloEsquinas.<span className="brand-cursor" aria-hidden="true">_</span>
        </NavLink>
        <nav className="site-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
