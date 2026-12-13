
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../style/cardetails.css';

import Primarybtn from '../components/Primarybtn';
import serverApi from '../serverapi';

const Cardetails = () => {

  const [cars, setCars] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();


  const fetchCarDetails = async () => {
    try {
      const response = await fetch(`${serverApi}/api/showroomcar/getcardetails`);
       

      const data = await response.json();

      if (response.ok && data.success) {
        setCars(data.addcardetails || []);
      } else {
        console.log(data.message || 'Unable to fetch cars');
      }

    } catch (error) {
      console.error('Error fetching car details:', error);
    } 
  };

  useEffect(() => {
    fetchCarDetails();
  }, []);

  const car = cars.find( (item) => String(item._id) === String(id) || String(item.id) === String(id)  );
   
             


  const handleBookBtn = () => {
    navigate(`/CarBook`);
  };

  const contactDealerBtn = () => {
    navigate('/ContactDealer');
  };

  if (!car) {
    return (
      <div className="car-details-page">
        <h2>Car not found!</h2>
        <button onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  const features = Array.isArray(car.features)
    ? car.features
    : typeof car.features === 'string'
      ? car.features.split(',').map((item) => item.trim()).filter(Boolean)
      : [];

  return (
    <div className="car-details-page">

      <div className="details-container">

        <div className="car-image-section">
          <img src={car.image} alt={car.name} />
        </div>

        <div className="car-info-section">

          <span className="car-type">{car.type || car.category}</span>

          <h1>{car.name}</h1>

          <p className="car-brand">
            Brand: {car.brand}
          </p>

          <h2 className="car-price">
            {car.price || 'Price on Request'}
          </h2>

          <p className="car-description">
            {car.description}
          </p>

          <div className="action-buttons">

            <Primarybtn
              title="Book Car"
              event={handleBookBtn}
            />

            <Primarybtn
              title="Contact Dealer"
              event={contactDealerBtn}
            />

          </div>

        </div>

      </div>

      <div className="specifications">

        <h2>Car Specifications</h2>

        <div className="spec-grid">

          <div className="spec-card">
            <h4>Model Year</h4>
            <p>{car.year || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Fuel Type</h4>
            <p>{car.fuel || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Transmission</h4>
            <p>{car.transmission || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Mileage</h4>
            <p>{car.mileage || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Engine</h4>
            <p>{car.engine || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Seating Capacity</h4>
            <p>{car.seats ? `${car.seats} Persons` : 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Car Color</h4>
            <p>{car.color || 'N/A'}</p>
          </div>

          <div className="spec-card">
            <h4>Vehicle Type</h4>
            <p>{car.type || car.category || 'N/A'}</p>
          </div>

        </div>

      </div>

      <div className="car-features">

        <h2>Features & Facilities</h2>

        <div className="features-grid">

          {features.length > 0 ? (
            features.map((feature, index) => (
              <div key={index}>
                ✓ {feature}
              </div>
            ))
          ) : (
            <p>No features available.</p>
          )}

        </div>

      </div>

    </div>
  );
};

export default Cardetails;
