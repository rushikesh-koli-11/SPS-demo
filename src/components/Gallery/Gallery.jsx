import { useMemo, useState } from 'react';
import SectionHeader from '../Common/SectionHeader';
import galleryData from '../../data/gallery.json';
import Lightbox from '../Common/Lightbox';

const Gallery = () => {
  const categories = useMemo(() => ['All', ...new Set(galleryData.map((item) => item.category))], []);
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = active === 'All' ? galleryData : galleryData.filter((item) => item.category === active);

  const move = (step) => {
    if (selected === null) return;
    const next = (selected + step + filtered.length) % filtered.length;
    setSelected(next);
  };

  return (
    <section className='section' id='gallery'>
      <div className='container'>
        <SectionHeader title='Curated Gallery' subtitle='Handpicked frames from weddings, portraits, and studio sessions.' />

        <div style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '0.8rem' }}>
          {categories.map((category) => (
            <button key={category} className='btn' type='button' onClick={() => setActive(category)} style={{ background: active === category ? 'rgba(201,168,76,0.2)' : undefined }}>
              {category}
            </button>
          ))}
        </div>

        <div style={{ columnCount: 3, columnGap: '1rem' }} className='masonry-grid'>
          {filtered.map((item, index) => (
            <article key={item.id} style={{ breakInside: 'avoid', marginBottom: '1rem', position: 'relative', cursor: 'pointer' }} onClick={() => setSelected(index)}>
              <img src={item.image} alt={item.title} style={{ borderRadius: 14, transition: 'transform .35s', width: '100%' }} />
              <div style={{ position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient( to top, rgba(0,0,0,.65), transparent 50%)', display: 'grid', alignItems: 'end', padding: '0.9rem' }}>
                <p style={{ margin: 0 }}>{item.title}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        isOpen={selected !== null}
        items={filtered}
        index={selected ?? 0}
        onClose={() => setSelected(null)}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
      />
    </section>
  );
};

export default Gallery;
