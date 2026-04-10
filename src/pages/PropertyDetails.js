import { useParams } from "react-router-dom";
import properties from "../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return <h2 className="not-found">Property not found</h2>;
  }

  return (
    <div className="property-details">
      <div className="details-container">

        {/* IMAGE */}
        <div className="details-image">
          <img src={property.image} alt={property.title} />
        </div>

        {/* INFO */}
        <div className="details-info">

          <span className="badge">{property.type}</span>

          <h1>{property.title}</h1>

          <p className="location">{property.location}</p>

          <h2 className="price">${property.price}</h2>

          {/* FEATURES */}
          <div className="features">
            <div>🛏 3 Beds</div>
            <div>🛁 2 Baths</div>
            <div>📐 1,200 sqft</div>
          </div>

          {/* DESCRIPTION */}
          <p className="description">
            Beautiful property in a prime location, designed for comfort and
            modern living. Spacious layout, excellent surroundings, and
            easy access to key areas.
          </p>

          {/* CTA BOX */}
          <div className="contact-box">
            <p>Interested in this property?</p>
            <button className="contact-btn">
              Contact Agent
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;