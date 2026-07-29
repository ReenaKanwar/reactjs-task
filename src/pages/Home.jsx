import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserPlus, Users, Activity, Zap, CheckSquare, Moon, Sun, LayoutDashboard } from 'lucide-react';
import './Home.css';

const tasks = [
  {
    num: 1,
    title: 'User Registration',
    desc: 'Form with full validation — name, email, mobile, address, login credentials.',
    to: '/register',
    icon: <UserPlus size={22} />,
    color: 'blue',
  },
  {
    num: 2,
    title: 'User Directory (API)',
    desc: 'Fetch all users with API integration, error handling, sort, and pagination.',
    to: '/users',
    icon: <Users size={22} />,
    color: 'purple',
  },
  {
    num: 3,
    title: 'Real-Time Search & Detail',
    desc: 'Instant case-insensitive search filtering across all user fields & profile tabs.',
    to: '/users',
    icon: <Users size={22} />,
    color: 'indigo',
  },
  {
    num: 4,
    title: 'Customer Dashboard Table',
    desc: 'Table with avatars, checkboxes, last seen, orders, spent, news & segments.',
    to: '/customers',
    icon: <Activity size={22} />,
    color: 'green',
  },
  {
    num: 5,
    title: 'Counter & Custom Hooks',
    desc: 'Interactive counter with step control, auto-play, and history log.',
    to: '/counter',
    icon: <Zap size={22} />,
    color: 'yellow',
  },
  {
    num: 6,
    title: 'Todo Task Manager',
    desc: 'Full CRUD todos with categories, priorities, and localStorage persistence.',
    to: '/todos',
    icon: <CheckSquare size={22} />,
    color: 'red',
  },
  {
    num: 7,
    title: 'Auth Flow & Dashboard',
    desc: 'Login portal, auth protection, dashboard overview, and task lists navigation.',
    to: '/dashboard',
    icon: <LayoutDashboard size={22} />,
    color: 'pink',
  },
];

function Home() {
  const { theme, toggleTheme } = useApp();

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>React Tasks <span>⚛</span></h1>
        <p>A complete React practice project covering all assignment tasks</p>
        <div className="hero-actions">
          <Link to="/dashboard" className="hero-btn primary">Open Admin Dashboard</Link>
          <button className="hero-btn secondary" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>

      <div className="tasks-grid">
        {tasks.map(task => (
          <Link to={task.to} className={`task-card task-${task.color}`} key={task.num}>
            <div className="task-num">Task {task.num}</div>
            <div className={`task-icon-wrap icon-${task.color}`}>{task.icon}</div>
            <h3>{task.title}</h3>
            <p>{task.desc}</p>
          </Link>
        ))}
      </div>

      <div className="home-footer">
        <p>Built with React + Vite · React Router v7 · Socket.IO · CSS Variables</p>
      </div>
    </div>
  );
}

export default Home;
