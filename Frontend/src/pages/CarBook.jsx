
import React, { useState } from 'react';
import '../style/carbook.css';
import { useNavigate } from 'react-router-dom';
import serverApi from '../serverapi';

const CarBook = () => {



  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    date: '',
    payment: ''
  });

  const [loading, setLoading] = useState(false);

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {

      const response = await fetch(
        `${serverApi}/api/carbooking/book`,
        
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Booking failed');
      }
     
      alert('Car booking successfully 👍!');

     
      setForm({
        name: '',
        address: '',
        phone: '',
        date: '',
        payment: ''
      });

      navigate('/');

    } catch (error) {
      alert(error.message || 'An error occurred while booking.😒');

    } 
  };

  return (
    <div className="carbook-page">

      <div className="carbook-header">
        <h1>Book Your Dream Car</h1>
        <p>Choose your favourite car and book it today!</p>
      </div>

      <div className="carbook-container">

        <div className="carbook-info">

          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700"
            alt="Luxury Car"
          />

          <h2>Find Your Perfect Car</h2>

          <p>
            Book your favourite car with our simple and easy
            booking process.
          </p>

          <h3>Why Book With Us?</h3>

          <p>✓ Best Car Collection</p>
          <p>✓ Easy Booking Process</p>
          <p>✓ Affordable Prices</p>
          <p>✓ Customer Support</p>

        </div>

        <div className="carbook-form">

          <h2>Car Booking Form</h2>

          <form onSubmit={handleSubmit}>

            <label>Customer Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter your address"
              value={form.address}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit phone number"
              pattern="[0-9]{10}"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label>Booking Date</label>
            <input
              type="date"
              name="date"
              min={new Date().toLocaleDateString('en-GB')}
              value={form.date}
              onChange={handleChange}
              required
            />

            <label>Payment Method</label>
            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="UPI">UPI</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Cash">Cash</option>
            </select>

            <button type="submit">
              Book Now
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default CarBook;
