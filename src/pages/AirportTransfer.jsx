import { Link } from "react-router-dom";
import { MapPin, CalendarDays, Clock, Users, Briefcase, CheckCircle2 } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import CTA from "../components/CTA.jsx";
import FAQ from "../components/FAQ.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import { airportFaqs } from "../data/faqs.js";

const suitableFor = [
  "Airport drop-off",
  "Airport pickup",
  "Family travel",
  "Guest transportation",
  "Business travelers",
  "Scheduled flights",
];

const bookingChecklist = [
  { icon: MapPin, label: "Pickup location" },
  { icon: CalendarDays, label: "Flight date" },
  { icon: Clock, label: "Pickup time" },
  { icon: Users, label: "Number of passengers" },
  { icon: Briefcase, label: "Luggage requirements" },
];

export default function AirportTransfer() {
  return (
    <>
      <SEO
        title="Islamabad Airport Transfer | Airport Pick & Drop Service"
        description="Book reliable airport pick and drop transportation in Islamabad. Convenient airport transfers for individuals, families, guests and business travelers."
        path="/airport-transfer-islamabad"
      />

      <PageHero
        eyebrow="APT-03"
        crumb="Airport Transfer"
        title="Airport Pick and Drop Service in Islamabad"
        description="Need a reliable ride to or from the airport? Book your airport transportation in advance and travel comfortably."
      />

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <SectionHeading eyebrow="SUITED-02" title="Suitable For" />
              <div className="tag-row">
                {suitableFor.map((item) => (
                  <PlateBadge key={item} variant="light">
                    {item}
                  </PlateBadge>
                ))}
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                Book ahead of your flight so we can arrange the right vehicle and confirm your
                pickup time with no last-minute stress.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80"
                alt="Airport pick and drop vehicle in Islamabad"
                style={{ borderRadius: "var(--radius-lg)", width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <SectionHeading eyebrow="ADVANCE-03" title="Advance Booking Checklist" />
          <div className="checklist" style={{ maxWidth: 560 }}>
            {bookingChecklist.map((item) => (
              <div className="checklist__item" key={item.label}>
                <CheckCircle2 size={20} />
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="AREAS-04" title="Airport Transfers From" />
          <div className="internal-links">
            <Link to="/rent-a-car-bahria-enclave">Bahria Enclave</Link>
            <Link to="/rent-a-car-park-view-city-islamabad">Park View City</Link>
            <Link to="/rent-a-car-islamabad">Rent a Car Islamabad</Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <CTA
            eyebrow="APT-BOOK"
            title="Book Your Airport Ride"
            description="Share your flight details and we'll confirm your pickup in advance."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <FAQ items={airportFaqs} title="Airport Transfer — Frequently Asked Questions" />
        </div>
      </section>
    </>
  );
}
