import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart, openCart } from '../redux/cartSlice';
import QuickAddModal from '../components/QuickAddModal';
import './DropsPage.css';

function DropsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Featured drops - 4 exclusive products
  const drops = [
    {
      id: 101,
      name: "X LOWS 'MONOPOLY' STANDARD EDITION",
      brand: "COMET",
      price: 5299,
      category: "drops",
      image: "https://www.wearcomet.com/cdn/shop/files/lateral_1_-min_8413eac7-38c7-4ab3-b983-d28f1b33a45c.jpg?v=1737452927&width=1946",
      colors: ["Hazelnut", "Cream"],
      sizes: [6, 7, 8, 9, 10, 11, 12],
      releaseDate: "January 15, 2025",
      tagline: "Putting Indian Streets on Monopoly, and Monopoly on Indian Feet.",
      description: "For 90 years, Monopoly has brought families together across creating connections that span generations. At Comet, as shapers of the Indian sneaker culture, we wanted to create something closer to home. To truly dive into the nostalgia and pure excitement of play that we all grew up with. The first ever sneaker to have a Monopoly board printed on it. No other reason we're building a hotel on Linking Road or charging rent for owning Connaught Place - the only Monopoly board in the world to have these.",
      editions: [
        "STANDARD EDITION",
        "FRIENDS & FAMILY EDITION"
      ],
      editionNote: "Note: The Monopoly board, metal dice and token only comes in the Friends and Family edition.",
      features: [
        "Premium suede and leather upper",
        "Monopoly-inspired colorway",
        "Cushioned midsole for all-day comfort",
        "Durable rubber outsole",
        "Limited edition release"
      ],
      stock: "Limited Stock"
    },
    {
      id: 102,
      name: "X LOWS 'MAD SCIENTIST' EDITION",
      brand: "COMET",
      price: 4999,
      category: "drops",
      image: "https://www.wearcomet.com/cdn/shop/files/lateral_3_-min_062b9ed9-3d8e-47c1-85e4-dd2772ed17f9.jpg?v=1744801505&width=1946",
      colors: ["Navy", "Grey", "White"],
      sizes: [6, 7, 8, 9, 10, 11, 12],
      releaseDate: "January 20, 2025",
      tagline: "Where Science Meets Street Style.",
      description: "A bold experiment in sneaker design that pushes the boundaries of conventional footwear. The Mad Scientist edition represents our commitment to innovation and creativity. Featuring a unique blend of premium materials and cutting-edge design elements, this sneaker is for those who dare to be different. The experimental colorway combines navy, grey, and white in unexpected ways, creating a visual masterpiece that stands out in any crowd.",
      editions: [
        "STANDARD EDITION"
      ],
      editionNote: "Limited quantities available. Each pair comes with exclusive Mad Scientist packaging.",
      features: [
        "Experimental design aesthetic",
        "Mixed material construction",
        "Enhanced breathability",
        "Responsive cushioning",
        "Exclusive colorway"
      ],
      stock: "Dropping Soon"
    },
    {
      id: 103,
      name: "AEON 'HERITAGE' PACK",
      brand: "COMET",
      price: 4799,
      category: "drops",
      image: "https://www.wearcomet.com/cdn/shop/files/lateral-min_a5d4200b-4479-44b0-9ec4-706ad5bb7899.jpg?v=1720152292&width=533",
      colors: ["Brown", "Cream"],
      sizes: [6, 7, 8, 9, 10, 11, 12],
      releaseDate: "January 25, 2025",
      tagline: "Honoring the Past, Defining the Future.",
      description: "The Heritage Pack pays homage to the timeless designs that shaped sneaker culture while incorporating modern craftsmanship and comfort. Each pair is meticulously crafted from premium leather, showcasing the rich brown and cream colorway that evokes nostalgia and sophistication. This collection represents our roots and our journey in creating footwear that transcends trends. Perfect for those who appreciate classic aesthetics with contemporary comfort.",
      editions: [
        "HERITAGE EDITION"
      ],
      editionNote: "Pre-order now to secure your pair. Ships with premium Heritage Pack box and certificate of authenticity.",
      features: [
        "Premium leather construction",
        "Vintage-inspired design",
        "Padded collar and tongue",
        "Classic gum rubber sole",
        "Heritage branding details"
      ],
      stock: "Pre-Order Now"
    },
    {
      id: 104,
      name: "ALTER 'FUTURE TECH' EDITION",
      brand: "COMET",
      price: 5499,
      category: "drops",
      image: "https://www.wearcomet.com/cdn/shop/files/lateral-min_f5bd769d-86e7-43c4-bf69-9c1928059d07.jpg?v=1727439551&width=1946",
      colors: ["Black", "White", "Silver"],
      sizes: [6, 7, 8, 9, 10, 11, 12],
      releaseDate: "February 1, 2025",
      tagline: "Step Into Tomorrow, Today.",
      description: "The Future Tech Edition represents the pinnacle of sneaker innovation. Engineered with advanced materials and cutting-edge technology, this shoe is designed for those who live ahead of the curve. The sleek black, white, and silver colorway embodies modern minimalism while the reflective details ensure you stand out day or night. Every element has been carefully considered to provide maximum comfort, durability, and style. This is not just a sneaker; it's a statement about where footwear is heading.",
      editions: [
        "FUTURE TECH EDITION"
      ],
      editionNote: "Coming soon. Register for early access and be the first to experience the future of footwear.",
      features: [
        "Advanced cushioning technology",
        "Lightweight synthetic upper",
        "Reflective details for visibility",
        "Ergonomic fit system",
        "Next-gen sole technology"
      ],
      stock: "Coming Soon"
    }
  ];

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
    dispatch(addToCart({ product, size }));
    dispatch(openCart());
  };

  return (
    <div className="drops-page">
      {/* Banner Section */}
      <div className="drops-banner">
        <img 
          src="https://www.wearcomet.com/cdn/shop/files/COll_Desktop-min_517c147c-16cc-4a9a-b0d7-b10d32ea5f92.jpg?v=1760183624&width=2000" 
          alt="Drops Collection Banner" 
          className="banner-image"
        />
      </div>

      {/* About Drops Section */}
      <div className="drops-about">
        <div className="about-content">
          <h2>ABOUT OUR DROPS</h2>
          <p>Welcome to COMET Drops - where exclusivity meets innovation. Each drop is a carefully curated release featuring limited-edition sneakers that push the boundaries of design and craftsmanship. These aren't just shoes; they're collectible pieces of art that represent the pinnacle of streetwear culture.</p>
          <p>Our drops feature collaborations, special editions, and innovative designs that you won't find anywhere else. With limited quantities and exclusive releases, each drop is your chance to own something truly special. Don't miss out on these rare opportunities to elevate your sneaker game.</p>
        </div>
      </div>

      {/* Drops Grid */}
      <div className="drops-container">
        <div className="drops-header">
          <h2>LATEST DROPS</h2>
          <p className="drops-subtitle">4 Exclusive Releases Available Now</p>
        </div>

        <div className="drops-grid">
          {drops.map((product) => (
            <div key={product.id} className="drop-card">
              <div className="drop-image-wrapper">
                <img src={product.image} alt={product.name} className="drop-image" />
                <span className="drop-badge">{product.stock}</span>
              </div>
              
              <div className="drop-info">
                <div className="drop-meta">
                  <span className="drop-brand">{product.brand}</span>
                  <span className="drop-date">{product.releaseDate}</span>
                </div>
                
                <h3 className="drop-title">{product.name}</h3>
                
                {product.tagline && (
                  <p className="drop-tagline">{product.tagline}</p>
                )}
                
                <p className="drop-desc">{product.description}</p>
                
                {product.editions && product.editions.length > 0 && (
                  <div className="drop-editions">
                    <span className="editions-label">Editions Available:</span>
                    <div className="editions-list">
                      {product.editions.map((edition, index) => (
                        <span key={index} className="edition-tag">{edition}</span>
                      ))}
                    </div>
                  </div>
                )}

                {product.editionNote && (
                  <p className="edition-note">{product.editionNote}</p>
                )}
                
                <div className="drop-colorway">
                  <span className="colorway-label">Colors:</span>
                  {product.colors.map((color, index) => (
                    <span key={index} className="colorway-item">{color}</span>
                  ))}
                </div>

                <div className="drop-features-list">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-dot">•</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="drop-action">
                  <div className="drop-pricing">
                    <span className="price-label">Price</span>
                    <span className="price-value">₹{product.price.toLocaleString('en-IN')}</span>
                  </div>
                  <button 
                    className="drop-btn"
                    onClick={() => handleQuickAdd(product)}
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="drops-info-section">
          <div className="info-card">
            <div className="info-icon">🚚</div>
            <h3>Free Shipping</h3>
            <p>On all drop releases</p>
          </div>
          <div className="info-card">
            <div className="info-icon">↩️</div>
            <h3>7 Day Returns</h3>
            <p>Easy returns & exchanges</p>
          </div>
          <div className="info-card">
            <div className="info-icon">✓</div>
            <h3>Authentic Guarantee</h3>
            <p>100% genuine products</p>
          </div>
          <div className="info-card">
            <div className="info-icon">⚡</div>
            <h3>Limited Edition</h3>
            <p>Exclusive releases only</p>
          </div>
        </div>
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

export default DropsPage;
