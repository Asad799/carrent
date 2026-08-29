import { Link } from "react-router-dom";
import PlateBadge from "./PlateBadge.jsx";

export default function PageHero({ eyebrow, title, description, crumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        {crumb && (
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{crumb}</span>
          </div>
        )}
        <PlateBadge>{eyebrow}</PlateBadge>
        <h1 className="h1">{title}</h1>
        {description && <p className="page-hero__desc">{description}</p>}
      </div>
    </section>
  );
}
