import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../redux/cartSlice';
import { logout } from '../redux/authSlice';
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Cart from './Cart';
import './Header.css';

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleToggleCart = () => {
    dispatch(toggleCart());
  };

  const handleLogout = () => {
    dispatch(logout());
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <>
      <header className="header">
        <nav className="navbar">
          <div className="logo">
            <Link to="/"><h1>COMET</h1></Link>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/men">Men</Link>
            </li>
            <li>
              <Link to="/women">Women</Link>
            </li>
            <li><Link to="/drops">Drops</Link></li>
            <li><Link to="/members-club" className="members-club">Members Club</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>

          <div className="nav-actions">
            <div className="user-menu-container">
              <button 
                className="icon-btn" 
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <i className="bi bi-person"></i>
              </button>
              {showUserMenu && (
                <div className="user-dropdown">
                  {isAuthenticated ? (
                    <>
                      <div className="user-info">
                        <p className="user-name">{user?.name}</p>
                        <p className="user-email">{user?.email}</p>
                      </div>
                      <button onClick={handleLogout} className="dropdown-item">
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        Login
                      </Link>
                      <Link to="/signup" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
            <button className="icon-btn cart" onClick={handleToggleCart}>
              <i className="bi bi-cart"></i>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </nav>
      </header>
      <Cart />
    </>
  );
}

export default Header;
