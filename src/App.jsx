import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Trust from './sections/Trust';
import Services from './sections/Services';
import About from './sections/About';
import Testimonials from './sections/Testimonials';
import Insights from './sections/Insights';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import { siteData } from './data/siteData';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero data={siteData.hero} />
      <Trust data={siteData.trust} />
      <Services data={siteData.programs} />
      <Testimonials data={siteData.testimonials} />
      <About data={siteData.about} />
      <Insights data={siteData.blog} />
      <CTA data={{ ...siteData.cta, phone: siteData.contact.phone, email: siteData.contact.email }} />
      <Footer contact={siteData.contact} />
    </div>
  );
}

export default App;
