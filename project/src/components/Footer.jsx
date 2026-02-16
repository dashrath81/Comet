import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-banner">
        <h3>GOOD SHOES</h3>
        <h2>WILL TAKE YOU TO GOOD PLACES</h2>
      </div>

      <div className="footer-content">
        <div className="footer-section">
          <h4>GET IN TOUCH</h4>
          <p>3F SM City Sucat, Muntinlupa, Philippines</p>
          <p>Email: wearcomet@gmail.com</p>
          <p>Mobile: 09279538899</p>
          <p>Monday to Friday: 10am to 9pm</p>
          <p>Saturday to Sunday: 10am to 9pm</p>
        </div>

        <div className="footer-section">
          <h4>SOCIAL</h4>
          <ul>
            <li><a href="#facebook">Facebook</a></li>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#tiktok">TikTok</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>ABOUT US</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#media">The Media</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>QUICK LINKS</h4>
          <ul>
            <li><a href="#delivery">Delivery Information</a></li>
            <li><a href="#payment">Payment Options</a></li>
            <li><a href="#returns">Returns & Refund Policy</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>REACH US</h4>
          <p>Contact us through our website, social media channels, or visit our store.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>2025 WEARCOMET. Online sneaker at Comet Philippines</p>
      </div>
    </footer>
  );
}

export default Footer;
