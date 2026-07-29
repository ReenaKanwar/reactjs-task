import { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import './CustomerTable.css';

// Static JSON Dataset (No API, stored locally)
const CUSTOMER_DATA = [
  {
    id: 1,
    name: 'Reena Sharma',
    avatar: 'RS',
    bgColor: '#3b82f6',
    lastSeen: '2 mins ago',
    orders: 24,
    totalSpent: 3450.00,
    latestPurchase: 'Wireless Headphones',
    news: true,
    segments: ['Collector', 'Regular'],
  },
  {
    id: 2,
    name: 'Priya Verma',
    avatar: 'PV',
    bgColor: '#ec4899',
    lastSeen: '15 mins ago',
    orders: 14,
    totalSpent: 1820.50,
    latestPurchase: 'Ergonomic Office Chair',
    news: true,
    segments: ['Regular', 'Reviewer'],
  },
  {
    id: 3,
    name: 'Rohit Singh',
    avatar: 'RS',
    bgColor: '#10b981',
    lastSeen: '1 hour ago',
    orders: 5,
    totalSpent: 490.00,
    latestPurchase: 'Mechanical RGB Keyboard',
    news: false,
    segments: ['Returns'],
  },
  {
    id: 4,
    name: 'Aman Gupta',
    avatar: 'AG',
    bgColor: '#8b5cf6',
    lastSeen: '3 hours ago',
    orders: 42,
    totalSpent: 5680.00,
    latestPurchase: 'Ultra HD Monitor 27"',
    news: true,
    segments: ['Collector', 'Reviewer'],
  },
  {
    id: 5,
    name: 'Neha Yadav',
    avatar: 'NY',
    bgColor: '#f59e0b',
    lastSeen: 'Yesterday',
    orders: 9,
    totalSpent: 840.25,
    latestPurchase: 'USB-C Multi-Port Hub',
    news: false,
    segments: ['Regular'],
  },
  {
    id: 6,
    name: 'Vikram Mehta',
    avatar: 'VM',
    bgColor: '#06b6d4',
    lastSeen: '2 days ago',
    orders: 19,
    totalSpent: 2150.00,
    latestPurchase: 'Smart Watch Series 7',
    news: true,
    segments: ['Collector'],
  },
  {
    id: 7,
    name: 'Ananya Roy',
    avatar: 'AR',
    bgColor: '#6366f1',
    lastSeen: '3 days ago',
    orders: 3,
    totalSpent: 299.99,
    latestPurchase: 'Bluetooth Speaker',
    news: true,
    segments: ['Returns'],
  },
  {
    id: 8,
    name: 'Saurabh Joshi',
    avatar: 'SJ',
    bgColor: '#14b8a6',
    lastSeen: '5 days ago',
    orders: 31,
    totalSpent: 4120.00,
    latestPurchase: '4K Web Camera',
    news: false,
    segments: ['Regular', 'Reviewer'],
  },
];

function CustomerTable() {
  const [customers] = useState(CUSTOMER_DATA);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('All');
  const [newsFilter, setNewsFilter] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Search, Sort, and Filter logic
  const filteredCustomers = useMemo(() => {
    let list = [...customers];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.latestPurchase.toLowerCase().includes(q) ||
        c.segments.some(s => s.toLowerCase().includes(q))
      );
    }

    if (segmentFilter !== 'All') {
      list = list.filter(c => c.segments.includes(segmentFilter));
    }

    if (newsFilter !== 'All') {
      const isSubscribed = newsFilter === 'Subscribed';
      list = list.filter(c => c.news === isSubscribed);
    }

    list.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }, [customers, search, segmentFilter, newsFilter, sortField, sortOrder]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredCustomers.map(c => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="customer-page">
      <div className="customer-header">
        <div>
          <h1>Task 4 - Customers DataGrid</h1>
          <p>Local Static JSON Dataset with Search, Sort & Filter</p>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="table-controls">
        <div className="search-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by customer name, product, segment..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="table-search"
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch('')}>
              <X size={14} />
            </button>
          )}
        </div>

        <div className="filters-group">
          <div className="filter-select-wrap">
            <Filter size={14} />
            <select
              value={segmentFilter}
              onChange={e => setSegmentFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Segments</option>
              <option value="Regular">Regular</option>
              <option value="Collector">Collector</option>
              <option value="Reviewer">Reviewer</option>
              <option value="Returns">Returns</option>
            </select>
          </div>

          <div className="filter-select-wrap">
            <select
              value={newsFilter}
              onChange={e => setNewsFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All News Status</option>
              <option value="Subscribed">News Subscribed (✓)</option>
              <option value="Unsubscribed">News Unsubscribed (✕)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table Matching Requirements */}
      <div className="table-container">
        <table className="customers-table">
          <thead>
            <tr>
              <th className="th-checkbox">
                <input
                  type="checkbox"
                  checked={filteredCustomers.length > 0 && selectedIds.length === filteredCustomers.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th onClick={() => handleSort('name')} className="sortable">
                Customer <ArrowUpDown size={13} />
              </th>
              <th onClick={() => handleSort('lastSeen')} className="sortable">
                Last Seen <ArrowUpDown size={13} />
              </th>
              <th onClick={() => handleSort('orders')} className="sortable">
                Orders <ArrowUpDown size={13} />
              </th>
              <th onClick={() => handleSort('totalSpent')} className="sortable">
                Total Spent <ArrowUpDown size={13} />
              </th>
              <th>Latest Purchase</th>
              <th>News</th>
              <th>Segments</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-cell">
                  No customer records found matching search or filter criteria.
                </td>
              </tr>
            ) : (
              filteredCustomers.map(c => {
                const isSelected = selectedIds.includes(c.id);
                return (
                  <tr key={c.id} className={isSelected ? 'selected-row' : ''}>
                    <td className="td-checkbox">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectRow(c.id)}
                      />
                    </td>
                    <td className="td-customer">
                      <div className="customer-cell">
                        <div className="customer-avatar" style={{ backgroundColor: c.bgColor }}>
                          {c.avatar}
                        </div>
                        <span className="customer-name">{c.name}</span>
                      </div>
                    </td>
                    <td className="td-lastseen">{c.lastSeen}</td>
                    <td className="td-orders">{c.orders}</td>
                    <td className="td-spent">${c.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="td-purchase">{c.latestPurchase}</td>
                    <td className="td-news">
                      {c.news ? (
                        <span className="news-icon yes" title="Subscribed">✓</span>
                      ) : (
                        <span className="news-icon no" title="Unsubscribed">✕</span>
                      )}
                    </td>
                    <td className="td-segments">
                      <div className="segment-chips">
                        {c.segments.map(seg => (
                          <span key={seg} className={`segment-chip seg-${seg.toLowerCase()}`}>
                            {seg}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>Showing {filteredCustomers.length} of {customers.length} records</span>
      </div>
    </div>
  );
}

export default CustomerTable;
