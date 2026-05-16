import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar/Navbar';
import ScrollToTop from './components/Common/ScrollToTop';
import { bootstrapStorage } from './utils/localStorage';
import { STORAGE_KEYS } from './utils/constants';
import services from './data/services.json';
import gallery from './data/gallery.json';
import packages from './data/packages.json';
import reviews from './data/reviews.json';
import offers from './data/offers.json';
import bookings from './data/bookings.json';
import billing from './data/billing.json';
import analytics from './data/analytics.json';
import settings from './data/settings.json';
import './styles/global.css';

bootstrapStorage({
  [STORAGE_KEYS.bookings]: bookings,
  [STORAGE_KEYS.gallery]: gallery,
  [STORAGE_KEYS.packages]: packages,
  [STORAGE_KEYS.reviews]: reviews,
  [STORAGE_KEYS.offers]: offers,
  [STORAGE_KEYS.billing]: billing,
  [STORAGE_KEYS.analytics]: analytics,
  [STORAGE_KEYS.settings]: settings,
  [STORAGE_KEYS.services]: services,
});

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Navbar />
    <AppRoutes />
    <Toaster position='top-right' toastOptions={{ style: { background: '#151515', color: '#f5f0e8', border: '1px solid rgba(201,168,76,0.3)' } }} />
  </BrowserRouter>
);

export default App;
