function DashboardSection({ id, title, subtitle, action, onAction, children }) {
  return (
    <section className="dashboard-section" id={id}>
      <div className="section-heading">
        <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
        {action && <button type="button" className="section-action" onClick={onAction}>{action}</button>}
      </div>
      {children}
    </section>
  );
}

export default DashboardSection;
