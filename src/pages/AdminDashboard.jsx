import { Navigate, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';
import bookingsSeed from '../data/bookings.json';
import gallerySeed from '../data/gallery.json';
import packagesSeed from '../data/packages.json';
import reviewsSeed from '../data/reviews.json';
import offersSeed from '../data/offers.json';
import billingSeed from '../data/billing.json';
import analyticsSeed from '../data/analytics.json';
import settingsSeed from '../data/settings.json';
import AdminStats from '../components/Admin/AdminStats';
import BookingsManager from '../components/Admin/BookingsManager';
import GalleryManager from '../components/Admin/GalleryManager';
import PackagesManager from '../components/Admin/PackagesManager';
import ReviewsManager from '../components/Admin/ReviewsManager';
import OffersManager from '../components/Admin/OffersManager';
import BillingManager from '../components/Admin/BillingManager';
import AnalyticsPanel from '../components/Admin/AnalyticsPanel';
import SettingsPanel from '../components/Admin/SettingsPanel';

const tabs = ['Overview', 'Bookings', 'Billing', 'Gallery', 'Packages', 'Reviews', 'Offers', 'Analytics', 'Settings'];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const session = JSON.parse(sessionStorage.getItem(STORAGE_KEYS.adminSession) || 'null');
  const [activeTab, setActiveTab] = useState('Overview');

  const [bookings, setBookings] = useLocalStorage(STORAGE_KEYS.bookings, bookingsSeed);
  const [bills, setBills] = useLocalStorage(STORAGE_KEYS.billing, billingSeed);
  const [gallery, setGallery] = useLocalStorage(STORAGE_KEYS.gallery, gallerySeed);
  const [packagesList, setPackagesList] = useLocalStorage(STORAGE_KEYS.packages, packagesSeed);
  const [reviews, setReviews] = useLocalStorage(STORAGE_KEYS.reviews, reviewsSeed);
  const [offers, setOffers] = useLocalStorage(STORAGE_KEYS.offers, offersSeed);
  const [analytics] = useLocalStorage(STORAGE_KEYS.analytics, analyticsSeed);
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.settings, settingsSeed);

  const content = useMemo(() => {
    switch (activeTab) {
      case 'Bookings':
        return <BookingsManager bookings={bookings} setBookings={setBookings} />;
      case 'Billing':
        return <BillingManager bills={bills} setBills={setBills} />;
      case 'Gallery':
        return <GalleryManager gallery={gallery} setGallery={setGallery} />;
      case 'Packages':
        return <PackagesManager packagesList={packagesList} setPackagesList={setPackagesList} />;
      case 'Reviews':
        return <ReviewsManager reviews={reviews} setReviews={setReviews} />;
      case 'Offers':
        return <OffersManager offers={offers} setOffers={setOffers} />;
      case 'Analytics':
        return <AnalyticsPanel analytics={analytics} />;
      case 'Settings':
        return <SettingsPanel settings={settings} setSettings={setSettings} />;
      default:
        return <AdminStats bookings={bookings} analytics={analytics} bills={bills} />;
    }
  }, [activeTab, analytics, bills, bookings, gallery, offers, packagesList, reviews, settings, setBills, setBookings, setGallery, setOffers, setPackagesList, setReviews, setSettings]);

  if (!session) return <Navigate to='/admin' replace />;

  return (
    <section className='section'>
      <div className='container'>
        <div className='card' style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', gap: '0.8rem', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Manage bookings, billing, galleries, packages, offers, and studio settings.</p>
          </div>
          <button
            className='btn'
            type='button'
            onClick={() => {
              sessionStorage.removeItem(STORAGE_KEYS.adminSession);
              navigate('/admin');
            }}
          >
            Logout
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.8rem' }}>
          {tabs.map((tab) => (
            <button key={tab} className='btn' style={{ background: activeTab === tab ? 'rgba(201,168,76,0.2)' : undefined }} type='button' onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        {content}
      </div>
    </section>
  );
};

export default AdminDashboard;
