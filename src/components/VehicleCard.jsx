// src/components/VehicleCard.jsx
import { Users, Briefcase, Snowflake, UserCheck } from "lucide-react";
import { buildWhatsAppLink } from "../config";

export default function VehicleCard({ vehicle }) {
  // Agar image load na ho to ye function default car background laga dega
  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80";
  };

  return (
    <div className="vehicle-card">
      <div className="vehicle-card__image">
        <img 
          src={vehicle.image} 
          alt={vehicle.name} 
          onError={handleImageError}
          loading="lazy"
        />
      </div>
      
      <div className="vehicle-card__body">
        <div>
          <span className="vehicle-card__category">{vehicle.category}</span>
          <h3>{vehicle.name}</h3>
        </div>

        <div className="vehicle-card__specs">
          <span className="spec-chip" title="Passengers">
            <Users size={14} strokeWidth={2.5} />
            {vehicle.passengers}
          </span>
          <span className="spec-chip" title="Luggage Bags">
            <Briefcase size={14} strokeWidth={2.5} />
            {vehicle.luggage}
          </span>
          {vehicle.ac && (
            <span className="spec-chip" title="Air Conditioned">
              <Snowflake size={14} strokeWidth={2.5} />
              A/C
            </span>
          )}
          {vehicle.driver && (
            <span className="spec-chip" title="Driver Included">
              <UserCheck size={14} strokeWidth={2.5} />
              Driver
            </span>
          )}
        </div>

        {/* Action Button */}
        <div style={{ marginTop: "12px" }}>
          <a
            href={buildWhatsAppLink(`Hello! I want to book the ${vehicle.name}. Please tell me the availability and price.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-block"
          >
            Book This Vehicle
          </a>
        </div>
      </div>
    </div>
  );
}