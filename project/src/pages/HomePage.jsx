import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
      rating: 5,
      title: "MOST COMFORTABLE SNEAKERS I'VE EVER OWNED!",
      text: "These shoes are incredibly comfortable! I can wear them all day without any discomfort. The cushioning is perfect and the quality is outstanding. Worth every penny!",
      author: "ANKIT P."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
      rating: 5,
      title: "STYLISH AND DURABLE - PERFECT COMBINATION!",
      text: "I've been wearing these for months now and they still look brand new. The design is sleek and modern, and they go with everything. Best sneaker purchase I've made!",
      author: "PRIYA S."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop",
      rating: 5,
      title: "EXCEEDED ALL MY EXPECTATIONS!",
      text: "The quality is exceptional! These shoes are lightweight yet sturdy. The fit is perfect and they're so comfortable for walking. I've already recommended them to all my friends!",
      author: "RAHUL K."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      rating: 5,
      title: "GREAT VALUE FOR MONEY!",
      text: "Amazing sneakers at an affordable price! The build quality is solid and they look premium. I get compliments every time I wear them. Definitely buying another pair!",
      author: "SNEHA M."
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://www.wearcomet.com/cdn/shop/files/Desktop_Drop-min_80f948ef-d89b-4b13-a618-227d1afe3107_2000x.jpg?v=1749138103')`
        }}
      >
        <div className="hero-content">
          <p className="hero-subtitle">Roasted Brown</p>
          <h2 className="hero-title"></h2>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/drops')}>
              SHOP NOW
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/about')}>
              LEARN MORE
            </button>
          </div>
        </div>
      </section>

      {/* COMET x MONOPOLY Section */}
      <section className="promo promo-monopoly">
        <div className="promo-content">
          <p className="promo-subtitle">GOES LIVE ON 11.11.25</p>
          <h2 className="promo-title">COMET x MONOPOLY</h2>
          <button className="btn btn-primary" onClick={() => navigate('/drops')}>
            EXPLORE NOW
          </button>
        </div>
      </section>

      {/* Take You Places Section */}
      <section className="promo promo-places" style={{ position: 'relative', overflow: 'hidden' }}>
        <video
          src="https://cdn.shopify.com/videos/c/o/v/764c6cc569da4fe7a2efb94aa014a305.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, filter: 'brightness(0.7)' }}
        />
        <div className="promo-content" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="promo-title">TAKE YOU PLACES</h2>
          <div className="promo-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/men')}>
              SHOP MEN
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/women')}>
              SHOP WOMEN
            </button>
          </div>
        </div>
      </section>

      {/* Outdoor Section */}
      <section className="promo promo-outdoor" style={{ position: 'relative', overflow: 'hidden' }}>
        <video
          src="https://cdn.shopify.com/videos/c/o/v/1c01bd181a90423da8a674f0685fdc80.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, filter: 'brightness(0.7)' }}
        />
        <div className="promo-content" style={{ position: 'relative', zIndex: 1 }}>
          <button className="btn btn-primary" onClick={() => navigate('/members-club')}>
            EXPLORE NOW
          </button>
        </div>
      </section>

      {/* Gift Card Section */}
      <section className="promo promo-giftcard">
        <div className="promo-content">
          <p className="promo-subtitle">Make 'em happy!</p>
          <h2 className="promo-title">THE GIFT CARD</h2>
          <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
            BUY A CARD
          </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2 className="testimonials-title">WHAT'RE THEY SAYING?</h2>
          
          <div className="testimonials-wrapper">
            <button 
              onClick={prevTestimonial}
              className="nav-button nav-left"
              aria-label="Previous testimonial"
            >
              ‹
            </button>

            <div className="testimonial-card">
              <div className="testimonial-image">
                <img 
                  src={current.image} 
                  alt={current.author}
                />
              </div>

              <div className="testimonial-content">
                <div className="rating">
                  {[...Array(current.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                <h3 className="testimonial-heading">
                  "{current.title}"
                </h3>

                <p className="testimonial-text">
                  {current.text}
                </p>

                <p className="testimonial-author">
                  {current.author} <span className="smiley">☺</span>
                </p>

                <div className="navigation-dots">
                  <button 
                    onClick={prevTestimonial}
                    className="dot-button"
                    aria-label="Previous"
                  >
                    ‹
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="dot-button"
                    aria-label="Next"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={nextTestimonial}
              className="nav-button nav-right"
              aria-label="Next testimonial"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section
        style={{
          background: '#d4ff00',
          padding: '60px 40px',
          borderTop: '1px solid #000',
          borderBottom: '1px solid #000'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
          <span style={{ fontSize: 28 }}>◎</span>
          <span style={{ fontSize: 28 }}>✦</span>
          <span style={{ fontSize: 28 }}>◯</span>
        </div>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-block',
              background: '#ff5a7b',
              transform: 'rotate(-3deg)',
              padding: '10px 16px',
              marginRight: 12,
              fontWeight: 800,
              letterSpacing: 1
            }}
          >
            GOOD SHOES
          </div>
          <span style={{ fontSize: 42, fontWeight: 800 }}>
            WILL TAKE YOU TO GOOD PLACES
          </span>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-item">
          <div className="feature-icon">🚚</div>
          <div className="feature-text">
            <h4>Free shipping</h4>
            <p>Free shipping for all orders.</p>
          </div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">💵</div>
          <div className="feature-text">
            <h4>Cash on delivery</h4>
            <p>Cash on delivery at Zero Cost.</p>
          </div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">↩️</div>
          <div className="feature-text">
            <h4>Easy return</h4>
            <p>Free 7 day Return and Exchange.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
