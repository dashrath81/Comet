import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setProducts } from './redux/productsSlice';
import data from './db.json';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenPage from './pages/MenPage';
import WomenPage from './pages/WomenPage';
import BrandsPage from './pages/BrandsPage';
import OutletPage from './pages/OutletPage';
import AboutPage from './pages/AboutPage';
import CheckoutPage from './pages/CheckoutPage';
import DropsPage from './pages/DropsPage';
import MembersClubPage from './pages/MembersClubPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    const loaded = data?.products || [];
    dispatch(setProducts(loaded));
  }, [dispatch]);

  // Hide header and footer on auth pages
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="App">
      {!isAuthPage && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/men" element={<MenPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/drops" element={<DropsPage />} />
        <Route path="/members-club" element={<MembersClubPage />} />
        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/outlet" element={<OutletPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
