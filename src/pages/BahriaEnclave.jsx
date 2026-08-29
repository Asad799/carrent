import { Link } from "react-router-dom";
import { 
  MapPin, School, Clock, ShieldCheck, Car, Plane, 
  Users, Briefcase, GraduationCap, Building2, Home,
  CheckCircle2, ArrowRight, Star, Phone
} from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import CTA from "../components/CTA.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import { routeDestinations } from "../data/locations.js";
import { buildWhatsAppLink, PHONE_NUMBER, PHONE_NUMBER_TEL } from "../config.js";

/* ── Bahria Enclave Schools ── */
const bahriaSchools = [
  { name: "Roots Millennium Schools", campus: "Bahria Enclave Campus" },
  { name: "Roots IVY International", campus: "Bahria Enclave" },
  { name: "Beaconhouse School System", campus: "Bahria Enclave Campus" },
  { name: "The Educators", campus: "Bahria Enclave" },
  { name: "The City School", campus: "Bahria Enclave Campus" },
  { name: "Bahria Foundation School", campus: "Bahria Enclave" },
  { name: "Siddeeq Public School", campus: "Nearby Bahria Enclave" },
  { name: "Froebel's International", campus: "Nearby Bahria Enclave" },
];

/* ── Why Choose Us ── */
const whyChoose = [
  {
    icon: <ShieldCheck size={22} />,
    title: "Verified Drivers",
    text: "Background-checked, trained drivers trusted by Bahria Enclave families.",
  },
  {
    icon: <Clock size={22} />,
    title: "Always On Time",
    text: "Punctual pickup and drop-off — we respect your schedule every day.",
  },
  {
    icon: <Car size={22} />,
    title: "Clean AC Vehicles",
    text: "Well-maintained, air-conditioned cars — sanitized and inspected regularly.",
  },
  {
    icon: <MapPin size={22} />,
    title: "Local Expertise",
    text: "We know every sector, street and shortcut in Bahria Enclave.",
  },
];

/* ── Services Overview ── */
const services = [
  {
    icon: <School size={20} />,
    title: "School Pick & Drop",
    desc: "Safe daily transport to Roots, Beaconhouse, City School and other Bahria Enclave schools.",
    tag: "For Parents",
  },
  {
    icon: <Building2 size={20} />,
    title: "Office Pick & Drop",
    desc: "Reliable daily commute for professionals working in Blue Area, F-Sectors, G-Sectors.",
    tag: "Daily / Monthly",
  },
  {
    icon: <GraduationCap size={20} />,
    title: "University Transport",
    desc: "Student transportation to NUST, COMSATS, IIUI, Bahria University and more.",
    tag: "For Students",
  },
  {
    icon: <Plane size={20} />,
    title: "Airport Transfer",
    desc: "Stress-free rides to Islamabad International Airport — 24/7 availability.",
    tag: "Advance Booking",
  },
  {
    icon: <Car size={20} />,
    title: "Rent a Car with Driver",
    desc: "Full-day car rental for events, meetings, family outings and special occasions.",
    tag: "Hourly / Daily",
  },
  {
    icon: <Home size={20} />,
    title: "Family Transportation",
    desc: "Comfortable rides for shopping, hospital visits, dinners and family functions.",
    tag: "On-Demand",
  },
];

