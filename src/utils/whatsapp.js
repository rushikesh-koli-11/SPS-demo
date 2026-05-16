import { STUDIO } from './constants';

export const openWhatsApp = (message) => {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${STUDIO.whatsappNumber}?text=${encoded}`, '_blank');
};
