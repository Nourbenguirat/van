import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import SalesChart from './SalesChart';
import DealsTable from './DealsTable';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    totalUser: 4689,
    totalOrder: 10293,
    totalSales: 89000,
    totalPending: 2040,
    userChange: 8.5,
    orderChange: 1.3,
    salesChange: -4.3,
    pendingChange: 1.8
  });

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stats = [
    {
      title: 'Total User',
      value: dashboardData.totalUser.toLocaleString(),
      change: dashboardData.userChange,
      icon: '👥',
      color: '#3B82F6',
      bgColor: '#EFF6FF'
    },
    {
      title: 'Total Order',
      value: dashboardData.totalOrder.toLocaleString(),
      change: dashboardData.orderChange,
      icon: '📦',
      color: '#F59E0B',
      bgColor: '#FFFBEB'
    },
    {
      title: 'Total Sales',
      value: `$${dashboardData.totalSales.toLocaleString()}`,
      change: dashboardData.salesChange,
      icon: '💰',
      color: '#10B981',
      bgColor: '#ECFDF5'
    },
    {
      title: 'Total Pending',
      value: dashboardData.totalPending.toLocaleString(),
      change: dashboardData.pendingChange,
      icon: '⏱️',
      color: '#F97316',
      bgColor: '#FFF7ED'
    }
  ];

  return (
    <div className="admin-dashboard">
      {/* Mobile Sidebar Overlay */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <div className={`dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>admin dashboard</h2>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">📋</span>
            <span>Order Lists</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🍔</span>
            <span>Foods</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">⭐</span>
            <span>Reviews</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">👤</span>
            <span>Customer</span>
          </div>
        </nav>

        <div className="sidebar-promotion">
          <div className="promotion-content">
            <p>If you want to add something on the menu</p>
            <button className="add-menu-btn">+Add Menus</button>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="nav-item">
            <span className="nav-icon">⚙️</span>
            <span>Settings</span>
          </div>
          <div className="nav-item">
            <span className="nav-icon">🚪</span>
            <span>Logout</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={toggleSidebar}>☰</button>
            <div className="search-box">
              <input type="text" placeholder="Search" />
              <span className="search-icon">🔍</span>
            </div>
          </div>
          
          <div className="header-right">
            <div className="notification-badge">
              <span className="notification-icon">🔔</span>
              <span className="badge">2</span>
            </div>
            <div className="admin-profile">
              <img src="/admin-avatar.svg" alt="Admin" className="admin-avatar" />
              <div className="admin-info">
                <span className="admin-name">khalil</span>
                <span className="admin-role">Admin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          <h1>Dashboard</h1>
          
          {/* Stats Cards */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{backgroundColor: stat.bgColor}}>
                <div className="stat-header">
                  <div className="stat-icon" style={{color: stat.color}}>
                    {stat.icon}
                  </div>
                  <div className="stat-info">
                    <h3>{stat.title}</h3>
                    <div className="stat-value">{stat.value}</div>
                  </div>
                </div>
                <div className="stat-change">
                  <span className={`change ${stat.change >= 0 ? 'positive' : 'negative'}`}>
                    {stat.change >= 0 ? '↗' : '↘'} {Math.abs(stat.change)}%
                  </span>
                  <span className="change-text">
                    {stat.change >= 0 ? 'Up from' : 'Down from'} {index === 1 ? 'past week' : 'yesterday'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Sales Chart */}
          <SalesChart />

          {/* Deals Table */}
          <DealsTable />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;