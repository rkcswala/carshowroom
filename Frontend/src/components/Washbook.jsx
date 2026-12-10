
import React, { useState } from 'react';


const Washbook = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: '',
    washType: '',
    date: '',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Car wash booking submitted successfully!');

    setFormData({
      name: '',
      phone: '',
      car: '',
      washType: '',
      date: '',
      time: ''
    });
  };

  return (
    <div className="washbook-container">
      <div className="washbook-card">
        <h1>Book Your Car Wash</h1>
        <p>Give your car a fresh and clean look!</p>

        <form onSubmit={handleSubmit}>
          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter 10 digit phone number"
            pattern="[0-9]{10}"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Wash Package</label>
          <select
            name="washType"
            value={formData.washType}
            onChange={handleChange}
            required
          >
            <option value="">Select wash package</option>
            <option value="Basic Wash - ₹299">Basic Wash - ₹299</option>
            <option value="Standard Wash - ₹599">Standard Wash - ₹599</option>
            <option value="Premium Wash - ₹999">Premium Wash - ₹999</option>
          </select>

          <label>Booking Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toISOString().split('T')[0]}
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Booking Time</label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          >
            <option value="">Select time</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="11:00 AM">11:00 AM</option>
            <option value="12:00 PM">12:00 PM</option>
            <option value="02:00 PM">02:00 PM</option>
            <option value="03:00 PM">03:00 PM</option>
            <option value="04:00 PM">04:00 PM</option>
          </select>

          <button type="submit">Book Car Wash</button>
        </form>
      </div>
    </div>
  );
};

export default Washbook;
