import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { LayoutDashboard, Receipt, Wallet, Target, BarChart2, FileText, Bell, Search, Settings, Sun, Moon } from 'lucide-react';
import './MainLayout.css';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transactions', icon: Receipt },
  { path: '/wallet', label: 'Wallet', icon: Wallet },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/analytics', label: 'Analytics', icon: BarChart2 },
  { path: '/reports', label: 'Reports', icon: FileText },
];

export default function MainLayout() {
  const { user, isDarkMode, toggleDarkMode } = useData();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <div className="layout-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo">
          <h2>JM Solutionss</h2>
        </div>
        <nav className="nav-menu">
          {navItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              end={item.path === '/'}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <div className="header-search">
            <Search size={20} className="search-icon" />
            <input type="text" placeholder="Search..." className="search-input" />
          </div>
          
          <div className="header-actions">
            <button onClick={toggleDarkMode} className="icon-btn" aria-label="Toggle Theme">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={20} />
            </button>
            <button className="icon-btn" aria-label="Settings">
              <Settings size={20} />
            </button>
            
            <div className="user-profile" onClick={() => setShowProfileMenu(!showProfileMenu)}>
              <div className="avatar">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} />
                ) : (
                  <span>{user ? getInitials(user.name) : '?'}</span>
                )}
              </div>
              <div className="user-info">
                <span className="user-name">{user?.name}</span>
              </div>
              
              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>
                  <div className="dropdown-body">
                    <div className="dropdown-item">
                      <span className="label">Monthly Limit:</span>
                      <span className="value">${user?.monthlySpendingLimit.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="dropdown-footer">
                    <button className="logout-btn">Log out</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
