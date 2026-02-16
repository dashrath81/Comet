import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { filterByCategory } from '../redux/productsSlice';
import { addToCart, openCart } from '../redux/cartSlice';
import QuickAddModal from '../components/QuickAddModal';
import './MembersClubPage.css';

function MembersClubPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=600&fit=crop",
      rating: 5,
      title: "MEMBER'S CLUB IS ABSOLUTELY WORTH IT!",
      text: "Being a member has given me access to exclusive designs that I can't find anywhere else. The quality is exceptional and the service is top-notch!",
      author: "RAJESH K."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
      rating: 5,
      title: "EXCLUSIVE ACCESS TO PREMIUM SNEAKERS!",
      text: "The Member's Club collection is incredible! I love getting early access to new drops and the exclusive colorways. Best decision I've made!",
      author: "NEHA D."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop",
      rating: 5,
      title: "PREMIUM QUALITY AND EXCLUSIVE DESIGNS!",
      text: "Every pair I've bought from the Member's Club has exceeded my expectations. The attention to detail and craftsmanship is outstanding!",
      author: "VIKRAM S."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=600&fit=crop",
      rating: 5,
      title: "BEST SNEAKER MEMBERSHIP EVER!",
      text: "I've tried other sneaker clubs but nothing compares to Comet's Member's Club. The exclusive releases and member perks are amazing!",
      author: "POOJA M."
    }
  ];

  useEffect(() => {
    dispatch(filterByCategory('all'));
  }, [dispatch]);

  // Filter products for Member's Club
  const membersClubProducts = products.filter(
    (product) => product.type === 'members-club'
  );

  // Split products into sections
  const keepItChillProducts = membersClubProducts.slice(0, 4);
  const sneakersProducts = membersClubProducts.slice(4, 20);

  const handleQuickAdd = (product) => {
    if (!isAuthenticated) {
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/signup');
      return;
    }
    setSelectedProduct(product);
    setIsQuickAddOpen(true);
  };

  const handleAddToCart = (product, size) => {
    if (!isAuthenticated) {
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/signup');
      return;
    }
    dispatch(addToCart({ product, size }));
    dispatch(openCart());
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonialData = testimonials[currentTestimonial];

  return (
    <div className="members-club-page">
      {/* Banner Section */}
      <div className="members-banner">
        <img 
          src="https://www.wearcomet.com/cdn/shop/files/category_ratio_web_mc_1_-min_3eefd361-2c81-4547-b572-4aac99f03fb6_2000x.jpg?v=1758803533" 
          alt="Member's Club Banner" 
          className="banner-image"
        />
      </div>

      {/* Keep It Chill Section */}
      <div className="members-section">
        <div className="members-section-header">
          <h2>KEEP IT CHILL</h2>
        </div>
        <div className="members-products-grid">
          {keepItChillProducts.map((product) => (
            <div key={product.id} className="members-product-card">
              <div className="members-product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="members-product-info">
                <div className="members-product-brand">{product.brand}</div>
                <div className="members-product-name">{product.name}</div>
                <div className="members-product-price-container">
                  <div className="members-product-price">₹ {product.price}</div>
                  <button 
                    className="members-add-to-cart-btn" 
                    aria-label="Add to cart"
                    onClick={() => handleQuickAdd(product)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sneakers Section */}
      <div className="members-section">
        <div className="members-section-header">
          <h2>SNEAKERS</h2>
        </div>
        <div className="members-products-grid">
          {sneakersProducts.map((product) => (
            <div key={product.id} className="members-product-card">
              <div className="members-product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="members-product-info">
                <div className="members-product-brand">{product.brand}</div>
                <div className="members-product-name">{product.name}</div>
                <div className="members-product-price-container">
                  <div className="members-product-price">₹ {product.price}</div>
                  <button 
                    className="members-add-to-cart-btn" 
                    aria-label="Add to cart"
                    onClick={() => handleQuickAdd(product)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* As Appreciated On Section */}
      <div className="as-appreciated-section">
        <h3>AS APPRECIATED ON</h3>
        <div className="brand-logos">
          <div className="brand-logo">GQ</div>
          <div className="brand-logo">COSMOPOLITAN</div>
          <div className="brand-logo">ELLE</div>
          <div className="brand-logo">REFINERY29</div>
          <div className="brand-logo">GRAZIA</div>
          <div className="brand-logo">VOGUE</div>
        </div>
      </div>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2 className="testimonials-title">WHAT MEMBERS SAY ABOUT US</h2>
          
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
                  src={currentTestimonialData.image} 
                  alt={currentTestimonialData.author}
                />
              </div>

              <div className="testimonial-content">
                <div className="rating">
                  {[...Array(currentTestimonialData.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                <h3 className="testimonial-heading">
                  "{currentTestimonialData.title}"
                </h3>

                <p className="testimonial-text">
                  {currentTestimonialData.text}
                </p>

                <p className="testimonial-author">
                  {currentTestimonialData.author} <span className="smiley">☺</span>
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

      {/* Gift Card Banner */}
      <div className="gift-card-banner">
        <div className="gift-card-content">
          <div className="gift-card-image">
            <img 
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80" 
              alt="Gift Card" 
            />
          </div>
          <div className="gift-card-text">
            <h2>MAKE SOMEBODY</h2>
            <h2 className="highlight">THE GIFT CARD!</h2>
            <button className="shop-now-btn" onClick={() => navigate('/checkout')}>SHOP NOW</button>
          </div>
        </div>
      </div>

      {/* Footer Tagline */}
      <div className="footer-tagline">
        <h2>GOOD SHOES</h2>
        <h3>WILL TAKE YOU TO GOOD PLACES</h3>
      </div>

      {/* Quick Add Modal */}
      <QuickAddModal 
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        product={selectedProduct}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default MembersClubPage;
