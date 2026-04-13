function MetricCard({ label, value, helper, tone = 'blue' }) {
  return (
    <div className={`metric-card metric-${tone}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {helper ? <div className="metric-helper">{helper}</div> : null}
    </div>
  );
}

export default function MetricGrid({ items = [] }) {
  return <div className="metric-grid">{items.map((item) => <MetricCard key={item.label} {...item} />)}</div>;
}
