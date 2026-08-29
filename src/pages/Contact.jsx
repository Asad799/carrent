import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import BookingForm from "../components/BookingForm.jsx";
import FAQ from "../components/FAQ.jsx";
import {
  PHONE_NUMBER,
  PHONE_NUMBER_TEL,
  EMAIL,
  GOOGLE_MAPS_EMBED,
  buildWhatsAppLink,
  SERVICE_AREAS,
} from "../config.js";
import { generalFaqs } from "../data/faqs.js";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us | Rent a Car & Pick and Drop Islamabad"
        description="Contact us to book Rent a Car, Pick and Drop or Airport Transfer services in Islamabad, Bahria Enclave and Park View City."
        path="/contact"
      />

      <PageHero
        eyebrow="CONTACT-09"
        crumb="Contact Us"
        title="Contact Us"
        description="Need Rent a Car, Pick and Drop or Airport Transfer services? Get in touch and share your travel requirements."
      />

      <section className="section">
        <div className="container">
          <div className="two-col" style={{ alignItems: "start" }}>
            <div>
              <SectionHeading eyebrow="INFO-01" title="Get in Touch" />
              <div className="contact-info">
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <Phone size={19} />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <a href={`tel:${PHONE_NUMBER_TEL}`}>{PHONE_NUMBER}</a>
                  </div>
                </div>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <MessageCircle size={19} />
                  </div>
                  <div>
                    <h4>WhatsApp</h4>
                    <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </div>
                </div>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <h4>Service Area</h4>
                    <p>{SERVICE_AREAS.join(", ")}</p>
                  </div>
                </div>
              </div>

              <div className="map-frame" style={{ marginTop: 24 }}>
                <iframe
                  src={GOOGLE_MAPS_EMBED}
                  title="Service area map — Islamabad"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="BOOK-02" title="Send a Booking Request" />
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--steel">
        <div className="container">
          <FAQ items={generalFaqs} />
        </div>
      </section>
    </>
  );
}
