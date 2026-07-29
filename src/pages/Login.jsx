import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const res = login(username, password);
    if (res.success) {
      showToast('Logged in successfully!', 'success');
      navigate('/dashboard');
    } else {
      setError(res.message || 'Invalid credentials');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-badge">
            <ShieldCheck size={28} />
          </div>
          <h1>Welcome Back</h1>
          <p>Task 7: Secure Portal & Authentication</p>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Username or Email</label>
            <div className="input-field-wrap">
              <User size={18} className="field-icon" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="input-field-wrap">
              <Lock size={18} className="field-icon" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn">
            <span>Sign In</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="login-demo-hint">
          <p>Demo Login Credentials:</p>
          <code>Username: admin | Password: password123</code>
        </div>
      </div>
    </div>
  );
}

export default Login;