export default function BahriaEnclave() {
  return (
    <>
      <SEO
        title="Rent a Car Bahria Enclave Islamabad | School & Office Pick & Drop"
        description="Trusted Rent a Car, School Pick & Drop, Office Commute and Airport Transfer in Bahria Enclave Islamabad. Serving Roots, Beaconhouse, City School families. 24/7 booking."
        path="/rent-a-car-bahria-enclave"
      />

      <PageHero
        eyebrow="BHE-01"
        crumb="Bahria Enclave"
        title="Rent a Car & Pick and Drop in Bahria Enclave Islamabad"
        description="Trusted transportation partner for Bahria Enclave residents. From daily school pick & drop to airport transfers — professional drivers, clean vehicles, 24/7 available."
      />

      {/* ── QUICK ACTION BAR ── */}
      <section className="section section--tight" style={{ paddingTop: 40, paddingBottom: 0 }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
            padding: 24,
            background: "var(--gray-50)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-lg)",
          }}>
            <a href={buildWhatsAppLink("Hello! I'm from Bahria Enclave. I want to book a ride.")}
               target="_blank" rel="noopener noreferrer"
               className="btn btn-gold btn-block">
              Book on WhatsApp
            </a>
            <a href={`tel:${PHONE_NUMBER_TEL}`} className="btn btn-dark btn-block">
              <Phone size={16} /> Call {PHONE_NUMBER}
            </a>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "var(--text-muted)", fontSize: 14 }}>
              <Star size={16} fill="var(--gold)" color="var(--gold)" />
              <span>Trusted by 500+ Bahria Enclave families</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="SVC-02"
            title="All Transportation Services for Bahria Enclave"
            description="Whether it's daily school runs, office commute, airport pickup or a special trip — we cover every transportation need."
          />
          <div className="grid grid-3">
            {services.map((s) => (
              <div key={s.title} className="feature-card">
                <div className="feature-card__icon">{s.icon}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ margin: 0 }}>{s.title}</h3>
                </div>
                <p>{s.desc}</p>
                <div style={{ marginTop: 14 }}>
                  <PlateBadge variant="light">{s.tag}</PlateBadge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHOOL PICK & DROP HIGHLIGHT ── */}
      <section className="section section--dark" style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="two-col">
            <div>
              <PlateBadge>SCHOOLS-03</PlateBadge>
              <h2 className="h2" style={{ marginTop: 18, marginBottom: 18, color: "var(--white)" }}>
                Safe School Pick & Drop in Bahria Enclave
              </h2>
              <p className="lede" style={{ color: "var(--text-on-dark-muted)" }}>
                Your child's safety is our priority. Dedicated pick & drop for major schools inside 
                Bahria Enclave with verified drivers and clean, air-conditioned vehicles.
              </p>

              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Background-verified professional drivers",
                  "Direct parent-driver communication",
                  "Punctual morning & afternoon service",
                  "Affordable monthly billing packages",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--text-on-dark-muted)" }}>
                    <CheckCircle2 size={18} color="var(--gold)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 15 }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 32 }}>
                <a href={buildWhatsAppLink("Hello! I want to book school pick & drop from Bahria Enclave.")}
                   target="_blank" rel="noopener noreferrer"
                   className="btn btn-gold">
                  Book School Pick & Drop <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 12,
              }}>
                {bahriaSchools.map((school) => (
                  <div key={school.name} style={{
                    padding: "16px 14px",
                    background: "var(--dark-2)",
                    border: "1px solid var(--dark-3)",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: "var(--gold)", color: "var(--dark)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <School size={16} strokeWidth={2.5} />
                    </div>
                    <div>
                      <div style={{ color: "var(--white)", fontSize: 13.5, fontWeight: 600, lineHeight: 1.3 }}>
                        {school.name}
                      </div>
                      <div style={{ color: "var(--text-on-dark-muted)", fontSize: 11.5, marginTop: 2 }}>
                        {school.campus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ 
                marginTop: 16, 
                color: "var(--text-on-dark-muted)", 
                fontSize: 13, 
                textAlign: "center",
                fontStyle: "italic",
              }}>
                Don't see your child's school? Contact us — we serve many more schools in and around Bahria Enclave.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHY-04"
            title="Why Bahria Enclave Residents Choose Us"
            description="Consistent quality, local expertise, and service that families trust for their daily needs."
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

      {/* ── ROUTES ── */}
      <section className="section section--gray">
        <div className="container">
          <SectionHeading
            eyebrow="ROUTES-05"
            title="Bahria Enclave to Islamabad — Popular Routes"
            description="Reliable transportation from Bahria Enclave to all major destinations across Islamabad."
          />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}>
            {routeDestinations.map((dest) => (
              <div key={dest} className="route-card">
                <div className="route-card__icon">
                  <MapPin size={18} strokeWidth={2.2} />
                </div>
                <div>
                  <h4>Bahria Enclave → {dest}</h4>
                  <p>Available on request</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ 
            color: "var(--text-muted)", 
            marginTop: 24, 
            maxWidth: 640, 
            fontSize: 14,
            textAlign: "center",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            Routes and timing are arranged around your specific pickup and destination. 
            Contact us with your requirements and we'll confirm availability.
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
                Airport Pick & Drop from Bahria Enclave
              </h2>
              <p className="lede">
                24/7 airport transfer service between Bahria Enclave and Islamabad International Airport. 
                Book in advance for stress-free travel.
              </p>

              <div style={{ marginTop: 28, display: "grid", gap: 12 }}>
                {[
                  { label: "Airport Drop-off", icon: <Plane size={16} /> },
                  { label: "Airport Pickup", icon: <Plane size={16} style={{ transform: "rotate(45deg)" }} /> },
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
                <a href={buildWhatsAppLink("Hello! I need airport transfer from Bahria Enclave.")}
                   target="_blank" rel="noopener noreferrer"
                   className="btn btn-gold">
                  Book Airport Transfer <ArrowRight size={16} />
                </a>
                <Link to="/airport-transfer-islamabad" className="btn btn-outline-light">
                  Learn More
                </Link>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80"
                alt="Airport transfer from Bahria Enclave"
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
              {
                num: "01",
                title: "Contact Us",
                text: "Send us a WhatsApp message or give us a call.",
              },
              {
                num: "02",
                title: "Share Details",
                text: "Tell us your pickup location, destination, date and time.",
              },
              {
                num: "03",
                title: "Confirm & Ride",
                text: "We arrange your vehicle and driver. You travel comfortably.",
              },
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
            title="Ready to Book from Bahria Enclave?"
            description="Whether it's a daily school run or a one-time airport trip — we've got you covered. Contact us now."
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
            <Link to="/rent-a-car-park-view-city-islamabad">Park View City</Link>
            <Link to="/fleet">Our Fleet</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}