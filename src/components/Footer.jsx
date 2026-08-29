import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail } from "lucide-react";
import {
  BUSINESS_NAME,
  PHONE_NUMBER,
  PHONE_NUMBER_TEL,
  EMAIL,
  buildWhatsAppLink,
} from "../config.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column — logo + text */}
          <div>
            <Link
              to="/"
              className="brand brand--footer"
              style={{ marginBottom: 16 }}
            >
              <img
                src="/asad-logo.png"
                alt={BUSINESS_NAME}
                className="brand-logo__img"
                width={120}
                height={52}
              />
              <span className="brand__text">
                <span className="brand__name">{BUSINESS_NAME}</span>
                <span className="brand__tagline">Rent a Car &amp; Pick and Drop</span>
              </span>
            </Link>

            <p>
              Reliable Rent a Car, Pick and Drop and Airport Transfer services in
              Islamabad. Serving Bahria Enclave, Park View City and surrounding
              areas.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li>
                <Link to="/rent-a-car-islamabad">Rent a Car Islamabad</Link>
              </li>
              <li>
                <Link to="/pick-and-drop-islamabad">Pick &amp; Drop Islamabad</Link>
              </li>
              <li>
                <Link to="/airport-transfer-islamabad">Airport Transfer</Link>
              </li>
              <li>
                <Link to="/pick-and-drop-islamabad">Monthly Transportation</Link>
              </li>
              <li>
                <Link to="/rent-a-car-islamabad">Car with Driver</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Locations</h4>
            <ul>
              <li>
                <Link to="/rent-a-car-bahria-enclave">Bahria Enclave</Link>
              </li>
              <li>
                <Link to="/rent-a-car-park-view-city-islamabad">
                  Park View City Islamabad
                </Link>
              </li>
              <li>
                <Link to="/about">Islamabad</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a
                  href={`tel:${PHONE_NUMBER_TEL}`}
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <Phone size={14} /> {PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <MessageCircle size={14} /> WhatsApp Booking
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <Mail size={14} /> {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {year} {BUSINESS_NAME}. All Rights Reserved.
          </span>
          <div className="footer__legal">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}