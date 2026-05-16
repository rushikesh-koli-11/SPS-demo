import Hero from '../components/Hero/Hero';
import Stats from '../components/Stats/Stats';
import Services from '../components/Services/Services';
import Gallery from '../components/Gallery/Gallery';
import Videos from '../components/Videos/Videos';
import Packages from '../components/Packages/Packages';
import Testimonials from '../components/Testimonials/Testimonials';
import Booking from '../components/Booking/Booking';
import About from '../components/About/About';
import Footer from '../components/Footer/Footer';
import FloatingButtons from '../components/FloatingButtons/FloatingButtons';
import OffersBanner from '../components/Common/OffersBanner';

const Home = () => (
  <>
    <Hero />
    <OffersBanner />
    <Stats />
    <Services />
    <Gallery />
    <Videos />
    <Packages />
    <Testimonials />
    <Booking />
    <About />
    <Footer />
    <FloatingButtons />
  </>
);

export default Home;
