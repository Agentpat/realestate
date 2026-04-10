import "./About.css";
import profileImage from "../assets/van.jpg"; // replace with actual founder image

function About() {
  return (
    <div className="about">
      <div className="about-container">

        {/* TOP SECTION */}
        <div className="about-top">
          <div className="about-text">
            <h1>About Us</h1>

            <p>
              At Van Morrison Homes, we help people find properties that match
              their lifestyle and budget. From modern apartments to spacious
              duplexes, our goal is to make property discovery simple and
              stress-free.
            </p>

            <p>
              This platform was built to give users a clean and easy way to
              browse listings, explore different locations, and make informed
              decisions all in one place.
            </p>
          </div>

          <div className="about-image">
            <img src={profileImage} alt="Founder" />
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="about-features">
          <h2>Why Choose Us</h2>

          <div className="features-grid">
            <div className="feature">
              <span>🏠</span>
              <p>Curated property listings</p>
            </div>

            <div className="feature">
              <span>✨</span>
              <p>Clean and modern interface</p>
            </div>

            <div className="feature">
              <span>⚡</span>
              <p>Fast and simple search experience</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;