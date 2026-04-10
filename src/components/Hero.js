import { useState } from "react";
import "./Hero.css";
import heroImage from "../assets/photo-1.jpg";

function Hero({ onFilterChange }) {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [type, setType] = useState("");

  const handleFilter = () => {
    onFilterChange({
      search,
      maxPrice,
      type,
    });
  };

  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="overlay">
        <h1 className="title">Find Your Dream Home</h1>

        <div className="filters">
          <input
            type="text"
            placeholder="Search location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />

          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="input"
          >
            <option value="">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="duplex">Duplex</option>
          </select>

          <button className="button" onClick={handleFilter}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;