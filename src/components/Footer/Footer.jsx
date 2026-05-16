import { FaInstagram, FaYoutube } from 'react-icons/fa6';
import settingsData from '../../data/settings.json';

const Footer = () => (
  <footer style={{ borderTop: '1px solid var(--border)', padding: '2.4rem 0', background: '#0b0b0b' }}>
    <div className='container grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))' }}>
      <div>
        <h3 style={{ marginTop: 0 }}>{settingsData.studioName}</h3>
        <p style={{ color: 'var(--muted)' }}>{settingsData.address}</p>
      </div>
      <div>
        <h4 style={{ marginTop: 0 }}>Quick Links</h4>
        <p style={{ margin: 0 }}><a href='#services'>Services</a></p>
        <p style={{ margin: 0 }}><a href='#gallery'>Gallery</a></p>
        <p style={{ margin: 0 }}><a href='#contact'>Contact</a></p>
      </div>
      <div>
        <h4 style={{ marginTop: 0 }}>Contact</h4>
        <p style={{ margin: 0 }}>{settingsData.phone}</p>
        <p style={{ margin: 0 }}>{settingsData.workingHours}</p>
      </div>
      <div>
        <h4 style={{ marginTop: 0 }}>Social</h4>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <a className='btn' href={settingsData.instagram} target='_blank' rel='noreferrer' aria-label='Instagram'>
            <FaInstagram />
          </a>
          <a className='btn' href={settingsData.youtube} target='_blank' rel='noreferrer' aria-label='Youtube'>
            <FaYoutube />
          </a>
        </div>
      </div>
    </div>
    <p style={{ textAlign: 'center', margin: '1.8rem 0 0', color: 'var(--muted)' }}>
      Copyright {new Date().getFullYear()} Saurabh Photo Studio. All rights reserved.
    </p>
  </footer>
);

export default Footer;
