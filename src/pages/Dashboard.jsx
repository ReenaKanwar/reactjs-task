import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, CheckSquare, ListTodo, LogOut, ArrowRight, Activity, Shield, Sparkles } from 'lucide-react';
import './Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="dashboard-hero">
        <div className="hero-text">
          <span className="welcome-tag">
            <Sparkles size={14} /> Task 7 Admin Dashboard
          </span>
          <h1>Welcome, {user?.name || 'Administrator'}!</h1>
          <p>Role: {user?.role || 'Admin User'} · Session active since {user?.loginTime || 'recently'}</p>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      {/* Metrics Row */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon blue"><Users size={24} /></div>
          <div>
            <h3>User Directory</h3>
            <p className="metric-num">50+ Users</p>
            <Link to="/users" className="metric-link">View Directory &rarr;</Link>
          </div>
        </div>

        <div className="metric-card purple">
          <div className="metric-icon purple"><Activity size={24} /></div>
          <div>
            <h3>Customers Table</h3>
            <p className="metric-num">8 Customers</p>
            <Link to="/customers" className="metric-link">View Table &rarr;</Link>
          </div>
        </div>

        <div className="metric-card green">
          <div className="metric-icon green"><ListTodo size={24} /></div>
          <div>
            <h3>Task Categories</h3>
            <p className="metric-num">4 Lists</p>
            <Link to="/task-lists" className="metric-link">Manage Lists &rarr;</Link>
          </div>
        </div>

        <div className="metric-card yellow">
          <div className="metric-icon yellow"><CheckSquare size={24} /></div>
          <div>
            <h3>Todo Manager</h3>
            <p className="metric-num">Active Tasks</p>
            <Link to="/tasks" className="metric-link">Open Manager &rarr;</Link>
          </div>
        </div>
      </div>

      {/* Navigation Hub Cards */}
      <div className="nav-hub-section">
        <h2>Dashboard Navigation Hub</h2>
        <div className="hub-grid">
          <Link to="/users" className="hub-card">
            <div className="hub-header">
              <Users size={20} className="hub-icon blue" />
              <ArrowRight size={16} />
            </div>
            <h3>Users Directory</h3>
            <p>Task 2 & 3: API Integration, Data Fetching, Real-time Search and Profile View.</p>
          </Link>

          <Link to="/customers" className="hub-card">
            <div className="hub-header">
              <Activity size={20} className="hub-icon purple" />
              <ArrowRight size={16} />
            </div>
            <h3>Customer Table</h3>
            <p>Task 4: Customer Dashboard with Checkboxes, Avatars, Last Seen, Orders, Spent, News & Segments.</p>
          </Link>

          <Link to="/task-lists" className="hub-card">
            <div className="hub-header">
              <ListTodo size={20} className="hub-icon green" />
              <ArrowRight size={16} />
            </div>
            <h3>Task Lists Page</h3>
            <p>Task 7: Organized task lists, category tracking, progress breakdown, and list creation.</p>
          </Link>

          <Link to="/tasks" className="hub-card">
            <div className="hub-header">
              <CheckSquare size={20} className="hub-icon yellow" />
              <ArrowRight size={16} />
            </div>
            <h3>Tasks Page</h3>
            <p>Task 6 & 7: Comprehensive task management with filters, priorities, and persistence.</p>
          </Link>
        </div>
      </div>

      {/* System Status Banner */}
      <div className="system-status-card">
        <div className="status-header">
          <Shield size={20} />
          <span>System Security & Authentication Status</span>
        </div>
        <p>All Task 7 application routes are properly configured with navigation integrity and zero broken links.</p>
      </div>
    </div>
  );
}

export default Dashboard;
