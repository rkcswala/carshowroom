
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import serverapi from '../serverapi.js';

const AddCar = () => {
  const navigate = useNavigate();

  const [car, setCar] = useState({
    name: '',
    brand: '',
    price: '',
    model: '',
    year: '',
    fuel: '',
    transmission: '',
    type: '',
    color: '',
    mileage: '',
    seats: '',
    image: '',
    description: '',
    features: ''
  });

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverapi}/showroomcar/addnewcar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(car)
      })

      const data = await response.json()

      alert('New Car Added Successfully!');
      navigate('/Dashboard');
      setCar({
        name: '',
        brand: '',
        price: '',
        model: '',
        year: '',
        fuel: '',
        transmission: '',
        type: '',
        color: '',
        mileage: '',
        seats: '',
        image: '',
        description: '',
        features: ''
      });
    } catch (error) {
      alert(error)
    }


  };

  return (
    <div className="addcar-page">

      <div className="addcar-header">
        <div>
          <h1>Add New Car</h1>
          <p>Add a new vehicle to your showroom inventory.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="addcar-form">

        <h3>🚗 Basic Car Information</h3>

        <div className="addcar-grid">

          <div className="addcar-group">
            <label>Car Name</label>
            <input
              name="name"
              value={car.name}
              onChange={handleChange}
              placeholder="BMW X5"
              required
            />
          </div>

          <div className="addcar-group">
            <label>Brand</label>
            <input
              name="brand"
              value={car.brand}
              onChange={handleChange}
              placeholder="BMW"
              required
            />
          </div>

          <div className="addcar-group">
            <label>Model</label>
            <input
              name="model"
              value={car.model}
              onChange={handleChange}
              placeholder="X5 M Sport"
            />
          </div>

          <div className="addcar-group">
            <label>Manufacturing Year</label>
            <input
              type="number"
              name="year"
              value={car.year}
              onChange={handleChange}
              placeholder="2026"
              required
            />
          </div>

          <div className="addcar-group">
            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              value={car.price}
              onChange={handleChange}
              placeholder="9500000"
              required
            />
          </div>

          <div className="addcar-group">
            <label>Car Type</label>
            <select name="type" value={car.type} onChange={handleChange} required>
              <option value="">Select Type</option>
              <option>SUV</option>
              <option>Sedan</option>
              <option>Hatchback</option>
              <option>Luxury</option>
              <option>Sports</option>
            </select>
          </div>

        </div>

        <h3>⚙️ Car Specifications</h3>

        <div className="addcar-grid">

          <div className="addcar-group">
            <label>Fuel Type</label>
            <select name="fuel" value={car.fuel} onChange={handleChange}>
              <option value="">Select Fuel</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Electric</option>
              <option>Hybrid</option>
              <option>CNG</option>
            </select>
          </div>

          <div className="addcar-group">
            <label>Transmission</label>
            <select name="transmission" value={car.transmission} onChange={handleChange}>
              <option value="">Select Transmission</option>
              <option>Manual</option>
              <option>Automatic</option>
            </select>
          </div>

          <div className="addcar-group">
            <label>Color</label>
            <input
              name="color"
              value={car.color}
              onChange={handleChange}
              placeholder="Black"
            />
          </div>

          <div className="addcar-group">
            <label>Mileage</label>
            <input
              name="mileage"
              value={car.mileage}
              onChange={handleChange}
              placeholder="15 km/l"
            />
          </div>

          <div className="addcar-group">
            <label>Seating Capacity</label>
            <input
              type="number"
              name="seats"
              value={car.seats}
              onChange={handleChange}
              placeholder="5"
            />
          </div>

          <div className="addcar-group">
            <label>Car Image URL</label>
            <input
              type="url"
              name="image"
              value={car.image}
              onChange={handleChange}
              placeholder="https://example.com/car.jpg"
            />
          </div>

        </div>

        <h3>📝 Additional Details</h3>

        <div className="addcar-group">
          <label>Description</label>
          <textarea
            name="description"
            value={car.description}
            onChange={handleChange}
            placeholder="Enter car description..."
            rows="4"
          />
        </div>

        <div className="addcar-group">
          <label>Features</label>
          <textarea
            name="features"
            value={car.features}
            onChange={handleChange}
            placeholder="Sunroof, Airbags, ABS, Touchscreen..."
            rows="3"
          />
        </div>

        {car.image && (
          <div className="car-preview">
            <h3>Car Image Preview</h3>
            <img src={car.image} alt="Car Preview" />
          </div>
        )}

        <div className="addcar-buttons">
          <button type="reset" className="reset-btn"
            onClick={() => setCar({
              name: '', brand: '', price: '', model: '',
              year: '', fuel: '', transmission: '', type: '',
              color: '', mileage: '', seats: '', image: '',
              description: '', features: ''
            })}>
            Reset
          </button>

          <button type="submit" className="submit-btn">
            + Add New Car
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddCar;
