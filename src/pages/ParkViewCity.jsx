import { Link } from "react-router-dom";
import {
  MapPin, Clock, ShieldCheck, Car, Plane,
  Users, Briefcase, GraduationCap, Building2, Home,
  CheckCircle2, ArrowRight, Star, Phone, Route,
  Hospital, ShoppingBag, Landmark
} from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import CTA from "../components/CTA.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import { routeDestinations } from "../data/locations.js";
import { buildWhatsAppLink, PHONE_NUMBER, PHONE_NUMBER_TEL } from "../config.js";

/* ── Park View City — Dedicated Hero Background ── */
const PARKVIEW_HERO_BG =
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=2000&q=80";

/* ── Airport transfer image ── */
const AIRPORT_IMG =
  "https://images.unsplash.com/photo-1556122071-e404cb6f31c0?auto=format&fit=crop&w=1200&q=80";

/* ── Popular Routes (with icons) ── */
const popularRoutes = [
  { destination: "Blue Area / Jinnah Avenue", icon: <Building2 size={18} />, desc: "Business & commercial district" },
  { destination: "F-6 / F-7 Markaz", icon: <ShoppingBag size={18} />, desc: "Shopping & offices" },
  { destination: "F-8 / G-9 Sectors", icon: <MapPin size={18} />, desc: "Residential & business" },
  { destination: "G-10 / G-11", icon: <MapPin size={18} />, desc: "Offices & markets" },
  { destination: "I-8 / I-9 / I-10", icon: <MapPin size={18} />, desc: "Markets & commercial" },
  { destination: "E-11 / D-12", icon: <Home size={18} />, desc: "Residential areas" },
  { destination: "NUST / COMSATS", icon: <GraduationCap size={18} />, desc: "University transport" },
  { destination: "IIUI / Bahria University", icon: <GraduationCap size={18} />, desc: "University transport" },
  { destination: "PIMS / Shifa Hospital", icon: <Hospital size={18} />, desc: "Hospital visits" },
  { destination: "Centaurus / Giga Mall", icon: <ShoppingBag size={18} />, desc: "Shopping trips" },
  { destination: "Islamabad Airport", icon: <Plane size={18} />, desc: "Airport transfer" },
  { destination: "Government Offices", icon: <Landmark size={18} />, desc: "Secretariat & ministries" },
];

/* ── Why Choose Us ── */
const whyChoose = [
  {
    icon: <Route size={22} />,
    title: "Route Expertise",
    text: "We know every route from Park View City to Islamabad — efficient travel every time.",
  },
  {
    icon: <Clock size={22} />,
    title: "Reliable Timing",
    text: "Punctual service that respects your schedule — daily commute stays on track.",
  },
  {
    icon: <Car size={22} />,
    title: "Comfortable Fleet",
    text: "Well-maintained, air-conditioned vehicles for a premium travel experience.",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Professional Drivers",
    text: "Courteous, experienced, and trustworthy drivers you can rely on daily.",
  },
];

/* ── Services Overview ── */
const services = [
  {
    icon: <Building2 size={20} />,
    title: "Daily Office Pick & Drop",
    desc: "Reliable morning & evening commute from Park View City to Blue Area, F-Sectors, G-Sectors.",
    tag: "Daily / Monthly",
  },
  {
    icon: <GraduationCap size={20} />,
    title: "University Transport",
    desc: "Student transportation to NUST, COMSATS, IIUI, Bahria University, Air University.",
    tag: "For Students",
  },
  {
    icon: <Plane size={20} />,
    title: "Airport Transfer",
    desc: "24/7 airport pickup & drop-off between Park View City and Islamabad International Airport.",
    tag: "Advance Booking",
  },
  {
    icon: <Car size={20} />,
    title: "Rent a Car with Driver",
    desc: "Full-day car rental for events, meetings, family outings and special occasions.",
    tag: "Hourly / Daily",
  },
  {
    icon: <Users size={20} />,
    title: "Family Transportation",
    desc: "Comfortable rides for shopping, hospital visits, dinners and family functions.",
    tag: "On-Demand",
  },
  {
    icon: <Briefcase size={20} />,
    title: "Business Travel",
    desc: "Executive transportation for meetings, corporate travel and business appointments.",
    tag: "Executive",
  },
];

