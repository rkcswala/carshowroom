
import React from 'react';
import '../style/about.css';

const About = () => {
  return (
    <div className="about">

      <div className="about-header">
        <p>Welcome to Our Car Showroom</p>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
            alt="Luxury Car"
          />
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>

          <p>
            Welcome to our Car Showroom. We provide the best
            collection of luxury, sports, and family cars.
            Our goal is to help customers find their dream car
            at the best price.
          </p>

          <p>
            We believe in quality, customer satisfaction,
            and excellent service. Our team is always ready
            to help you choose the perfect vehicle.
          </p>

          <button>Learn More</button>
        </div>

      </div>

      <div className="about-features">
        <div className="feature">
          <h2>500+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="feature">
          <h2>100+</h2>
          <p>Cars Available</p>
        </div>

        <div className="feature">
          <h2>10+</h2>
          <p>Years Experience</p>
        </div>
      </div>

    </div>
  );
};

export default About;
