import { useSocket } from '../hooks/useSocket';
import { Wifi, WifiOff, Users, Activity } from 'lucide-react';
import './LiveUsers.css';

const SERVER_URL = 'http://localhost:5000';

function LiveUsers() {
  const { isConnected, liveUsers, activityLog } = useSocket(SERVER_URL);

  return (
    <div className="live-page">
      <div className="live-header">
        <div>
          <h1>Live Dashboard</h1>
          <p>Real-time user activity via Socket.IO</p>
        </div>
        <div className={`conn-badge ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? <Wifi size={15} /> : <WifiOff size={15} />}
          {isConnected ? 'Connected' : 'Disconnected'}
        </div>
      </div>

      <div className="live-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div>
            <p className="stat-num">{liveUsers.length}</p>
            <p className="stat-label">Online Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon activity-icon">
            <Activity size={24} />
          </div>
          <div>
            <p className="stat-num">{activityLog.length}</p>
            <p className="stat-label">Activity Events</p>
          </div>
        </div>
      </div>

      <div className="live-grid">
        <div className="live-panel">
          <h2 className="panel-title">
            <span className="online-dot"></span>
            Live Users ({liveUsers.length})
          </h2>
          <div className="users-list">
            {liveUsers.length === 0 ? (
              <p className="empty-msg">No users online</p>
            ) : (
              liveUsers.map(user => (
                <div className="live-user" key={user.id}>
                  <div className="live-avatar">{user.name[0]}</div>
                  <div>
                    <p className="live-name">{user.name}</p>
                    <p className="live-email">{user.email}</p>
                  </div>
                  <div className="status-dot"></div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="live-panel">
          <h2 className="panel-title">Activity Log</h2>
          <div className="activity-log">
            {activityLog.length === 0 ? (
              <p className="empty-msg">Waiting for activity...</p>
            ) : (
              activityLog.map(log => (
                <div className={`log-entry log-${log.type}`} key={log.id}>
                  <span className="log-time">{log.time}</span>
                  <span className="log-msg">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveUsers;
