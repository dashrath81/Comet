import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { filterByCategory } from '../redux/productsSlice';
import { addToCart, openCart } from '../redux/cartSlice';
import QuickAddModal from '../components/QuickAddModal';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './MenPage.css';

function MenPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const testimonials = [
    {
      id: 1,
      image: "https://www.wearcomet.com/cdn/shop/files/18-min_bc29bb1b-d01d-4562-8c62-95776caa4e18.jpg?v=1744046844&width=500",
      rating: 5,
      title: "MOST COMFORTABLE SNEAKERS I'VE EVER OWNED!",
      text: "These shoes are incredibly comfortable! I can wear them all day without any discomfort. The cushioning is perfect and the quality is outstanding. Worth every penny!",
      author: "ANKIT P."
    },
    {
      id: 2,
      image: "https://www.wearcomet.com/cdn/shop/files/6_1_-min_267b6db7-38bc-4c22-95d1-aa701b642057.jpg?v=1744046786&width=500",
      rating: 5,
      title: "STYLISH AND DURABLE - PERFECT COMBINATION!",
      text: "I've been wearing these for months now and they still look brand new. The design is sleek and modern, and they go with everything. Best sneaker purchase I've made!",
      author: "RAHUL K."
    },
    {
      id: 3,
      image: "https://www.wearcomet.com/cdn/shop/files/9-min_04d638ec-b354-421e-aea7-2408b78ae9e1.jpg?v=1744047653&width=500",
      rating: 5,
      title: "EXCEEDED ALL MY EXPECTATIONS!",
      text: "The quality is exceptional! These shoes are lightweight yet sturdy. The fit is perfect and they're so comfortable for walking. I've already recommended them to all my friends!",
      author: "PRIYA S."
    },
    {
      id: 4,
      image: "https://www.wearcomet.com/cdn/shop/files/16-min_125e37de-e6c9-4b04-9eaa-52ccb63caf23.jpg?v=1744046863&width=500",
      rating: 5,
      title: "GREAT VALUE FOR MONEY!",
      text: "Amazing sneakers at an affordable price! The build quality is solid and they look premium. I get compliments every time I wear them. Definitely buying another pair!",
      author: "SANNY M."
    }
  ];

  useEffect(() => {
    dispatch(filterByCategory('men'));
  }, [dispatch]);

  const categories = [
    { id: 'all', name: 'VIEW ALL' },
    { id: 'drops', name: 'DROPS' },
    { id: 'aeon', name: 'AEON' },
    { id: 'alter', name: 'ALTER' },
    { id: 'members-club', name: "MEMBER'S CLUB" },
    { id: 'x-lows', name: 'X LOWS' }
  ];

  let menProducts = products
    .filter((product) => product.category === 'men')
    .filter((product) => selectedType === 'all' || product.type === selectedType)
    .filter((product) => {
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.brand?.toLowerCase().includes(query) ||
        product.colors?.some(c => c.toLowerCase().includes(query))
      );
    });

  // Sort products based on sortBy
  if (sortBy === 'price-low-high') {
    menProducts = [...menProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high-low') {
    menProducts = [...menProducts].sort((a, b) => b.price - a.price);
  }

  const handleCategoryClick = (typeId) => {
    setSelectedType(typeId);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };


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

  const getColorStyle = (color) => {
    const colorMap = {
      'Green': '#4CAF50',
      'White': '#FFFFFF',
      'Red': '#F44336',
      'Blue': '#2196F3',
      'Black': '#000000',
      'Orange': '#FF9800',
      'Navy': '#001F3F',
      'Grey': '#9E9E9E',
      'Gray': '#9E9E9E',
      'Brown': '#795548',
      'Beige': '#F5F5DC',
      'Yellow': '#FFEB3B',
      'Pink': '#E91E63',
    };
    return colorMap[color] || '#CCCCCC';
  };

  return (
    <div className="men-page">
      {/* Banner Section */}
      <div className="men-banner">
        <img 
          src="https://www.wearcomet.com/cdn/shop/files/Desktop_Men-min_4d725bf6-73e0-4c48-a687-0e9b43facc6c_2000x.jpg?v=1752951181" 
          alt="Men's Collection Banner" 
          className="banner-image"
        />
      </div>

      {/* Category Filter Section */}
      <div className="category-filter-section">
        <div className="category-filter-container">
          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-tab ${
                  selectedType === category.id ? 'active' : ''
                }`}
                onClick={() => handleCategoryClick(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Search Bar */}
          <div className="search-wrapper">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery('')}>
                <i className="bi bi-x"></i>
              </button>
            )}
          </div>

          <div className="sort-dropdown">
            <label htmlFor="sort-select">SORT BY:</label>
            <select id="sort-select" value={sortBy} onChange={handleSortChange}>
              <option value="default">Default</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="products-section">
        <div className="section-header">
          <h2>
            {selectedType === 'all' 
              ? 'ALL SHOES' 
              : categories.find(c => c.id === selectedType)?.name.toUpperCase()}
          </h2>
          <span className="product-count">
            {menProducts.length} Products
          </span>
        </div>

        {menProducts.length === 0 ? (
          <div className="no-products">
            <i className="bi bi-search" style={{ fontSize: '48px', color: '#ccc' }}></i>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="products-grid">
          {menProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <div className="product-name">{product.name}</div>
                <div className="product-colors">
                  {product.colors.map((color, index) => (
                    <div
                      key={index}
                      className="color-dot"
                      style={{ backgroundColor: getColorStyle(color) }}
                      title={color}
                    />
                  ))}
                </div>
                <div className="product-price-container">
                  <div className="product-price">{product.price}</div>
                  <button 
                    className="add-to-cart-btn" 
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
        )}
      </div>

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

export default MenPage;