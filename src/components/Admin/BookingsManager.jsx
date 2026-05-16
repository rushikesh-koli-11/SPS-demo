import { formatDate } from '../../utils/helpers';
import { openWhatsApp } from '../../utils/whatsapp';

const BookingsManager = ({ bookings, setBookings }) => {
  const removeBooking = (id) => setBookings((list) => list.filter((item) => item.id !== id));

  const updateStatus = (id, status) => {
    setBookings((list) => list.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Bookings Manager</h3>
      <div style={{ overflowX: 'auto' }} className='card'>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th align='left'>Client</th>
              <th align='left'>Service</th>
              <th align='left'>Date</th>
              <th align='left'>Status</th>
              <th align='left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.service}</td>
                <td>{formatDate(item.date)}</td>
                <td>
                  <select className='select' value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}>
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      className='btn'
                      type='button'
                      onClick={() => openWhatsApp(`Hi ${item.name}, this is regarding your ${item.service} booking at Saurabh Photo Studio.`)}
                    >
                      WhatsApp
                    </button>
                    <button className='btn' type='button' onClick={() => removeBooking(item.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default BookingsManager;
