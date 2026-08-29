import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../config.js";

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Book a car on WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={2.4} />
      <span>Book on WhatsApp</span>
    </a>
  );
}
