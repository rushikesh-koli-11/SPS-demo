import { formatINR } from '../../utils/helpers';

const AdminStats = ({ bookings, analytics, bills }) => {
  const pending = bookings.filter((item) => item.status === 'Pending').length;
  const revenue = analytics.monthlyRevenue?.reduce((sum, value) => sum + value, 0) || 0;
  const billedTotal = bills.reduce((sum, bill) => sum + (Number(bill.totalAmount) || 0), 0);
  const receivedTotal = bills.reduce((sum, bill) => sum + (Number(bill.paidAmount) || 0), 0);

  const cards = [
    { label: 'Total Bookings', value: bookings.length },
    { label: 'Pending Requests', value: pending },
    { label: 'Analytics Revenue', value: `Rs. ${revenue.toLocaleString('en-IN')}` },
    { label: 'Billed Amount', value: formatINR(billedTotal) },
    { label: 'Received Payments', value: formatINR(receivedTotal) },
  ];

  return (
    <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))' }}>
      {cards.map((item) => (
        <article key={item.label} className='card'>
          <p style={{ margin: 0, color: 'var(--muted)' }}>{item.label}</p>
          <h3 style={{ margin: '0.3rem 0 0', color: 'var(--gold-light)' }}>{item.value}</h3>
        </article>
      ))}
    </div>
  );
};

export default AdminStats;
