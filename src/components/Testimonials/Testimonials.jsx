import { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa6';
import testimonialsData from '../../data/testimonials.json';
import SectionHeader from '../Common/SectionHeader';

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((value) => (value + 1) % testimonialsData.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = testimonialsData[index];

  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader title='Client Testimonials' subtitle='Words from families, couples, and businesses who trusted our craft.' />

        <article className='card' onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <img src={active.avatar} alt={active.name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <h3 style={{ margin: 0 }}>{active.name}</h3>
              <p style={{ color: 'var(--muted)', margin: 0 }}>{active.event}</p>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{active.message}</p>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {Array.from({ length: active.rating }).map((_, i) => (
              <FaStar key={i} color='var(--gold-light)' />
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default Testimonials;
