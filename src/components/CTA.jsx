import { Phone } from "lucide-react";
import PlateBadge from "./PlateBadge.jsx";
import { buildWhatsAppLink, PHONE_NUMBER_TEL } from "../config.js";

export default function CTA({
  eyebrow = "BOOK-NOW",
  title = "Need a Reliable Ride in Islamabad?",
  description = "Book your Rent a Car, Pick and Drop or Airport Transfer today.",
}) {
  return (
    <div className="cta-section">
      <PlateBadge variant="ghost">{eyebrow}</PlateBadge>
      <h2 className="h2">{title}</h2>
      <p>{description}</p>
      <div className="cta-section__actions">
        <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
          Book on WhatsApp
        </a>
        <a href={`tel:${PHONE_NUMBER_TEL}`} className="btn btn-outline-dark">
          <Phone size={16} /> Call Now
        </a>
      </div>
    </div>
  );
}
