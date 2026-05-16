import { AnimatePresence, motion } from 'framer-motion';
import { modalMotion } from '../../utils/animations';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 560 }) => (
  <AnimatePresence>
    {isOpen ? (
      <motion.div
        className='overlay'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className='card'
          style={{ width: 'min(95vw, 100%)', maxWidth, maxHeight: '90vh', overflow: 'auto' }}
          variants={modalMotion}
          initial='hidden'
          animate='visible'
          exit='exit'
          onClick={(event) => event.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.8rem', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>{title}</h3>
            <button className='btn' onClick={onClose} type='button'>
              Close
            </button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

export default Modal;
