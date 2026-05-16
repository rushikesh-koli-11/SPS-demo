import { FaPhone, FaWhatsapp } from 'react-icons/fa6';
import { STUDIO } from '../../utils/constants';
import { openWhatsApp } from '../../utils/whatsapp';

const FloatingButtons = () => (
  <div style={{ position: 'fixed', right: 14, bottom: 14, zIndex: 35, display: 'grid', gap: '0.6rem' }}>
    <button
      className='btn btn-solid'
      style={{ borderRadius: '50%', width: 50, height: 50, animation: 'bounce 1.8s infinite', display: 'grid', placeItems: 'center' }}
      onClick={() => openWhatsApp('Hi, I want to contact Saurabh Photo Studio for a photoshoot.')}
      type='button'
      aria-label='WhatsApp'
    >
      <FaWhatsapp />
    </button>
    <a
      className='btn'
      style={{ borderRadius: '50%', width: 50, height: 50, display: 'grid', placeItems: 'center' }}
      href={`tel:${STUDIO.phone}`}
      aria-label='Call Studio'
    >
      <FaPhone />
    </a>
  </div>
);

export default FloatingButtons;
