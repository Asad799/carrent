import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import PlateBadge from "./PlateBadge.jsx";

export default function LocationCard({ plate, name, description, link, cta, image }) {
  return (
    <div className="location-card">
      <div className="location-card__bg" style={{ backgroundImage: `url('${image}')` }} />
      <div className="location-card__overlay" />
      <div className="location-card__content">
        <PlateBadge variant="ghost">{plate}</PlateBadge>
        <h3>
          <MapPin size={18} style={{ verticalAlign: "-3px", marginRight: 8, color: "var(--gold)" }} />
          {name}
        </h3>
        <p>{description}</p>
        <Link to={link} className="btn btn-outline-dark btn-sm">
          {cta} <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
