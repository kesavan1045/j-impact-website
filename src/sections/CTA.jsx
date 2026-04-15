import Button from '../components/Button';
import './CTA.css';

const CTA = ({ data }) => {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-content">
          <h2>{data.title}</h2>
          <p>{data.description}</p>
          <div className="contact-info">
            <p className="contact-phone">Phone: {data.phone}</p>
            <p className="contact-email">Email: {data.email}</p>
          </div>
          <Button variant="primary">{data.buttonText}</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
