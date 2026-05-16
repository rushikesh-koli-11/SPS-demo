import { FaPhone, FaWhatsapp } from 'react-icons/fa6';
import SectionHeader from '../Common/SectionHeader';
import { STUDIO } from '../../utils/constants';
import { openWhatsApp } from '../../utils/whatsapp';

const Booking = () => (
  <section className='section' id='contact'>
    <div className='container'>
      <SectionHeader title='Contact Studio' subtitle='For all shoots and bookings, connect directly on phone or WhatsApp.' />

      <article className='card' style={{ display: 'grid', gap: '1rem' }}>
        <p style={{ margin: 0 }}>
          <strong>Phone:</strong> {STUDIO.phone}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Address:</strong> {STUDIO.location}
        </p>
        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
          <a className='btn btn-solid' href={`tel:${STUDIO.phone}`}>
            <FaPhone style={{ marginRight: 6 }} /> Call Now
          </a>
          <button
            className='btn'
            type='button'
            onClick={() => openWhatsApp('Hi, I want to book a photoshoot at Saurabh Photo Studio.')}
          >
            <FaWhatsapp style={{ marginRight: 6 }} /> WhatsApp
          </button>
        </div>
      </article>
    </div>
  </section>
);

export default Booking;
