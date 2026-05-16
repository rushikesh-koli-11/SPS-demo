import { useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import Modal from './Modal';

const Lightbox = ({ isOpen, items, index, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handle = (event) => {
      if (!isOpen) return;
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [isOpen, onClose, onNext, onPrev]);

  const item = items[index];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item?.title || 'Preview'} maxWidth={960}>
      {item ? (
        <div>
          <img src={item.image} alt={item.title} style={{ borderRadius: 12, maxHeight: '70vh', objectFit: 'cover', width: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.9rem' }}>
            <p style={{ color: 'var(--muted)', margin: 0 }}>{item.category}</p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button className='btn' onClick={onPrev} type='button' aria-label='Previous'>
                <FaChevronLeft />
              </button>
              <button className='btn' onClick={onNext} type='button' aria-label='Next'>
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default Lightbox;
