import { ChevronRight, ShieldCheck, Sparkles, CalendarCheck, Phone, MessageCircle, Star } from "lucide-react";
import PlateBadge from "./PlateBadge.jsx";
import { buildWhatsAppLink } from "../config.js";

const trustItems = [
  { icon: ShieldCheck, label: "Verified Drivers" },
  { icon: Sparkles, label: "Clean Modern Fleet" },
  { icon: CalendarCheck, label: "24/7 Availability" },
];

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
  backgroundImage:
    "url('https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1920&q=85')",
}}
    >
      <div
        className="hero__bg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=85')",
        }}
      />
      <div className="hero__overlay" />
      
      <div className="container hero__content">
        {/* Top badge with rating */}
        <div className="hero__top-badges">
          <PlateBadge>ISB • RAWALPINDI</PlateBadge>
          <div className="hero__rating">
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <span>Trusted by 500+ Customers</span>
          </div>
        </div>

        <h1 className="h1">
          Rent a Car in <span className="hero__accent">Islamabad</span> —
          <br />With Professional Driver
        </h1>
        
        <p className="hero__desc">
          Premium rent a car service with pick & drop, airport transfers, and monthly transportation. 
          Serving Bahria Enclave, Park View City, and all of Islamabad — 24/7.
        </p>

        <div className="hero__actions">
          <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg">
            <MessageCircle size={18} /> Book on WhatsApp
          </a>
          <a href="tel:+923125555555" className="btn btn-outline-dark btn-lg">
            <Phone size={18} /> Call Now
          </a>
        </div>

        <div className="hero__trust">
          {trustItems.map((item) => (
            <div className="hero__trust-item" key={item.label}>
              <item.icon size={17} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}