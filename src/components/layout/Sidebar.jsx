import { LayoutDashboard, Users, Truck, ClipboardList } from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { label: 'Customers', icon: Users, id: 'customers' },
  { label: 'LR Records', icon: ClipboardList, id: 'lr-records' },
];

function Sidebar({
  activeId,
  onNavigate,
  open,
  onClose,
  customers = [],
  selectedCustomer,
  onCustomerSelect,
  onAddCustomer,
  lrRecords = [],
  selectedLR,
  onLRSelect,
}) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><Truck size={22} strokeWidth={2.2} /></div>
          <div>
            <strong>KPG Logistic</strong>
            <span>Online LR Management</span>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="nav-group">
                <button
                  type="button"
                  className={`nav-item ${activeId === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item.id, item.label)}
                >
                  <Icon size={19} strokeWidth={1.9} />
                  <span>{item.label}</span>
                </button>
                {item.id === 'customers' && (
                  <div className="customer-nav-list">
                    {customers.map((customer) => (
                      <button
                        type="button"
                        key={customer.code}
                        className={`customer-nav-item ${selectedCustomer?.code === customer.code ? 'selected' : ''}`}
                        onClick={() => onCustomerSelect(customer)}
                        title={customer.name}
                      >
                        <span className="customer-nav-avatar">{customer.name.charAt(0).toUpperCase()}</span>
                        <span>{customer.name}</span>
                      </button>
                    ))}
                    <button type="button" className="add-customer-nav" onClick={onAddCustomer}>
                      <span>+</span>
                      <span>Add New Customer</span>
                    </button>
                  </div>
                )}
                {item.id === 'lr-records' && (
                  <div className="lr-nav-list">
                    {lrRecords.map((lr) => (
                      <button
                        type="button"
                        key={lr.lr}
                        className={`lr-nav-item ${selectedLR?.lr === lr.lr ? 'selected' : ''}`}
                        onClick={() => onLRSelect(lr)}
                        title={lr.lr}
                      >
                        <span className="lr-nav-icon">LR</span>
                        <span>{lr.lr}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="sidebar-user">
          <div className="avatar">KG</div>
          <div><strong>Kaushik Gupta</strong><span>Administrator</span></div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
