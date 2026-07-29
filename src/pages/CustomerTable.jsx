import { useState, useMemo } from 'react';
import { Search, Check, X, Filter, ArrowUpDown, RefreshCw, Users, CreditCard, ShoppingBag } from 'lucide-react';
import './CustomerTable.css';

const SAMPLE_CUSTOMERS = [
  {
    id: 'cust-101',
    name: 'Liam Henderson',
    email: 'liam.h@example.com',
    avatar: 'LH',
    bgColor: '#3b82f6',
    lastSeen: '2 mins ago',
    orders: 28,
    totalSpent: 3450.00,
    latestPurchase: 'Ultra HD Monitor 27"',
    news: true,
    segments: ['VIP', 'Loyal'],
  },
  {
    id: 'cust-102',
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    avatar: 'SM',
    bgColor: '#ec4899',
    lastSeen: '15 mins ago',
    orders: 14,
    totalSpent: 1820.50,
    latestPurchase: 'Ergonomic Office Chair',
    news: true,
    segments: ['Regular', 'Reviewer'],
  },
  {
    id: 'cust-103',
    name: 'Noah Sterling',
    email: 'noah.s@example.com',
    avatar: 'NS',
    bgColor: '#10b981',
    lastSeen: '1 hour ago',
    orders: 5,
    totalSpent: 490.00,
    latestPurchase: 'Mechanical RGB Keyboard',
    news: false,
    segments: ['New'],
  },
  {
    id: 'cust-104',
    name: 'Ava Patel',
    email: 'ava.p@example.com',
    avatar: 'AP',
    bgColor: '#8b5cf6',
    lastSeen: '3 hours ago',
    orders: 42,
    totalSpent: 5680.00,
    latestPurchase: 'Wireless Headphones Pro',
    news: true,
    segments: ['VIP', 'Loyal', 'Reviewer'],
  },
  {
    id: 'cust-105',
    name: 'Ethan Brooks',
    email: 'ethan.b@example.com',
    avatar: 'EB',
    bgColor: '#f59e0b',
    lastSeen: 'Yesterday',
    orders: 9,
    totalSpent: 840.25,
    latestPurchase: 'USB-C Multi-Port Hub',
    news: false,
    segments: ['Regular'],
  },
  {
    id: 'cust-106',
    name: 'Isabella Vance',
    email: 'isabella.v@example.com',
    avatar: 'IV',
    bgColor: '#06b6d4',
    lastSeen: '2 days ago',
    orders: 19,
    totalSpent: 2150.00,
    latestPurchase: 'Smart Watch Series 7',
    news: true,
    segments: ['Loyal', 'VIP'],
  },
  {
    id: 'cust-107',
    name: 'Jackson Reed',
    email: 'jackson.r@example.com',
    avatar: 'JR',
    bgColor: '#6366f1',
    lastSeen: '3 days ago',
    orders: 3,
    totalSpent: 299.99,
    latestPurchase: 'Bluetooth Portable Speaker',
    news: true,
    segments: ['New'],
  },
  {
    id: 'cust-108',
    name: 'Olivia Carter',
    email: 'olivia.c@example.com',
    avatar: 'OC',
    bgColor: '#14b8a6',
    lastSeen: '5 days ago',
    orders: 31,
    totalSpent: 4120.00,
    latestPurchase: '4K Web Camera Ultra',
    news: false,
    segments: ['VIP', 'Regular'],
  },
];

function CustomerTable() {
  const [customers] = useState(SAMPLE_CUSTOMERS);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('All');
  const [newsFilter, setNewsFilter] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Real-time Filtering & Sorting
  const filteredCustomers = useMemo(() => {
    let list = [...customers];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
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

  const totalRevenue = useMemo(() => {
    return filteredCustomers.reduce((acc, c) => acc + c.totalSpent, 0);
  }, [filteredCustomers]);

  const totalOrders = useMemo(() => {
    return filteredCustomers.reduce((acc, c) => acc + c.orders, 0);
  }, [filteredCustomers]);

  return (
    <div className="customer-page">
      <div className="customer-header">
        <div>
          <h1>Customer Management</h1>
          <p>Task 4: Customer Directory & Order Analytics</p>
        </div>
        <button className="reset-btn" onClick={() => { setSearch(''); setSegmentFilter('All'); setNewsFilter('All'); setSelectedIds([]); }}>
          <RefreshCw size={15} /> Reset Filters
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="customer-kpis">
        <div className="kpi-card">
          <div className="kpi-icon blue"><Users size={22} /></div>
          <div>
            <span className="kpi-val">{filteredCustomers.length}</span>
            <span className="kpi-lbl">Total Customers</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon purple"><ShoppingBag size={22} /></div>
          <div>
            <span className="kpi-val">{totalOrders}</span>
            <span className="kpi-lbl">Total Orders</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green"><CreditCard size={22} /></div>
          <div>
            <span className="kpi-val">${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            <span className="kpi-lbl">Total Revenue</span>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="table-controls">
        <div className="search-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search customer, email, latest purchase..."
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
              <option value="VIP">VIP</option>
              <option value="Loyal">Loyal</option>
              <option value="Regular">Regular</option>
              <option value="New">New</option>
              <option value="Reviewer">Reviewer</option>
            </select>
          </div>

          <div className="filter-select-wrap">
            <select
              value={newsFilter}
              onChange={e => setNewsFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All News Status</option>
              <option value="Subscribed">Subscribed</option>
              <option value="Unsubscribed">Unsubscribed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Customers Table matching reference screenshot layout */}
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
                  <div className="empty-wrapper">
                    <p>No customers found matching your criteria</p>
                  </div>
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
                        <div className="customer-meta">
                          <span className="customer-name">{c.name}</span>
                          <span className="customer-email">{c.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="td-lastseen">
                      <span className="last-seen-text">{c.lastSeen}</span>
                    </td>
                    <td className="td-orders">
                      <span className="orders-badge">{c.orders} orders</span>
                    </td>
                    <td className="td-spent">
                      <span className="spent-amount">${c.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    </td>
                    <td className="td-purchase">
                      <span className="purchase-item">{c.latestPurchase}</span>
                    </td>
                    <td className="td-news">
                      {c.news ? (
                        <span className="news-chip subscribed">
                          <Check size={12} /> Subscribed
                        </span>
                      ) : (
                        <span className="news-chip unsubscribed">
                          <X size={12} /> Unsubscribed
                        </span>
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
        <span>Showing {filteredCustomers.length} of {customers.length} customers</span>
        {selectedIds.length > 0 && (
          <span className="selected-count">{selectedIds.length} customer(s) selected</span>
        )}
      </div>
    </div>
  );
}

export default CustomerTable;
