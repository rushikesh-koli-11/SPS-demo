import { useState } from 'react';
import packagesData from '../../data/packages.json';
import SectionHeader from '../Common/SectionHeader';
import Modal from '../Common/Modal';
import { formatINR } from '../../utils/helpers';

const Packages = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section className='section' id='packages'>
      <div className='container'>
        <SectionHeader title='Photography Packages' subtitle='Transparent pricing, premium delivery quality, and personalized coverage options.' />
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
          {packagesData.map((item) => (
            <article key={item.id} className='card' style={{ borderColor: item.featured ? 'var(--gold)' : 'var(--border)', position: 'relative' }}>
              {item.featured ? (
                <span style={{ position: 'absolute', top: 10, right: 10, fontSize: 12, color: 'var(--black)', background: 'var(--gold-light)', padding: '0.2rem 0.55rem', borderRadius: 999 }}>
                  Featured
                </span>
              ) : null}
              <h3>{item.name}</h3>
              <p style={{ fontSize: '1.4rem', color: 'var(--gold-light)', margin: '0.2rem 0' }}>{formatINR(item.price)}</p>
              <p style={{ color: 'var(--muted)' }}>{item.duration}</p>
              <ul style={{ paddingLeft: '1.2rem' }}>
                {item.deliverables.map((value) => (
                  <li key={value} style={{ marginBottom: '0.4rem' }}>
                    {value}
                  </li>
                ))}
              </ul>
              <button className='btn btn-solid' type='button' onClick={() => setSelected(item)}>
                Get This Package
              </button>
            </article>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} title='Package Selected'>
        {selected ? (
          <div>
            <p>
              You selected <strong>{selected.name}</strong>. Connect with us on call or WhatsApp to confirm your shoot.
            </p>
            <a href='#contact' className='btn btn-solid' onClick={() => setSelected(null)}>
              Go to Contact
            </a>
          </div>
        ) : null}
      </Modal>
    </section>
  );
};

export default Packages;
