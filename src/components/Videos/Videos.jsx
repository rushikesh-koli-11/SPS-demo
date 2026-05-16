import { useState } from 'react';
import SectionHeader from '../Common/SectionHeader';
import Modal from '../Common/Modal';

const videos = [
  {
    id: 'vid-1',
    title: 'Wedding Highlight Reel',
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'vid-2',
    title: 'Pre-Wedding Cinematic',
    src: 'https://www.w3schools.com/html/movie.mp4',
    thumb: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1200&q=80',
  },
];

const Videos = () => {
  const [active, setActive] = useState(null);

  return (
    <section className='section'>
      <div className='container'>
        <SectionHeader title='Video Showcase' subtitle='Cinematic snippets designed for social reels, wedding films, and announcement edits.' />
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))' }}>
          {videos.map((item) => (
            <button key={item.id} type='button' onClick={() => setActive(item)} className='card' style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', textAlign: 'left' }}>
              <img src={item.thumb} alt={item.title} style={{ aspectRatio: '16/10', objectFit: 'cover' }} />
              <div style={{ padding: '1rem' }}>
                <h3 style={{ margin: 0 }}>{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(active)} onClose={() => setActive(null)} title={active?.title || 'Video'} maxWidth={920}>
        {active ? <video controls autoPlay src={active.src} style={{ width: '100%', borderRadius: 12 }} /> : null}
      </Modal>
    </section>
  );
};

export default Videos;
