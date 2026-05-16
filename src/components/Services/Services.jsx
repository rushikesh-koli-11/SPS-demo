import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaChild, FaHeart, FaPhone } from 'react-icons/fa6';
import { GiBigDiamondRing } from 'react-icons/gi';
import { MdAutoFixHigh, MdEventAvailable, MdOutlineFamilyRestroom } from 'react-icons/md';
import servicesData from '../../data/services.json';
import SectionHeader from '../Common/SectionHeader';
import { openWhatsApp } from '../../utils/whatsapp';
import { STUDIO } from '../../utils/constants';

const iconMap = {
  GiBigDiamondRing,
  FaHeart,
  MdOutlineFamilyRestroom,
  FaChild,
  MdEventAvailable,
  MdAutoFixHigh,
};

const Services = () => {
  const services = useMemo(() => servicesData, []);

  return (
    <section className='section' id='services'>
      <div className='container'>
        <SectionHeader
          title='Signature Services'
          subtitle='From intimate portraits to grand celebrations, every service is designed for timeless visual storytelling.'
        />

        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
          {services.map((item) => {
            const Icon = iconMap[item.icon] || GiBigDiamondRing;
            return (
              <motion.article whileHover={{ y: -6 }} key={item.id} className='card' style={{ animation: 'glowPulse 2.8s infinite' }}>
                <Icon size={26} color='var(--gold-light)' />
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--muted)' }}>{item.description}</p>
                <p style={{ marginBottom: '0.75rem', color: 'var(--gold)' }}>From Rs. {item.priceStart.toLocaleString('en-IN')}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    className='btn btn-solid'
                    type='button'
                    onClick={() => openWhatsApp(`Hi, I want details for ${item.title} at Saurabh Photo Studio.`)}
                  >
                    WhatsApp
                  </button>
                  <a className='btn' href={`tel:${STUDIO.phone}`}>
                    <FaPhone style={{ marginRight: 6 }} /> Call
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
