import { Link } from "react-router-dom";
import "./PropertyCard.css";

function PropertyCard({ property }) {
  return (
    <Link
      to={`/property/${property.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="card">
        <img
          src={property.image}
          alt={property.title}
          className="image"
        />

        <div className="content">
          <h3 className="title">{property.title}</h3>
          <p className="location">{property.location}</p>
          <h4 className="price">{property.price}</h4>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;