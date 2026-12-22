import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            Seat<span className="brand-accent">IRL</span>
          </div>
          <p className="subtle" style={{ margin: "4px 0 0" }}>
            Real-time theatre seat booking with instant holds &amp; checkout.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/" className="footer-link">
            Seats
          </Link>
          <Link to="/bookings" className="footer-link">
            My Bookings
          </Link>
          <Link to="/login" className="footer-link">
            Account
          </Link>
        </nav>

        <div className="footer-meta">
          <span className="subtle">© {year} SeatIRL</span>
          <span className="footer-dot" aria-hidden="true">
            •
          </span>
          <span className="subtle">Demo Mode · No real payments</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
