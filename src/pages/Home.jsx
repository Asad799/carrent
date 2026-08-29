import {
  ShieldCheck,
  UserCheck,
  CalendarClock,
  MapPinned,
  Phone,
  MessageCircle,
  ChevronRight,
  Sparkles,
  Zap,
  BadgeCheck,
  MapPin,
  Plane // NAYA ICON AIRPORT KE LIYE
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import Hero from "../components/Hero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import LocationCard from "../components/LocationCard.jsx";
import VehicleCard from "../components/VehicleCard.jsx";
import CTA from "../components/CTA.jsx";
import { services, whyChooseUs, howItWorks } from "../data/services.js";
import { locations } from "../data/locations.js";
import { vehicles, featuredVehicleIds } from "../data/vehicles.js";
import { buildWhatsAppLink } from "../config.js";

const icons = { ShieldCheck, UserCheck, CalendarClock, MapPinned };

export default function Home() {
  const featuredVehicles = vehicles.filter((v) => featuredVehicleIds.includes(v.id));

  return (
    <>
      <SEO
        title="Rent a Car Islamabad | Pick & Drop & Airport Transfer"
        description="Reliable Rent a Car service in Islamabad. Book cars with driver for daily travel, pick and drop, monthly transportation and airport transfers. Serving Bahria Enclave, Park View City and Islamabad."
        path="/"
      />

      <Hero />

      {/* ★★★ TOP POPULAR BOOKINGS (Bahria + Park View + Airport) ★★★ */}
      <section className="location-shortcuts">
        <div className="container">
          <div className="location-shortcuts__header">
            <span className="location-shortcuts__eyebrow">
              <Sparkles size={14} /> Top Booking Categories
            </span>
            <h2>Popular Areas & Airport Transfer</h2>
          </div>
          
          <div className="location-shortcuts__grid">
            
            {/* 1. BAHRIA ENCLAVE */}
            <Link to="/rent-a-car-bahria-enclave-islamabad" className="loc-card">
              <div 
                className="loc-card__bg" 
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80')"
                }}
              />
              <div className="loc-card__overlay" />
              <div className="loc-card__content">
                <div className="loc-card__badge">
                  <MapPin size={12} /> Sector-1 to Sector-5
                </div>
                <h3>Bahria Enclave</h3>
                <p>Reliable pick & drop, monthly rides & school transportation across all sectors.</p>
                <div className="loc-card__cta">
                  Explore Service <ChevronRight size={18} />
                </div>
              </div>
            </Link>

            {/* 2. PARK VIEW CITY */}
            <Link to="/rent-a-car-park-view-city-islamabad" className="loc-card">
              <div 
                className="loc-card__bg" 
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80')"
                }}
              />
              <div className="loc-card__overlay" />
              <div className="loc-card__content">
                <div className="loc-card__badge">
                  <MapPin size={12} /> All Blocks Covered
                </div>
                <h3>Park View City</h3>
                <p>Premium cars with driver for daily commute, events & business travel.</p>
                <div className="loc-card__cta">
                  Explore Service <ChevronRight size={18} />
                </div>
              </div>
            </Link>

            {/* 3. AIRPORT TRANSFER */}
            <Link to="/airport-transfer-islamabad" className="loc-card">
              <div 
                className="loc-card__bg" 
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80')"
                }}
              />
              <div className="loc-card__overlay" />
              <div className="loc-card__content">
                <div className="loc-card__badge">
                  <Plane size={12} /> ISB International
                </div>
                <h3>Airport Transfer</h3>
                <p>Punctual, hassle-free rides to and from Islamabad Airport with luggage assistance.</p>
                <div className="loc-card__cta">
                  Explore Service <ChevronRight size={18} />
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* INSTANT TRUST STRIP */}
      <div className="trust-strip">
        <div className="container">
          <div className="trust-strip__grid">
            <div className="trust-strip__item">
              <Zap size={22} />
              <div>
                <strong>Instant Booking</strong>
                <span>Reply within minutes</span>
              </div>
            </div>
            <div className="trust-strip__item">
              <BadgeCheck size={22} />
              <div>
                <strong>Verified Drivers</strong>
                <span>Licensed & professional</span>
              </div>
            </div>
            <div className="trust-strip__item">
              <ShieldCheck size={22} />
              <div>
                <strong>No Hidden Charges</strong>
                <span>Transparent pricing</span>
              </div>
            </div>
            <div className="trust-strip__item">
              <CalendarClock size={22} />
              <div>
                <strong>24/7 Service</strong>
                <span>Available anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHY-02"
            title="Why Choose Our Rent a Car Service?"
            center
          />
          <div className="grid grid-4">
            {whyChooseUs.map((item) => {
              const Icon = icons[item.icon];
              return (
                <div className="feature-card" key={item.title}>
                  <div className="feature-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--dark" id="services">
        <div className="container">
          <SectionHeading
            eyebrow="SERVICES-03"
            title="Our Transportation Services"
            dark
            center
          />
          <div className="grid grid-3">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* QUICK BOOKING HOOK */}
      <section className="section section--tight">
        <div className="container">
          <div className="booking-hook">
            <div className="booking-hook__content">
              <div className="booking-hook__badge">
                <Sparkles size={14} /> Limited Time Offer
              </div>
              <h2>Book Now & Get 10% Off Your First Ride</h2>
              <p>Skip the paperwork. Contact us directly for special discounted rates on your first booking.</p>
            </div>
            <div className="booking-hook__actions">
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <MessageCircle size={18} /> WhatsApp Now
              </a>
              <a href="tel:+923125555555" className="btn-call">
                <Phone size={18} /> Call Live Dispatch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="FLEET-04"
            title="Choose the Right Vehicle for Your Journey"
            description="A snapshot of our available vehicles — every booking includes a professional driver."
          />
          <div className="grid grid-4">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="section section--steel">
        <div className="container">
          <SectionHeading
            eyebrow="AREAS-05"
            title="Serving Islamabad and Surrounding Communities"
          />
          <div className="grid grid-2">
            {locations.map((location) => (
              <LocationCard key={location.id} {...location} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="PROCESS-06"
            title="Book Your Ride in 3 Simple Steps"
            dark
            center
          />
          <div className="steps">
            {howItWorks.map((item) => (
              <div className="step" key={item.step}>
                <div className="step__num">{item.step}</div>
                <h3 style={{ color: "var(--text-on-dark)" }}>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <CTA />
        </div>
      </section>
    </>
  );
}