import React from 'react';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      {/* Hero Video Section */}
      <div className="about-hero">
        <div className="video-container">
          <video 
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source 
              src="https://www.wearcomet.com/cdn/shop/videos/c/vp/31e694bb1999460297e53b5997a59b6a/31e694bb1999460297e53b5997a59b6a.HD-1080p-2.5Mbps-27095226.mp4?v=0" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      {/* Craftsmanship Section */}
      <section className="craftsmanship-section">
        <div className="section-content">
          <p className="section-label">OUR PHILOSOPHY</p>
          <h2 className="section-title">CRAFTSMANSHIP</h2>
          <p className="section-description">
            At Comet, we believe that every sneaker tells a story. Our philosophy is rooted in the art of 
            craftsmanship, where every stitch, every material, and every design choice is made with precision 
            and care. We don't just sell sneakers—we curate experiences.
          </p>
          <p className="section-text">
            We travel the world to source the finest materials and partner with artisans who share our 
            passion for quality. From the initial sketch to the final product, we ensure that every pair 
            of sneakers meets our exacting standards. Our commitment to craftsmanship means that when 
            you wear Comet, you're wearing a piece of art.
          </p>
          <button className="learn-more-btn">LEARN MORE</button>
        </div>
      </section>

      {/* Our Ethos Section */}
      <section className="ethos-section">
        <div className="ethos-content">
          <div className="ethos-image">
            <img 
              src="https://www.wearcomet.com/cdn/shop/files/our-story-desktop_800x.gif?v=1689657733" 
              alt="Our Ethos" 
            />
          </div>
          <div className="ethos-text">
            <p className="section-label">OUR ETHOS</p>
            <h2 className="section-title">NEVER SHY, NEVER SORRY</h2>
            <p className="ethos-description">
              We believe in bold choices and unapologetic style. At Comet, we encourage you to express 
              yourself without hesitation. Whether you're rocking classic whites or vibrant statement pieces, 
              we celebrate individuality and confidence.
            </p>
            <p className="ethos-description">
              Our ethos is simple: be fearless in your fashion choices. Don't blend in when you were born 
              to stand out. Every sneaker in our collection is designed to empower you to walk with confidence 
              and make your mark on the world.
            </p>
            <p className="ethos-description">
              We're not just about looking good—we're about feeling unstoppable. When you step into a pair 
              of Comets, you're not just wearing shoes; you're making a statement. Never shy, never sorry—
              that's the Comet way.
            </p>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section">
        <div className="founders-content">
          <div className="founders-text">
            <p className="section-label">BUILT BY</p>
            <h2 className="section-title">NOTE FROM THE FOUNDERS</h2>
            <p className="founders-description">
              "We started Comet with a simple mission: to make premium sneakers accessible to everyone. 
              Growing up, we were always fascinated by sneaker culture but frustrated by the limited options 
              and sky-high prices. We knew there had to be a better way."
            </p>
            <p className="founders-description">
              "After years of working in the fashion industry, we decided to take the leap and create 
              something of our own. We wanted to build a brand that stood for quality, authenticity, and 
              community. A brand that didn't just sell products but created experiences."
            </p>
            <p className="founders-description">
              "Today, Comet is more than just a sneaker store—it's a movement. We're building a community 
              of sneaker enthusiasts who share our passion for great design and exceptional quality. Thank 
              you for being part of our journey."
            </p>
            <p className="founders-signature">- Rohan & Arjun</p>
          </div>
          <div className="founders-image">
            <img 
              src="https://www.wearcomet.com/cdn/shop/files/Mask_group_1_800x.png?v=1711967913" 
              alt="Founders" 
            />
          </div>
        </div>
      </section>

      {/* Tagline Banner */}
      <section className="tagline-banner">
        <div className="tagline-content">
          <h2 className="tagline-text">
            <span className="tagline-highlight">GOOD SHOES</span> WILL TAKE YOU TO GOOD PLACES
          </h2>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3 className="feature-title">FREE SHIPPING</h3>
            <p className="feature-description">On orders above ₹2,999</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">↩️</div>
            <h3 className="feature-title">EASY RETURNS</h3>
            <p className="feature-description">30-day return policy</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">SECURE PAYMENTS</h3>
            <p className="feature-description">100% secure transactions</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;



