import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { Moon, Sun, Users, Home, CheckSquare, Zap, Activity, UserPlus, LayoutDashboard, ListTodo, LogIn, LogOut } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const { theme, toggleTheme } = useApp();
  const { isAuthenticated, logout, user } = useAuth();

  const links = [
    { to: '/', label: 'Home', icon: <Home size={16} /> },
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { to: '/register', label: 'Register', icon: <UserPlus size={16} /> },
    { to: '/users', label: 'Users', icon: <Users size={16} /> },
    { to: '/customers', label: 'Customers', icon: <Activity size={16} /> },
    { to: '/task-lists', label: 'Task Lists', icon: <ListTodo size={16} /> },
    { to: '/todos', label: 'Todos', icon: <CheckSquare size={16} /> },
    { to: '/counter', label: 'Counter', icon: <Zap size={16} /> },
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

      <div className="nav-right">
        {isAuthenticated ? (
          <button className="nav-auth-btn logout" onClick={logout} title={`Logged in as ${user?.name}. Click to logout`}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        ) : (
          <NavLink to="/login" className={({ isActive }) => `nav-auth-btn login ${isActive ? 'active' : ''}`}>
            <LogIn size={15} />
            <span>Login</span>
          </NavLink>
        )}

        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
