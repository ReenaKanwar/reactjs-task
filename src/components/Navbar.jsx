import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Moon, Sun, Users, Home, CheckSquare, Zap, Activity, UserPlus } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const { theme, toggleTheme } = useApp();

  const links = [
    { to: '/', label: 'Home', icon: <Home size={16} /> },
    { to: '/register', label: 'Register', icon: <UserPlus size={16} /> },
    { to: '/users', label: 'Users', icon: <Users size={16} /> },
    { to: '/live', label: 'Live', icon: <Activity size={16} /> },
    { to: '/counter', label: 'Counter', icon: <Zap size={16} /> },
    { to: '/todos', label: 'Todos', icon: <CheckSquare size={16} /> },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">⚛</span>
        <span className="brand-text">React Tasks</span>
      </div>
      <ul className="nav-links">
        {links.map(link => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </nav>
  );
}

export default Navbar;
