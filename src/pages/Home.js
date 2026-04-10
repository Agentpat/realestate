import Hero from "../components/Hero";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const featured = properties.slice(0, 3);

  return (
    <div className="home">
      <Hero />

      {/* Featured Listings */}
      <section className="featured">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <Link to="/listings" className="view-all">
              View All →
            </Link>
          </div>

          <div className="property-grid">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;