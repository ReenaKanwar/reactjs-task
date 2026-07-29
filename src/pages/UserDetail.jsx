import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Key, UserCheck } from 'lucide-react';
import './UserDetail.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users';

const SAMPLE_MAP = {
  '1': { _id: '1', firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', loginId: 'johndoe', mobile: '9876543210', address: '123 Main St, Tech City' },
  '2': { _id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', loginId: 'janesmith', mobile: '9876543211', address: '456 Oak Ave, Innovation Hub' },
  '3': { _id: '3', firstName: 'Alex', lastName: 'Johnson', email: 'alex.j@example.com', loginId: 'alexj', mobile: '9876543212', address: '789 Pine Rd, Metro City' },
  '4': { _id: '4', firstName: 'Sarah', lastName: 'Williams', email: 'sarah.w@example.com', loginId: 'sarahw', mobile: '9876543213', address: '321 Maple Dr, Cyber Village' },
  '5': { _id: '5', firstName: 'Michael', lastName: 'Brown', email: 'michael.b@example.com', loginId: 'mbrown', mobile: '9876543214', address: '654 Elm St, Silicon Valley' },
};

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    fetch(`${API_BASE}/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setUser(data.data);
        } else if (SAMPLE_MAP[id]) {
          setUser(SAMPLE_MAP[id]);
        } else {
          setError(data.message || 'User not found');
        }
      })
      .catch(() => {
        if (SAMPLE_MAP[id]) {
          setUser(SAMPLE_MAP[id]);
        } else {
          setError('Cannot connect to server');
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  function getInitials(u) {
    return `${u.firstName?.[0] || ''}${u.lastName?.[0] || ''}`.toUpperCase() || 'U';
  }

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-loading">
          <div className="spinner"></div>
          <p>Loading user details...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="detail-page">
        <div className="detail-error">
          <p>{error || 'User details not found'}</p>
          <Link to="/users" className="back-link"><ArrowLeft size={16} /> Back to User Directory</Link>
        </div>
      </div>
    );
  }

  const tabs = ['overview', 'contact', 'location'];

  return (
    <div className="detail-page">
      <Link to="/users" className="back-link">
        <ArrowLeft size={16} /> Back to User Directory
      </Link>

      <div className="detail-card">
        <div className="detail-hero">
          <div className="detail-avatar">{getInitials(user)}</div>
          <div className="detail-name">
            <h1>{user.firstName} {user.lastName}</h1>
            <span className="detail-badge"><UserCheck size={14} /> Active</span>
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
              <InfoItem icon={<Key size={16} />} label="Login ID" value={user.loginId || user._id} />
              <InfoItem icon={<Mail size={16} />} label="Email" value={user.email} />
              <InfoItem icon={<Phone size={16} />} label="Mobile" value={user.mobile} />
              <InfoItem icon={<MapPin size={16} />} label="Address" value={user.address} />
            </div>
          )}
          {activeTab === 'contact' && (
            <div className="detail-grid">
              <InfoItem icon={<Mail size={16} />} label="Email Address" value={user.email} />
              <InfoItem icon={<Phone size={16} />} label="Phone Number" value={user.mobile} />
              <InfoItem icon={<Key size={16} />} label="Login ID" value={user.loginId || user._id} />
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
