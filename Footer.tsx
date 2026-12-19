import { Link } from "react-router-dom";
import { Camera, Share2, Send, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col footer__col--brand">
          <div className="footer__brand">
            <span className="footer__mark">A</span>
            <span className="serif footer__name">Afro አፍሮ</span>
          </div>
          <p className="footer__tagline">
            An Ethiopian beauty house devoted to hairstyling, makeup artistry,
            and nail craft — in the heart of the city.
          </p>
          <div className="footer__social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Camera size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Share2 size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <Send size={18} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Explore</h4>
          <ul className="footer__list">
            <li><Link to="/hairstyles">Hairstyling</Link></li>
            <li><Link to="/makeup">Makeup</Link></li>
            <li><Link to="/nails">Nails</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Visit Us</h4>
          <ul className="footer__list footer__list--contact">
            <li>
              <MapPin size={16} />
              <span>Bole Road<br />Addis Ababa, Ethiopia</span>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+251911234567">+251 91 123 4567</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:hello@afrosalon.et">hello@afrosalon.et</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Opening Hours</h4>
          <ul className="footer__list footer__list--hours">
            <li><span>Tue – Fri</span><span>9:00 – 19:00</span></li>
            <li><span>Saturday</span><span>9:00 – 18:00</span></li>
            <li><span>Sunday</span><span>10:00 – 16:00</span></li>
            <li><span>Monday</span><span>Closed</span></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} Afro አፍሮ Beauty Salon. All rights reserved.</p>
          <p>Crafted with care for beautiful moments.</p>
        </div>
      </div>
    </footer>
  );
}
