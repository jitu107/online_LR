function LRDetailCard({ title, items }) {
  return (
    <div className="lr-detail-card">
      <h3>{title}</h3>
      <dl>
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value || '-'}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default LRDetailCard;
