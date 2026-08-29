import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import PlateBadge from "../components/PlateBadge.jsx";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Rent a Car Islamabad"
        description="The page you're looking for could not be found."
        path="/404"
      />
      <div className="not-found">
        <div>
          <PlateBadge variant="light">ERR-404</PlateBadge>
          <h1>404</h1>
          <p>
            This route doesn't exist — but your next ride still can. Head back home or book
            directly on WhatsApp.
          </p>
          <Link to="/" className="btn btn-dark">
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
}
