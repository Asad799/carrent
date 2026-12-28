import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Menu, Phone } from "lucide-react";
import {
  BUSINESS_NAME,
  PHONE_NUMBER,
  PHONE_NUMBER_TEL,
  buildWhatsAppLink,
} from "../config.js";
import MobileMenu from "./MobileMenu.jsx";

const servicesLinks = [
  { label: "Rent a Car Islamabad", to: "/rent-a-car-islamabad" },
  { label: "Pick & Drop Islamabad", to: "/pick-and-drop-islamabad" },
  { label: "Airport Transfer", to: "/airport-transfer-islamabad" },
];

const locationLinks = [
  { label: "Bahria Enclave", to: "/rent-a-car-bahria-enclave" },
  { label: "Park View City Islamabad", to: "/rent-a-car-park-view-city-islamabad" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          {/* ── LOGO + TEXT (dono saath) ── */}
          <NavLink to="/" className="brand" end>
            <img
              src="/asad-logo.png"
              alt="ASAD Rent a Car"
              className="brand-logo__img"
            />
            <span className="brand__text">
              <span className="brand__name">
                {BUSINESS_NAME || "ASAD Rent a Car"}
              </span>
              <span className="brand__tagline">
                Rent a Car & Pick and Drop
              </span>
            </span>
          </NavLink>

          {/* ── DESKTOP NAV ── */}
          <nav className="nav-desktop" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Home
            </NavLink>

            <div className="nav-item">
              <button className="nav-link" type="button" aria-haspopup="true">
                Services <ChevronDown size={15} />
              </button>
              <div className="nav-dropdown">
                {servicesLinks.map((link) => (
                  <NavLink key={link.to} to={link.to}>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="nav-item">
              <button className="nav-link" type="button" aria-haspopup="true">
                Locations <ChevronDown size={15} />
              </button>
              <div className="nav-dropdown">
                {locationLinks.map((link) => (
                  <NavLink key={link.to} to={link.to}>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink
              to="/fleet"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Fleet
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              About Us
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Contact Us
            </NavLink>
          </nav>

          {/* ── ACTIONS ── */}
          <div className="navbar__actions">
            <a className="navbar__phone" href={`tel:${PHONE_NUMBER_TEL}`}>
              <Phone size={15} />
              {PHONE_NUMBER}
            </a>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-sm"
            >
              Book Now
            </a>

            <button
              className="hamburger"
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <MobileMenu
          onClose={() => setMobileOpen(false)}
          servicesLinks={servicesLinks}
          locationLinks={locationLinks}
        />
      )}
    </>
  );
}