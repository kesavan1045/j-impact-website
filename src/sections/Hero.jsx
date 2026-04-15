import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import './Hero.css';

const Hero = ({ data }) => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>{data.title}</h1>
            <p className="hero-subtitle">{data.subtitle}</p>
            <div className="hero-list">
              {data.content.map((item, index) => (
                <p key={index} className="hero-item">{item}</p>
              ))}
            </div>
            <blockquote className="hero-quote">{data.quote}</blockquote>
            <div className="hero-cta">
              <Button variant="primary">{data.cta}</Button>
              <Button variant="outline">{data.ctaSecondary}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
