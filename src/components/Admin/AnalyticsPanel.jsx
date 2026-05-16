const AnalyticsPanel = ({ analytics }) => {
  const max = Math.max(...analytics.monthlyRevenue, 1);

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Analytics</h3>
      <article className='card'>
        <p style={{ color: 'var(--muted)' }}>Revenue bars (last 6 months)</p>
        <div style={{ display: 'grid', gap: '0.7rem' }}>
          {analytics.monthlyRevenue.map((value, index) => (
            <div key={`${analytics.monthLabels[index]}-${value}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{analytics.monthLabels[index]}</span>
                <span>Rs. {value.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ height: 10, borderRadius: 999, background: '#202020' }}>
                <div style={{ height: '100%', width: `${(value / max) * 100}%`, background: 'linear-gradient(90deg,var(--gold-dim),var(--gold-light))', borderRadius: 999 }} />
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default AnalyticsPanel;
