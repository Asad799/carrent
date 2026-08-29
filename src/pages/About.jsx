import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import PlateBadge from "../components/PlateBadge.jsx";
import CTA from "../components/CTA.jsx";
import { allServiceNames } from "../data/services.js";
import { SERVICE_AREAS } from "../config.js";

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Reliable Rent a Car Service in Islamabad"
        description="Learn about our Rent a Car, Pick and Drop and Airport Transfer services in Islamabad, including Bahria Enclave and Park View City."
        path="/about"
      />

      <PageHero
        eyebrow="ABOUT-08"
        crumb="About Us"
        title="About Our Rent a Car Service"
        description="We provide transportation solutions for customers who need convenient and reliable travel in Islamabad."
      />

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <SectionHeading eyebrow="SERVICES-01" title="What We Offer" />
              <div className="tag-row">
                {allServiceNames.map((name) => (
                  <PlateBadge key={name} variant="light">
                    {name}
                  </PlateBadge>
                ))}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80"
              alt="Professional transportation service in Islamabad"
              style={{ borderRadius: "var(--radius-lg)", width: "100%" }}
            />
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <SectionHeading eyebrow="AREAS-02" title="Our Service Areas" />
          <div className="tag-row">
            {SERVICE_AREAS.map((area) => (
              <PlateBadge key={area}>{area}</PlateBadge>
            ))}
            <PlateBadge>Other Areas (On Availability)</PlateBadge>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="GOAL-03" title="Our Goal" />
          <p className="lede">
            Our goal is to make transportation booking simple and convenient. Customers can
            contact us, share their travel details and check available transportation options
            for Rent a Car, Pick and Drop or Airport Transfer.
          </p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <CTA />
        </div>
      </section>
    </>
  );
}
