import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ plate, title, description, link, cta }) {
  return (
    <Link to={link} className="service-card">
      <span className="service-card__index">{plate}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="service-card__link">
        {cta} <ArrowRight size={16} />
      </span>
    </Link>
  );
}
