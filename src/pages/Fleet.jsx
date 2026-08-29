import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import VehicleCard from "../components/VehicleCard.jsx";
import CTA from "../components/CTA.jsx";
import { vehicles } from "../data/vehicles.js";

export default function Fleet() {
  return (
    <>
      <SEO
        title="Our Fleet | Rent a Car Islamabad"
        description="Explore our available vehicles for Rent a Car, Pick and Drop and airport transportation services in Islamabad."
        path="/fleet"
      />

      <PageHero
        eyebrow="FLEET-04"
        crumb="Fleet"
        title="Our Fleet"
        description="Every vehicle comes with a professional driver. Get in touch to check current availability for your dates."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-4">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <CTA
            eyebrow="FLEET-BOOK"
            title="Not Sure Which Vehicle Fits Your Trip?"
            description="Tell us your passenger count, luggage and route — we'll recommend the right vehicle."
          />
        </div>
      </section>
    </>
  );
}
