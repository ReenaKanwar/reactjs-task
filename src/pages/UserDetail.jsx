import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Key } from 'lucide-react';
import './UserDetail.css';

const API = 'http://localhost:5000/api/users';

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.data);
        else setError(data.message || 'User not found');
      })
      .catch(() => setError('Cannot connect to server'))
      .finally(() => setLoading(false));
  }, [id]);

  function getInitials(u) {
    return `${u.firstName?.[0] || ''}${u.lastName?.[0] || ''}`.toUpperCase();
  }

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-loading">
          <div className="spinner"></div>
          <p>Loading user...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="detail-page">
        <div className="detail-error">
          <p>{error || 'User not found'}</p>
          <Link to="/users" className="back-link"><ArrowLeft size={16} /> Back to Users</Link>
        </div>
      </div>
    );
  }

  const tabs = ['overview', 'contact', 'location'];

  return (
    <div className="detail-page">
      <Link to="/users" className="back-link">
        <ArrowLeft size={16} /> Back to Users
      </Link>

      <div className="detail-card">
        <div className="detail-hero">
          <div className="detail-avatar">{getInitials(user)}</div>
          <div className="detail-name">
            <h1>{user.firstName} {user.lastName}</h1>
            <span className="detail-badge">Active</span>
          </div>
        </div>

        <div className="detail-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="detail-content">
          {activeTab === 'overview' && (
            <div className="detail-grid">
              <InfoItem icon={<Key size={16} />} label="Login ID" value={user.loginId} />
              <InfoItem icon={<Mail size={16} />} label="Email" value={user.email} />
              <InfoItem icon={<Phone size={16} />} label="Mobile" value={user.mobile} />
              <InfoItem icon={<MapPin size={16} />} label="Address" value={user.address} />
            </div>
          )}
          {activeTab === 'contact' && (
            <div className="detail-grid">
              <InfoItem icon={<Mail size={16} />} label="Email Address" value={user.email} />
              <InfoItem icon={<Phone size={16} />} label="Phone Number" value={user.mobile} />
              <InfoItem icon={<Key size={16} />} label="Login ID" value={user.loginId} />
            </div>
          )}
          {activeTab === 'location' && (
            <div className="detail-grid">
              <InfoItem icon={<MapPin size={16} />} label="Full Address" value={user.address || 'Not provided'} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="info-item">
      <div className="info-icon">{icon}</div>
      <div>
        <p className="info-label">{label}</p>
        <p className="info-value">{value || '—'}</p>
      </div>
    </div>
  );
}

export default UserDetail;
