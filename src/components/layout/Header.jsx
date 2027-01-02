import { Bell, Menu, Search, ChevronDown } from 'lucide-react';

function Header({ onMenu }) {
  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
  }).format(new Date());

  return (
    <header className="dashboard-header">
      <div className="header-title-row">
        <button className="menu-button" type="button" aria-label="Open menu" onClick={onMenu}><Menu size={21} /></button>
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, Kaushik! Here's your transport overview.</p>
        </div>
      </div>
      <div className="header-actions">
        <label className="search-box">
          <Search size={17} />
          <input type="search" placeholder="Search LR, vehicle..." aria-label="Search" />
        </label>
        <button className="icon-button notification-button" type="button" aria-label="Notifications">
          <Bell size={19} />
          <span />
        </button>
        <button className="profile-button" type="button" aria-label="Profile menu">
          <span className="header-avatar">KG</span>
          <ChevronDown size={15} />
        </button>
      </div>
      <div className="header-date">{today}</div>
    </header>
  );
}

export default Header;
