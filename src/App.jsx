import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Trust from './sections/Trust';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import About from './sections/About';
import Workshops from './sections/Workshops';
import Insights from './sections/Insights';
import Gallery from './sections/Gallery';
import Events from './sections/Events';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import { siteData } from './data/siteData';
import './App.css';

function App() {
  const heroMetrics = siteData.trust.metrics.slice(0, 3);

  return (
    <div className="app">
      <div className="app-aurora app-aurora-left" aria-hidden="true" />
      <div className="app-aurora app-aurora-right" aria-hidden="true" />
      <div className="app-grid" aria-hidden="true" />
      <Navbar />
      <Hero data={siteData.hero} metrics={heroMetrics} />
      <Trust data={siteData.trust} />
      <Services data={siteData.programs} />
      <Testimonials data={siteData.testimonials} />
      <About data={siteData.about} />
      <Workshops data={siteData.workshops} />
      <Insights data={siteData.blog} />
      <Gallery />
      <Events />
      <CTA data={{ ...siteData.cta, phone: siteData.contact.phone, email: siteData.contact.email }} />
      <Footer contact={siteData.contact} />
    </div>
  );
}

export default App;
