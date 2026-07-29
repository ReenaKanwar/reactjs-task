import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Moon, Sun } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const { theme, toggleTheme } = useApp();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/task1', label: 'Task 1' },
    { to: '/task2', label: 'Task 2' },
    { to: '/task3', label: 'Task 3' },
    { to: '/task4', label: 'Task 4' },
    { to: '/task5', label: 'Task 5' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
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
              <span>{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
