import './Features.css';

function Features() {
  return (
    <section className="features">
      <div className="feature-item">
        <div className="feature-icon">🚚</div>
        <div className="feature-text">
          <h4>Free shipping</h4>
          <p>Over the amount of 1999</p>
        </div>
      </div>
      <div className="feature-item">
        <div className="feature-icon">↩️</div>
        <div className="feature-text">
          <h4>Cash on delivery</h4>
          <p>Over the amount of 1999</p>
        </div>
      </div>
      <div className="feature-item">
        <div className="feature-icon">🔄</div>
        <div className="feature-text">
          <h4>Easy return</h4>
          <p>Easy returns within 14 days</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
