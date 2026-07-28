import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, RefreshCw, User } from 'lucide-react';
import './UserList.css';

const API = 'http://localhost:5000/api/users';

function UserList() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('firstName');
  const [page, setPage] = useState(1);
  const perPage = 8;

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API);
      const data = await res.json();
      if (data.success) {
        setUsers(data.data);
      } else {
        setError('Failed to load users');
      }
    } catch {
      setError('Cannot connect to server. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    let list = [...users];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(u =>
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.loginId?.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      const aVal = a[sortBy] || '';
      const bVal = b[sortBy] || '';
      return aVal.localeCompare(bVal);
    });
    setFiltered(list);
    setPage(1);
  }, [users, search, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  function getInitials(u) {
    return `${u.firstName?.[0] || ''}${u.lastName?.[0] || ''}`.toUpperCase();
  }

  if (loading) {
    return (
      <div className="list-page">
        <div className="list-loading">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-page">
      <div className="list-header">
        <div>
          <h1>User Directory</h1>
          <p>{filtered.length} user{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        <button className="refresh-btn" onClick={loadUsers}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && (
        <div className="list-error">
          <p>{error}</p>
        </div>
      )}

      <div className="list-controls">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by name, email or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
          <option value="firstName">Sort: First Name</option>
          <option value="lastName">Sort: Last Name</option>
          <option value="email">Sort: Email</option>
        </select>
      </div>

      {paginated.length === 0 ? (
        <div className="list-empty">
          <User size={48} />
          <p>{error ? 'Unable to load data' : 'No users found'}</p>
        </div>
      ) : (
        <>
          <div className="user-grid">
            {paginated.map(user => (
              <div className="user-card" key={user._id}>
                <div className="user-avatar">{getInitials(user)}</div>
                <div className="user-info">
                  <h3>{user.firstName} {user.lastName}</h3>
                  <p className="user-email">{user.email}</p>
                  <p className="user-id">ID: {user.loginId}</p>
                </div>
                <Link to={`/users/${user._id}`} className="view-btn">
                  <Eye size={14} /> View
                </Link>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                Prev
              </button>
              <span>Page {page} of {totalPages}</span>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default UserList;
