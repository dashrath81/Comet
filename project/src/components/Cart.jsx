import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateQuantity, removeFromCart, closeCart } from '../redux/cartSlice';
import './Cart.css';

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: cartItems, isOpen } = useSelector((state) => state.cart);

  const handleUpdateQuantity = (productId, size, change) => {
    dispatch(updateQuantity({ productId, size, change }));
  };

  const handleRemoveItem = (productId, size) => {
    dispatch(removeFromCart({ productId, size }));
  };

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleCheckout = () => {
    dispatch(closeCart());
    navigate('/checkout');
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={handleClose}></div>}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>CART</h2>
          <button className="close-btn" onClick={handleClose}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            cartItems.map((item, index) => (
              <div key={`${item.productId}-${item.size}-${index}`} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <div>
                      <h3>{item.brand}</h3>
                      <p className="cart-item-name">{item.name}</p>
                    </div>
                    <button 
                      className="remove-item-btn" 
                      onClick={() => handleRemoveItem(item.productId, item.size)}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="cart-item-size">SIZE: {item.size}</p>
                  <div className="quantity-controls">
                    <button onClick={() => handleUpdateQuantity(item.productId, item.size, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleUpdateQuantity(item.productId, item.size, 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-price">
                  ₹ {item.price.toLocaleString('en-IN')}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-info">
            <p>Free 7 day Returns & Exchanges  •  Free Shipping</p>
          </div>
          <div className="cart-total">
            <span>TOTAL :</span>
            <span className="total-amount">₹ {total.toLocaleString('en-IN')}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>CHECK OUT</button>
        </div>
      </div>
    </>
  );
}

export default Cart;
