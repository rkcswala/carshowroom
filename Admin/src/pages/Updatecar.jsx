
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import serverapi from '../serverapi.js';


const Updatecar = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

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

  // 1. Fetch existing car details
  // const fetchcardetails = async () => {
  //   try {
  //     const response = await fetch(
  //       'http://localhost:3000/api/getcardetails'
  //     );

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error( 'Failed to fetch car details');
  //     }

  //     const allcars = data.addcardetails || [];

  //     const selectedCar = allcars.find(
  //       (item) => item._id === id
  //     );

  //     if (!selectedCar) {
  //       alert('Car not found.');
  //       navigate('/dashboard');
  //       return;
  //     }

  //     setCar({
  //       name: selectedCar.name || '',
  //       brand: selectedCar.brand || '',
  //       price: selectedCar.price || '',
  //       model: selectedCar.model || '',
  //       year: selectedCar.year || '',
  //       fuel: selectedCar.fuel || '',
  //       transmission: selectedCar.transmission || '',
  //       type: selectedCar.type || '',
  //       color: selectedCar.color || '',
  //       mileage: selectedCar.mileage || '',
  //       seats: selectedCar.seats || '',
  //       image: selectedCar.image || '',
  //       description: selectedCar.description || '',
  //       features: Array.isArray(selectedCar.features)
  //         ? selectedCar.features.join(', ')
  //         : ''
  //     });

  //   } catch (error) {
  //     console.log('Fetch Error:', error);
  //     alert('Unable to fetch car details.');
  //   }
  // };

  // useEffect(() => {
  //   fetchcardetails();
  // }, [id]);

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCar((prev) => ({
      ...prev,
      [name]: value
    }));
  };

 
  const updatebtn = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(`${serverapi}/showroomcar/updatecar`,
       
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...car,
            price: Number(car.price),
            year: Number(car.year),
            seats: Number(car.seats),
            features: car.features
              .split(',')
              .map((item) => item.trim())
              .filter((item) => item !== '')
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert('Car Details Updated Successfully!');

        navigate('/dashboard');

      } else {
        alert(data.message || 'Car update failed.');
      }

    } catch (error) {
      
      alert('Something went wrong while updating car.');
    } 
  };

  return (
    <div className="addcar-page">

      <div className="addcar-header">
        <div>
          <h1>Update Car Details</h1>
          <p>Update vehicle information in your showroom inventory.</p>
        </div>
      </div>

      <form onSubmit={updatebtn} className="addcar-form">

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
              required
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
            <select
              name="type"
              value={car.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Luxury">Luxury</option>
              <option value="Sports">Sports</option>
            </select>
          </div>

        </div>

        <h3>⚙️ Car Specifications</h3>

        <div className="addcar-grid">

          <div className="addcar-group">
            <label>Fuel Type</label>
            <select
              name="fuel"
              value={car.fuel}
              onChange={handleChange}
              required
            >
              <option value="">Select Fuel</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
              <option value="CNG">CNG</option>
            </select>
          </div>

          <div className="addcar-group">
            <label>Transmission</label>
            <select
              name="transmission"
              value={car.transmission}
              onChange={handleChange}
              required
            >
              <option value="">Select Transmission</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>

          <div className="addcar-group">
            <label>Color</label>
            <input
              name="color"
              value={car.color}
              onChange={handleChange}
              placeholder="Black"
              required
            />
          </div>

          <div className="addcar-group">
            <label>Mileage</label>
            <input
              name="mileage"
              value={car.mileage}
              onChange={handleChange}
              placeholder="15 km/l"
              required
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
              required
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
              required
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
            required
          />
        </div>

        <div className="addcar-group">
          <label>Features (Separate with commas)</label>
          <textarea
            name="features"
            value={car.features}
            onChange={handleChange}
            placeholder="Sunroof, Airbags, ABS, Touchscreen"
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

          <button
            type="button"
            className="submit-btn"
            onClick={() => navigate('/dashboard')}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit-btn"
            
          >
            {loading ? 'Updating...' : 'Update Car'}
          </button>

        </div>

      </form>
    </div>
  );
};

export default Updatecar;
