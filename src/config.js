// ─────────────────────────────────────────────────────────
// BUSINESS CONFIGURATION
// Edit this file to update business details site-wide.
// ─────────────────────────────────────────────────────────

export const BUSINESS_NAME = "Asad Rent a Car";
export const BUSINESS_TAGLINE = "Rent a Car & Pick and Drop, Islamabad";

// Contact numbers: WhatsApp in international format; call in local and international formats.
export const WHATSAPP_NUMBER = "923105292820";
export const WHATSAPP_DISPLAY = "0310 5292820";
export const PHONE_NUMBER = "0340 5720409";
export const PHONE_NUMBER_TEL = "+923405720409";
// Email is hidden until the owner confirms a real business address.
export const EMAIL = "";

export const GOOGLE_MAPS_LINK = "https://maps.google.com/?q=Islamabad,Pakistan";
export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106557.0!2d73.0479!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf19c1479db1%3A0x8bc1f9b3b5c5c8c0!2sIslamabad!5e0!3m2!1sen!2s!4v1690000000000";

export const SERVICE_AREAS = ["Islamabad", "Bahria Enclave Islamabad", "Park View City Islamabad"];

export const CANONICAL_BASE = "https://asadrentacar.vercel.app";

/**
 * Builds a wa.me link with a pre-filled, URL-encoded message.
 */
export function buildWhatsAppLink(message) {
  const defaultMessage =
    "Hello, I would like to book a car. Please provide availability and pricing.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Builds a structured booking message from a form-like object.
 */
export function buildBookingMessage({
  name,
  phone,
  pickup,
  destination,
  serviceType,
  date,
  time,
  passengers,
  details,
}) {
  const lines = [
    "Hello, I would like to book a car.",
    "",
    serviceType ? `Service: ${serviceType}` : null,
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    pickup ? `Pickup: ${pickup}` : null,
    destination ? `Destination: ${destination}` : null,
    date ? `Date: ${date}` : null,
    time ? `Time: ${time}` : null,
    passengers ? `Passengers: ${passengers}` : null,
    details ? `Additional Details: ${details}` : null,
    "",
    "Please let me know availability.",
  ].filter(Boolean);

  return lines.join("\n");
}
