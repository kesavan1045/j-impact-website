import './Trust.css';

const Trust = ({ data }) => {
  return (
    <section className="trust">
      <div className="container">
        <div className="trust-grid">
          {data.metrics.map((metric, index) => (
            <div key={index} className="trust-metric">
              <h3 className="metric-value">{metric.value}</h3>
              <p className="metric-label">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
