function DashboardCard({ card, onClick }) {
  const Icon = card.icon;
  return (
    <button className="dashboard-card" type="button" onClick={onClick} style={{ '--accent': card.color, '--accent-soft': card.soft }}>
      <span className="card-icon"><Icon size={20} strokeWidth={2} /></span>
      <span className="card-content">
        <span className="card-title">{card.title}</span>
        <strong className="card-value">{card.value}</strong>
        {card.change && <span className="card-change">{card.change}</span>}
      </span>
    </button>
  );
}

export default DashboardCard;
