import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, X, Phone, Car } from "lucide-react";
import { BUSINESS_NAME, PHONE_NUMBER, PHONE_NUMBER_TEL, buildWhatsAppLink } from "../config.js";

export default function MobileMenu({ onClose, servicesLinks, locationLinks }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="mobile-menu__header">
        <span className="brand" style={{ color: "var(--text-on-dark)" }}>
          <span className="brand__mark">
            <Car size={18} strokeWidth={2.4} />
          </span>
          {BUSINESS_NAME}
        </span>
        <button className="hamburger" style={{ display: "flex" }} onClick={onClose} aria-label="Close menu">
          <X size={22} />
        </button>
      </div>

      <div className="mobile-menu__body">
        <NavLink to="/" className="mobile-link" onClick={onClose} end>
          Home
        </NavLink>

        <button
          className="mobile-toggle"
          onClick={() => setServicesOpen((v) => !v)}
          aria-expanded={servicesOpen}
        >
          Services
          <ChevronDown
            size={18}
            style={{ transform: servicesOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}
          />
        </button>
        {servicesOpen && (
          <div className="mobile-submenu">
            {servicesLinks.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={onClose}>
                {link.label}
              </NavLink>
            ))}
          </div>
        )}

        <button
          className="mobile-toggle"
          onClick={() => setLocationsOpen((v) => !v)}
          aria-expanded={locationsOpen}
        >
          Locations
          <ChevronDown
            size={18}
            style={{ transform: locationsOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}
          />
        </button>
        {locationsOpen && (
          <div className="mobile-submenu">
            {locationLinks.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={onClose}>
                {link.label}
              </NavLink>
            ))}
          </div>
        )}

        <NavLink to="/fleet" className="mobile-link" onClick={onClose}>
          Fleet
        </NavLink>
        <NavLink to="/about" className="mobile-link" onClick={onClose}>
          About Us
        </NavLink>
        <NavLink to="/blog" className="mobile-link" onClick={onClose}>
          Blog
        </NavLink>
        <NavLink to="/contact" className="mobile-link" onClick={onClose}>
          Contact Us
        </NavLink>

        <a href={`tel:${PHONE_NUMBER_TEL}`} className="mobile-link">
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Phone size={16} /> {PHONE_NUMBER}
          </span>
        </a>

        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold btn-block mobile-menu__cta"
        >
          Book Now on WhatsApp
        </a>
      </div>
    </div>
  );
}
