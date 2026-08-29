import { Briefcase, Users, MapPin, PartyPopper, ShoppingBag, Building2 } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import CTA from "../components/CTA.jsx";
import FAQ from "../components/FAQ.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import { rentACarFaqs } from "../data/faqs.js";

const suitableFor = [
  { icon: Building2, label: "Business meetings" },
  { icon: Users, label: "Family travel" },
  { icon: PartyPopper, label: "Guest transportation" },
  { icon: MapPin, label: "Islamabad city travel" },
  { icon: ShoppingBag, label: "Shopping trips" },
  { icon: Briefcase, label: "Events & special occasions" },
];

const rentalOptions = [
  {
    title: "Daily Car Rental",
    description: "Book transportation for a day or according to your travel schedule.",
  },
  {
    title: "Regular Transportation",
    description: "Arrange transportation for repeated or scheduled travel.",
  },
  {
    title: "Special Trips",
    description:
      "Need a car for a family event, meeting or planned journey? Contact us with your requirements.",
  },
];

export default function RentACarIslamabad() {
  return (
    <>
      <SEO
        title="Rent a Car Islamabad | Car with Driver for Daily & Monthly Travel"
        description="Book a reliable Rent a Car in Islamabad for daily travel, business trips, family transportation and special occasions. Car with driver options available."
        path="/rent-a-car-islamabad"
      />

      <PageHero
        eyebrow="RAC-01"
        crumb="Rent a Car Islamabad"
        title="Rent a Car Service in Islamabad"
        description="Looking for a reliable Rent a Car service in Islamabad? We provide comfortable transportation options for daily travel, business meetings, family trips, guest transportation and special occasions."
      />

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <SectionHeading eyebrow="DRIVER-02" title="Car with Driver in Islamabad" />
              <p className="lede" style={{ marginBottom: 8 }}>
                Enjoy your journey without worrying about driving, routes or parking.
              </p>
              <div className="tag-row">
                {suitableFor.map((item) => (
                  <PlateBadge key={item.label} variant="light">
                    {item.label}
                  </PlateBadge>
                ))}
              </div>
              <p style={{ color: "var(--text-muted)" }}>
                Whether you need a vehicle for a few hours, a full day or regular
                transportation, contact us with your travel requirements and we'll match you
                with the right vehicle and driver.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80"
                alt="Car with professional driver available for rent in Islamabad"
                style={{ borderRadius: "var(--radius-lg)", width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <SectionHeading eyebrow="OPTIONS-03" title="Flexible Rental Options" center />
          <div className="grid grid-3">
            {rentalOptions.map((option) => (
              <div className="feature-card" key={option.title}>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CTA
            eyebrow="RAC-BOOK"
            title="Ready to Book Your Rent a Car?"
            description="Share your travel dates and requirements — we'll confirm availability and driver details."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <FAQ items={rentACarFaqs} title="Rent a Car — Frequently Asked Questions" />
        </div>
      </section>
    </>
  );
}
