import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../utils/animations';
import useCounter from '../../hooks/useCounter';
import useScrollReveal from '../../hooks/useScrollReveal';

const StatItem = ({ label, value, suffix, active }) => {
  const count = useCounter(value, 0, 1200, active);
  return (
    <div className='card' style={{ textAlign: 'center' }}>
      <h3 style={{ margin: 0, fontSize: '2rem', color: 'var(--gold-light)' }}>
        {count}
        {suffix}
      </h3>
      <p style={{ marginBottom: 0, color: 'var(--muted)' }}>{label}</p>
    </div>
  );
};

const Stats = () => {
  const { ref, isVisible } = useScrollReveal();
  const list = [
    { label: 'Shoots Completed', value: 920, suffix: '+' },
    { label: 'Happy Families', value: 680, suffix: '+' },
    { label: 'Years Experience', value: 14, suffix: '' },
    { label: 'Average Rating', value: 5, suffix: '/5' },
  ];

  return (
    <section className='section' ref={ref}>
      <div className='container'>
        <motion.div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))' }} variants={stagger} initial='hidden' animate={isVisible ? 'visible' : 'hidden'}>
          {list.map((item) => (
            <motion.div key={item.label} variants={fadeUp}>
              <StatItem {...item} active={isVisible} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
