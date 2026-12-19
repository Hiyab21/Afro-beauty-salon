import { NavLink, Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/hairstyles", label: "Hairstyles" },
  { to: "/makeup", label: "Makeup" },
  { to: "/nails", label: "Nails" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Afro Beauty Salon home">
          <span className="nav__brand-mark">አ</span>
          <span className="nav__brand-text">
            <span className="nav__brand-name">Afro</span>
            <span className="nav__brand-amharic">አፍሮ</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `nav__link ${isActive ? "nav__link--active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact#book" className="btn btn--primary nav__cta">
          <CalendarDays size={15} />
          Book Now
        </Link>
      </div>
    </header>
  );
}
