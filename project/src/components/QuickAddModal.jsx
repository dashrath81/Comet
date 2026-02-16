import { useState } from 'react';
import './QuickAddModal.css';

function QuickAddModal({ isOpen, onClose, product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const sizes = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  const handleSelectSize = () => {
    if (selectedSize) {
      onAddToCart(product, selectedSize);
      setSelectedSize(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="quick-add-overlay" onClick={onClose}></div>
      <div className="quick-add-modal">
        <button className="quick-add-close" onClick={onClose}>✕</button>
        
        <div className="quick-add-header">
          <span className="bag-icon">🛍️</span>
          <h3>QUICK ADD</h3>
        </div>

        <div className="quick-add-content">
          <h4>Size</h4>
          <div className="size-grid">
            {sizes.map((size) => (
              <button
                key={size}
                className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => handleSizeSelect(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button 
          className="select-size-btn" 
          onClick={handleSelectSize}
          disabled={!selectedSize}
        >
          Select Size
        </button>
      </div>
    </>
  );
}

export default QuickAddModal;
