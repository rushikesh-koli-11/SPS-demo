import { motion } from 'framer-motion';
import { FaArrowDownLong } from 'react-icons/fa6';
import ParticleCanvas from '../Common/ParticleCanvas';
import GrainOverlay from '../Common/GrainOverlay';

const Hero = () => {
  const goToContact = () => {
    const section = document.querySelector('#contact');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'grid',
        placeItems: 'center',
        paddingTop: '6rem',
        overflow: 'hidden',
      }}
    >
      <ParticleCanvas />
      <GrainOverlay />
      <div
        style={{
          position: 'absolute',
          right: '-10%',
          top: '-14%',
          width: 360,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,201,122,0.22), transparent 65%)',
        }}
      />

      <motion.div
        className='container'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <p style={{ letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gold-light)' }}>Luxury Cinematic Photography</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.7rem,10vw,7rem)', lineHeight: 1, margin: '0.5rem 0 1rem' }}>
          SAURABH PHOTO STUDIO
        </h1>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', maxWidth: 760, margin: '0 auto', color: 'var(--white)' }}>
          Wedding stories, portrait films, and timeless studio artwork from Solapur crafted with precision and emotion.
        </p>

        <div style={{ marginTop: '1.8rem', display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          <button className='btn btn-solid' onClick={goToContact} type='button'>
            Contact Studio
          </button>
          <a className='btn' href='#gallery'>
            View Portfolio
          </a>
        </div>
      </motion.div>

      <div style={{ position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', color: 'var(--gold)', animation: 'bounce 1.8s infinite' }}>
        <FaArrowDownLong size={20} />
      </div>
    </section>
  );
};

export default Hero;
