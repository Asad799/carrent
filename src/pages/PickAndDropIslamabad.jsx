import { Briefcase, GraduationCap, Building2, Users, Repeat } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import CTA from "../components/CTA.jsx";
import FAQ from "../components/FAQ.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import { pickAndDropFaqs } from "../data/faqs.js";

const dailySuitedFor = [
  "Office employees",
  "Students",
  "University travel",
  "Regular commuters",
  "Business professionals",
];

const monthlyFactors = [
  "Pickup location",
  "Destination",
  "Travel distance",
  "Number of travel days",
  "Vehicle type",
  "Required schedule",
];

export default function PickAndDropIslamabad() {
  return (
    <>
      <SEO
        title="Pick and Drop Service Islamabad | Daily & Monthly Transportation"
        description="Reliable Pick and Drop service in Islamabad for office employees, students and regular commuters. Daily and monthly transportation options available."
        path="/pick-and-drop-islamabad"
      />

      <PageHero
        eyebrow="PND-02"
        crumb="Pick & Drop Islamabad"
        title="Reliable Pick and Drop Service in Islamabad"
        description="Need transportation for your daily routine? Our Pick and Drop service in Islamabad is designed for office employees, students and regular commuters. You can arrange transportation based on your pickup point, destination and travel timing."
      />

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <img
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80"
                alt="Daily pick and drop transportation in Islamabad"
                style={{ borderRadius: "var(--radius-lg)", width: "100%" }}
              />
            </div>
            <div>
              <SectionHeading eyebrow="DAILY-03" title="Daily Pick & Drop" />
              <p style={{ color: "var(--text-muted)", marginBottom: 18 }}>
                Consistent, on-time transportation built around your daily schedule.
              </p>
              <div className="tag-row">
                {dailySuitedFor.map((item) => (
                  <PlateBadge key={item} variant="light">
                    {item}
                  </PlateBadge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading eyebrow="MONTHLY-04" title="Monthly Pick & Drop" dark />
          <p className="lede" style={{ marginBottom: 28 }}>
            Monthly transportation can be arranged depending on:
          </p>
          <div className="grid grid-3">
            {monthlyFactors.map((factor, i) => (
              <div className="feature-card" style={{ background: "var(--charcoal)", borderColor: "var(--border-dark)" }} key={factor}>
                <div className="feature-card__icon">
                  <Repeat size={20} />
                </div>
                <h3 style={{ color: "var(--text-on-dark)" }}>{factor}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="AREAS-05" title="Explore Related Services & Areas" />
          <div className="internal-links">
            <Link to="/rent-a-car-bahria-enclave">Bahria Enclave</Link>
            <Link to="/rent-a-car-park-view-city-islamabad">Park View City Islamabad</Link>
            <Link to="/airport-transfer-islamabad">Airport Transfer</Link>
            <Link to="/rent-a-car-islamabad">Rent a Car Islamabad</Link>
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <CTA
            eyebrow="PND-BOOK"
            title="Set Up Your Daily or Monthly Ride"
            description="Send your pickup point, destination and schedule — we'll confirm availability."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <FAQ items={pickAndDropFaqs} title="Pick & Drop — Frequently Asked Questions" />
        </div>
      </section>
    </>
  );
}
