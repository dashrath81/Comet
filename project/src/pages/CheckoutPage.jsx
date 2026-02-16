import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './CheckoutPage.css';

function CheckoutPage() {
  const cartItems = useSelector((state) => state.cart.items);
  const [couponCode, setCouponCode] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Gujarat');
  const [pinCode, setPinCode] = useState('');
  const [phone, setPhone] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [billingAddress, setBillingAddress] = useState('same');
  const [showCoupons, setShowCoupons] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 0; // Free shipping
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + shipping + tax;

  const handleApplyCoupon = () => {
    // Handle coupon application
    console.log('Applying coupon:', couponCode);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle checkout submission
    console.log('Processing payment...');
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        {/* Left Side - Form */}
        <div className="checkout-form-section">
          <div className="checkout-header">
            <Link to="/" className="checkout-logo">
              <h1>COMET</h1>
            </Link>
          </div>

          {/* Coupons Section */}
          <div className="checkout-section">
            <div 
              className="coupon-toggle"
              onClick={() => setShowCoupons(!showCoupons)}
            >
              <span className="coupon-icon">🎟️</span>
              <span>All coupons</span>
              <span className={`arrow ${showCoupons ? 'up' : 'down'}`}>▼</span>
            </div>
            
            {showCoupons && (
              <div className="coupon-list">
                <div className="coupon-item">
                  <div className="coupon-code">FLAT400</div>
                  <div className="coupon-desc">Get FLAT 400 OFF</div>
                  <button className="apply-coupon-btn">Apply</button>
                </div>
              </div>
            )}
          </div>

          {/* Contact Section */}
          <div className="checkout-section">
            <div className="section-header">
              <h2>Contact</h2>
              <Link to="/login" className="sign-in-link">Sign in</Link>
            </div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="checkout-input"
            />
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Email and Whatsapp me with news and exciting offers</span>
            </label>
          </div>

          {/* Delivery Section */}
          <div className="checkout-section">
            <h2>Delivery</h2>
            <div className="form-group">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="checkout-select"
              >
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </select>
            </div>

            <div className="form-row">
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="checkout-input"
              />
              <input
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="checkout-input"
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="checkout-input"
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                value={apartment}
                onChange={(e) => setApartment(e.target.value)}
                className="checkout-input"
              />
            </div>

            <div className="form-row-three">
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="checkout-input"
              />
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="checkout-select"
              >
                <option value="Gujarat">Gujarat</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Delhi">Delhi</option>
                <option value="Karnataka">Karnataka</option>
              </select>
              <input
                type="text"
                placeholder="PIN code"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                className="checkout-input"
              />
            </div>

            <div className="form-group">
              <input
                type="tel"
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="checkout-input"
              />
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
              />
              <span>Save this information for next time</span>
            </label>
          </div>

          {/* Shipping Method */}
          <div className="checkout-section">
            <h2>Shipping method</h2>
            <p className="shipping-note">Enter your shipping address to view available shipping methods.</p>
          </div>

          {/* Payment Section */}
          <div className="checkout-section">
            <h2>Payment</h2>
            <p className="payment-note">All transactions are secure and encrypted.</p>

            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="razorpay"
                  checked={paymentMethod === 'razorpay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-details">
                  <span>Razorpay Secure (UPI, Cards, Int'l Cards, Wallets)</span>
                  <div className="payment-icons">
                    <img src="https://cdn.razorpay.com/static/assets/logo/payment.svg" alt="Payment methods" />
                  </div>
                </div>
              </label>

              {paymentMethod === 'razorpay' && (
                <div className="payment-info-box">
                  <div className="payment-redirect-info">
                    <div className="redirect-icon">💳</div>
                    <p>After clicking "Pay now", you will be redirected to Razorpay Secure (UPI, Cards, Int'l Cards, Wallets) to complete your purchase securely.</p>
                  </div>
                </div>
              )}

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="comet-pay"
                  checked={paymentMethod === 'comet-pay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-details">
                  <span>Comet Pay Later: No Cost EMI on UPI</span>
                  <span className="payment-badge">EMI</span>
                </div>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-details">
                  <span>Cash on Delivery (COD)</span>
                </div>
              </label>
            </div>
          </div>

          {/* Billing Address */}
          <div className="checkout-section">
            <h2>Billing address</h2>
            <div className="billing-options">
              <label className="billing-option">
                <input
                  type="radio"
                  name="billing"
                  value="same"
                  checked={billingAddress === 'same'}
                  onChange={(e) => setBillingAddress(e.target.value)}
                />
                <span>Same as shipping address</span>
              </label>
              <label className="billing-option">
                <input
                  type="radio"
                  name="billing"
                  value="different"
                  checked={billingAddress === 'different'}
                  onChange={(e) => setBillingAddress(e.target.value)}
                />
                <span>Use a different billing address</span>
              </label>
            </div>
          </div>

          {/* Pay Now Button */}
          <button className="pay-now-btn" onClick={handleSubmit}>
            Pay now
          </button>

          {/* Footer Links */}
          <div className="checkout-footer-links">
            <Link to="/refund-policy">Refund policy</Link>
            <Link to="/shipping">Shipping</Link>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms of service</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="checkout-summary-section">
          <div className="order-summary">
            {/* Cart Items */}
            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div key={`${item.productId}-${item.size}-${index}`} className="summary-item">
                  <div className="summary-item-image-wrapper">
                    <img src={item.image} alt={item.name} className="summary-item-image" />
                    <span className="summary-item-quantity">{item.quantity}</span>
                  </div>
                  <div className="summary-item-details">
                    <h4>{item.name}</h4>
                    <p>Hazelnut / {item.size}</p>
                  </div>
                  <div className="summary-item-price">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>

            {/* Discount Code */}
            <div className="discount-code-section">
              <input
                type="text"
                placeholder="Discount code or gift card"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="discount-input"
              />
              <button onClick={handleApplyCoupon} className="apply-btn">
                Apply
              </button>
            </div>

            {/* Price Breakdown */}
            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="price-row">
                <span>Shipping 🛈</span>
                <span className="shipping-link">Enter shipping address</span>
              </div>
              <div className="price-row">
                <span>GST (18%)</span>
                <span>₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="price-row total-row">
                <span className="total-label">Total</span>
                <div className="total-amount-section">
                  <span className="currency">INR</span>
                  <span className="total-amount">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
