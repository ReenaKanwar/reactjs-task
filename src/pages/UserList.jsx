import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, RefreshCw, User, X, AlertCircle } from 'lucide-react';
import './UserList.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users';

const SAMPLE_USERS = [
  { _id: '1', firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', loginId: 'johndoe', mobile: '9876543210', address: '123 Main St, Tech City' },
  { _id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', loginId: 'janesmith', mobile: '9876543211', address: '456 Oak Ave, Innovation Hub' },
  { _id: '3', firstName: 'Alex', lastName: 'Johnson', email: 'alex.j@example.com', loginId: 'alexj', mobile: '9876543212', address: '789 Pine Rd, Metro City' },
  { _id: '4', firstName: 'Sarah', lastName: 'Williams', email: 'sarah.w@example.com', loginId: 'sarahw', mobile: '9876543213', address: '321 Maple Dr, Cyber Village' },
  { _id: '5', firstName: 'Michael', lastName: 'Brown', email: 'michael.b@example.com', loginId: 'mbrown', mobile: '9876543214', address: '654 Elm St, Silicon Valley' },
];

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
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setUsers(data.data);
      } else if (Array.isArray(data)) {
        setUsers(data);
      } else {
        throw new Error(data.message || 'Invalid server response');
      }
    } catch (err) {
      setError(`Server connection error (${err.message}). Make sure Node.js server is running on port 5000.`);
      // Provide fallback demo users so UI is never broken
      setUsers(SAMPLE_USERS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    let list = [...users];
    const q = search.trim().toLowerCase();
    
    if (q) {
      list = list.filter(u => {
        const fullName = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
        const email = (u.email || '').toLowerCase();
        const loginId = (u.loginId || '').toLowerCase();
        const mobile = (u.mobile || '').toLowerCase();
        const address = (u.address || '').toLowerCase();
        return fullName.includes(q) || email.includes(q) || loginId.includes(q) || mobile.includes(q) || address.includes(q);
      });
    }

    list.sort((a, b) => {
      const aVal = (a[sortBy] || '').toString().toLowerCase();
      const bVal = (b[sortBy] || '').toString().toLowerCase();
      return aVal.localeCompare(bVal);
    });

    setFiltered(list);
    setPage(1);
  }, [users, search, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  function getInitials(u) {
    return `${u.firstName?.[0] || ''}${u.lastName?.[0] || ''}`.toUpperCase() || 'U';
  }

  if (loading) {
    return (
      <div className="list-page">
        <div className="list-loading">
          <div className="spinner"></div>
          <p>Loading users from API...</p>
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
          <RefreshCw size={16} /> Refresh API
        </button>
      </div>

      {error && (
        <div className="list-error" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="list-controls">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search users in real-time by name, email, ID or address..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search-btn" onClick={() => setSearch('')} title="Clear search">
              <X size={14} />
            </button>
          )}
        </div>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
          <option value="firstName">Sort: First Name</option>
          <option value="lastName">Sort: Last Name</option>
          <option value="email">Sort: Email</option>
          <option value="loginId">Sort: Login ID</option>
        </select>
      </div>

      {paginated.length === 0 ? (
        <div className="list-empty">
          <User size={48} />
          <p>{search ? `No records found matching "${search}"` : 'No users available'}</p>
          {search && (
            <button className="refresh-btn" onClick={() => setSearch('')} style={{ marginTop: '12px' }}>
              Clear Search Filter
            </button>
          )}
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
                  <p className="user-id">ID: {user.loginId || user._id}</p>
                </div>
                <Link to={`/users/${user._id}`} className="view-btn">
                  <Eye size={14} /> View Details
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