export default function ParkViewCity() {
  return (
    <>
      <SEO
        title="Rent a Car Park View City Islamabad | Pick & Drop, Airport Transfer"
        description="Rent a Car, Daily/Monthly Pick & Drop, Airport Transfer from Park View City Islamabad. Routes to Blue Area, F-Sectors, G-Sectors, universities. 24/7 booking."
        path="/rent-a-car-park-view-city-islamabad"
      />

      {/* ═══════ HERO WITH CAR BG + KENBURNS ANIMATION ═══════ */}
      <PageHero
        eyebrow="PVC-01"
        crumb="Park View City"
        title="Rent a Car & Pick and Drop in Park View City Islamabad"
        description="Your trusted daily commute partner from Park View City to all Islamabad destinations. Professional drivers, comfortable vehicles, 24/7 available."
        bgImage={PARKVIEW_HERO_BG}
        animation="kenburns"
      />

      {/* ── QUICK ACTION BAR ── */}
      <section className="section section--tight" style={{ paddingTop: 40, paddingBottom: 0 }}>
        <div className="container">
          <div className="quick-action-bar">
            <a
              href={buildWhatsAppLink("Hello! I'm from Park View City. I want to book a ride.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-block"
            >
              Book on WhatsApp
            </a>
            <a href={`tel:${PHONE_NUMBER_TEL}`} className="btn btn-dark btn-block">
              <Phone size={16} /> Call {PHONE_NUMBER}
            </a>
            <div className="quick-action-bar__trust">
              <Star size={16} fill="var(--gold)" color="var(--gold)" />
              <span>Trusted by Park View City residents</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="SVC-02"
            title="Transportation Services for Park View City"
            description="From daily office commute to airport transfers — reliable transportation for every need."
          />
          <div className="grid grid-3">
            {services.map((s) => (
              <div key={s.title} className="feature-card">
                <div className="feature-card__icon">{s.icon}</div>
                <h3 style={{ margin: "0 0 8px 0" }}>{s.title}</h3>
                <p>{s.desc}</p>
                <div style={{ marginTop: 14 }}>
                  <PlateBadge variant="light">{s.tag}</PlateBadge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DAILY PICK & DROP HIGHLIGHT (DARK SECTION) ── */}
      <section className="section section--dark" style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="two-col">
            <div>
              <PlateBadge>DAILY-03</PlateBadge>
              <h2 className="h2" style={{ marginTop: 18, marginBottom: 18, color: "var(--white)" }}>
                Daily & Monthly Pick & Drop from Park View City
              </h2>
              <p className="lede" style={{ color: "var(--text-on-dark-muted)" }}>
                Skip the daily commuting hassle. Our Pick & Drop service is designed for
                Park View City residents who need consistent, reliable transportation to their
                workplaces, universities, and daily destinations across Islamabad.
              </p>

              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Door-to-door service from Park View City",
                  "Punctual pickup and drop-off",
                  "Air-conditioned clean vehicles",
                  "Flexible schedule as per your needs",
                  "Affordable monthly billing packages",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      color: "var(--text-on-dark-muted)",
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--gold)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 15 }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 32 }}>
                <a
                  href={buildWhatsAppLink("Hello! I want daily/monthly pick & drop from Park View City.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Book Pick & Drop <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div>
              <div style={{
                background: "var(--dark-2)",
                border: "1px solid var(--dark-3)",
                borderRadius: "var(--radius-lg)",
                padding: 28,
              }}>
                <h3 style={{ color: "var(--white)", marginBottom: 20, fontSize: 18 }}>
                  Perfect For
                </h3>
                <div style={{ display: "grid", gap: 14 }}>
                  {[
                    { icon: <Building2 size={18} />, title: "Office Employees", desc: "Daily commute to Blue Area, F-Sectors" },
                    { icon: <GraduationCap size={18} />, title: "University Students", desc: "NUST, COMSATS, IIUI, Bahria & more" },
                    { icon: <Briefcase size={18} />, title: "Business Professionals", desc: "Consistent transportation for meetings" },
                    { icon: <Users size={18} />, title: "Regular Commuters", desc: "Any recurring travel needs" },
                  ].map((item) => (
                    <div key={item.title} style={{
                      display: "flex",
                      gap: 14,
                      alignItems: "flex-start",
                      padding: "14px 16px",
                      background: "var(--dark)",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--dark-3)",
                    }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 8,
                        background: "var(--gold)", color: "var(--dark)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <div style={{ color: "var(--white)", fontSize: 14.5, fontWeight: 600 }}>
                          {item.title}
                        </div>
                        <div style={{ color: "var(--text-on-dark-muted)", fontSize: 12.5, marginTop: 3 }}>
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHY-04"
            title="Why Park View City Residents Choose Us"
            description="Consistent quality, route expertise, and service that residents trust for their daily needs."
          />
          <div className="grid grid-4">
            {whyChoose.map((item) => (
              <div key={item.title} className="feature-card">
                <div className="feature-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DETAILED ROUTES ── */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading
            eyebrow="ROUTES-05"
            title="Park View City to Islamabad — Popular Routes"
            description="We arrange transportation from Park View City to all major destinations across Islamabad."
          />
          <div className="routes-grid">
            {popularRoutes.map((route) => (
              <div key={route.destination} className="route-card">
                <div className="route-card__icon">
                  {route.icon}
                </div>
                <div>
                  <h4>Park View City → {route.destination}</h4>
                  <p>{route.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p
            style={{
              color: "var(--text-muted)",
              marginTop: 24,
              maxWidth: 640,
              fontSize: 14,
              textAlign: "center",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Routes and timing are arranged around your specific pickup and destination.
            Contact us for your specific route and we'll provide the best arrangement.
          </p>
        </div>
      </section>

      {/* ── AIRPORT TRANSFER ── */}
      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <PlateBadge variant="light">APT-06</PlateBadge>
              <h2 className="h2" style={{ marginTop: 18, marginBottom: 18 }}>
                Airport Transfer from Park View City
              </h2>
              <p className="lede">
                Traveling to or from Islamabad International Airport? Our 24/7 airport transfer
                service ensures a stress-free journey from your Park View City home.
              </p>

              <div style={{ marginTop: 28, display: "grid", gap: 12 }}>
                {[
                  { label: "Airport Drop-off", icon: <Plane size={16} /> },
                  {
                    label: "Airport Pickup",
                    icon: <Plane size={16} style={{ transform: "rotate(45deg)" }} />,
                  },
                  { label: "Family Travel", icon: <Users size={16} /> },
                  { label: "Business Travelers", icon: <Briefcase size={16} /> },
                  { label: "Guest Transportation", icon: <Home size={16} /> },
                ].map((item) => (
                  <div key={item.label} className="checklist__item">
                    {item.icon}
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href={buildWhatsAppLink("Hello! I need airport transfer from Park View City.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Book Airport Transfer <ArrowRight size={16} />
                </a>
                <Link to="/airport-transfer-islamabad" className="btn btn-outline-light">
                  Learn More
                </Link>
              </div>
            </div>

            <div>
              <img
                src={AIRPORT_IMG}
                alt="Airport transfer from Park View City"
                loading="lazy"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80";
                }}
                style={{
                  borderRadius: "var(--radius-lg)",
                  width: "100%",
                  aspectRatio: "4/3",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading
            eyebrow="STEPS-07"
            title="Book Your Ride in 3 Simple Steps"
            description="Fast, easy, and completely hassle-free."
            center
          />
          <div className="steps">
            {[
              { num: "01", title: "Contact Us", text: "Send us a WhatsApp message or give us a call." },
              { num: "02", title: "Share Details", text: "Tell us your pickup location, destination, date and time." },
              { num: "03", title: "Confirm & Ride", text: "We arrange your vehicle and driver. You travel comfortably." },
            ].map((step) => (
              <div key={step.num} className="step">
                <div className="step__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section">
        <div className="container">
          <CTA
            eyebrow="BOOK-08"
            title="Ready to Book from Park View City?"
            description="Whether it's a daily office commute or a one-time airport trip — we've got you covered. Contact us now."
          />
        </div>
      </section>

      {/* ── INTERNAL LINKS ── */}
      <section className="section section--tight">
        <div className="container">
          <SectionHeading eyebrow="MORE-09" title="Explore More Services" />
          <div className="internal-links">
            <Link to="/rent-a-car-islamabad">Rent a Car Islamabad</Link>
            <Link to="/pick-and-drop-islamabad">Pick &amp; Drop Islamabad</Link>
            <Link to="/airport-transfer-islamabad">Airport Transfer</Link>
            <Link to="/rent-a-car-bahria-enclave">Bahria Enclave</Link>
            <Link to="/fleet">Our Fleet</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}