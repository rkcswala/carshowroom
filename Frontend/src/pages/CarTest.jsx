
import React, { useState } from 'react';
import '../style/cartest.css';
import {useNavigate} from 'react-router-dom'
const CarTest = () => {
 const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    car: '',
    date: '',
    time: ''
  });

  const cars = [
    'BMW M4',
    'Audi A6',
    'Mercedes C-Class',
    'Toyota Fortuner',
    'Range Rover',
    'Porsche 911'
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Test Drive Booked Successfully!\nName: ${form.name}\nCar: ${form.car}`);

    setForm({
      name: '',
      phone: '',
      car: '',
      date: '',
      time: ''
    });

    navigate('/Service')
  };

  return (
    <div className="testdrive-page">

      <div className="testdrive-header">
        <h1>Book Your Test Drive</h1>
        <p>Experience your dream car before you buy it!</p>
      </div>

      <div className="testdrive-container">

        <div className="testdrive-info">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700"
            alt="Luxury car"
          />

          <h2>Experience Your Dream Car</h2>

          <p>
            Book a test drive today and experience the performance,
            comfort and style of your favourite car.
          </p>

          <h3>Why Book a Test Drive?</h3>

          <p>✓ Experience real driving performance</p>
          <p>✓ Check comfort and features</p>
          <p>✓ Expert assistance</p>
          <p>✓ Easy booking process</p>
        </div>

        {/* Booking Form */}
        <div className="testdrive-form">

          <h2>Test Drive Booking Form</h2>

          <form onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              pattern="[0-9]{10}"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label>Select Car</label>
            <select
              name="car"
              value={form.car}
              onChange={handleChange}
              required
            >
              <option value="">Choose your car</option>

              {cars.map((car, index) => (
                <option key={index} value={car}>
                  {car}
                </option>
              ))}

            </select>

            <label>Select Date</label>
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={handleChange}
              required
            />

            <label>Select Time</label>
            <select
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            >
              <option value="">Choose time</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
            </select>

            <button type="submit">
              Book Test Drive
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default CarTest;
