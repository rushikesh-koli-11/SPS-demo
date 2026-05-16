import SectionHeader from '../Common/SectionHeader';
import { STUDIO } from '../../utils/constants';

const About = () => {
  const equipment = ['Sony A7 IV Mirrorless', 'Canon R6 Hybrid Kit', 'DJI RS 3 Gimbal', 'Professional Softbox Studio Setup'];

  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader title='About The Studio' subtitle='Established visual storytellers led by Suresh Lakade with premium creative direction in Solapur.' />

        <div className='grid' style={{ gridTemplateColumns: '1.3fr 1fr' }}>
          <article className='card'>
            <h3 style={{ marginTop: 0 }}>Experience & Craft</h3>
            <p>
              {STUDIO.name} has specialized in wedding narratives, family portraits, and event coverage for over a decade. Every project follows a disciplined workflow: concept, planned shoot, precision editing, and curated final delivery.
            </p>
            <p style={{ marginBottom: 0 }}>
              Owner <strong>{STUDIO.owner}</strong> leads a focused team to ensure each family receives emotionally rich visuals with balanced colors, natural skin tones, and cinematic atmosphere.
            </p>
          </article>
          <article className='card'>
            <h3 style={{ marginTop: 0 }}>Equipment Showcase</h3>
            <ul style={{ paddingLeft: '1.2rem', marginBottom: 0 }}>
              {equipment.map((item) => (
                <li key={item} style={{ marginBottom: '0.6rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
