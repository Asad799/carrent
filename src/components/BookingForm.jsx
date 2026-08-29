import { useState } from "react";
import { Send } from "lucide-react";
import { buildBookingMessage, buildWhatsAppLink } from "../config.js";

const initialState = {
  name: "",
  phone: "",
  pickup: "",
  destination: "",
  serviceType: "Rent a Car",
  date: "",
  time: "",
  passengers: "",
  details: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialState);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const message = buildBookingMessage(form);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="phone">Phone Number</label>
          <input id="phone" name="phone" type="tel" placeholder="03xx xxxxxxx" value={form.phone} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="pickup">Pickup Location</label>
          <input id="pickup" name="pickup" type="text" placeholder="e.g. Bahria Enclave" value={form.pickup} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="destination">Destination</label>
          <input id="destination" name="destination" type="text" placeholder="e.g. Blue Area, Islamabad" value={form.destination} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="serviceType">Service Type</label>
          <select id="serviceType" name="serviceType" value={form.serviceType} onChange={handleChange}>
            <option>Rent a Car</option>
            <option>Pick &amp; Drop</option>
            <option>Monthly Transportation</option>
            <option>Airport Transfer</option>
            <option>Other</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="passengers">Number of Passengers</label>
          <input id="passengers" name="passengers" type="number" min="1" placeholder="e.g. 3" value={form.passengers} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="date">Travel Date</label>
          <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="time">Pickup Time</label>
          <input id="time" name="time" type="time" value={form.time} onChange={handleChange} />
        </div>

        <div className="field field--full">
          <label htmlFor="details">Additional Details</label>
          <textarea id="details" name="details" placeholder="Anything else we should know?" value={form.details} onChange={handleChange} />
        </div>
      </div>

      <button type="submit" className="btn btn-gold btn-block" style={{ marginTop: 22 }}>
        <Send size={16} /> Send Booking Request on WhatsApp
      </button>
      <p className="form-note">
        Submitting this form opens WhatsApp with your details pre-filled — nothing is sent
        without your confirmation.
      </p>
    </form>
  );
}
