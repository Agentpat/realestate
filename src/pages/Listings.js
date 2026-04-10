import { useState } from "react";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import Hero from "../components/Hero";
import "./Listings.css";

function Listings() {
  const [filters, setFilters] = useState({
    search: "",
    maxPrice: "",
    type: "",
  });

  const filteredProperties = properties.filter((property) => {
    const matchesLocation = property.location
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    const matchesPrice =
      !filters.maxPrice || property.price <= Number(filters.maxPrice);

    const matchesType =
      !filters.type || property.type === filters.type;

    return matchesLocation && matchesPrice && matchesType;
  });

  return (
    <div className="listings">

      {/* HERO FILTER */}
      <Hero onFilterChange={setFilters} />

      {/* CONTENT */}
      <div className="listings-container">

        {/* HEADER */}
        <div className="listings-header">
          <h2>Available Properties</h2>
          <p>{filteredProperties.length} listings found</p>
        </div>

        {/* GRID */}
        {filteredProperties.length > 0 ? (
          <div className="listings-grid">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No properties found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Listings;