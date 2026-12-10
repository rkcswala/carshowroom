
import React, { useState } from 'react';
import '../style/carwash.css';

const CarWash = () => {

const [carwashpopup ,setcarwashpopup] = useState(false)

  const washPlans = [
    {
      id: 1,
      name: 'Basic Wash',
      price: '₹299',
      duration: '20 Minutes',
      features: [
        'Exterior Car Wash',
        'Water Cleaning',
        'Tyre Cleaning',
        'Basic Drying'
      ]
    },
    {
      id: 2,
      name: 'Standard Wash',
      price: '₹599',
      duration: '40 Minutes',
      features: [
        'Exterior Wash',
        'Interior Cleaning',
        'Dashboard Cleaning',
        'Tyre Polishing',
        'Vacuum Cleaning'
      ]
    },
    {
      id: 3,
      name: 'Premium Wash',
      price: '₹999',
      duration: '60 Minutes',
      features: [
        'Complete Car Wash',
        'Interior Deep Cleaning',
        'Dashboard Polish',
        'Tyre Polish',
        'Seat Cleaning',
        'Body Waxing'
      ]
    }
  ];

  return (
    <div className="carwash-page">

      {/* Header */}
      <div className="carwash-header">
        <h1>Professional Car Washing</h1>
        <p>Give your car a fresh and shining look.</p>
      </div>

      {/* Services */}
      <h2 className="wash-title">Our Washing Services</h2>

      <div className="wash-services">

        <div className="wash-service">
          <h3>🚗 Exterior Wash</h3>
          <p>Remove dust and dirt from your car.</p>
        </div>

        <div className="wash-service">
          <h3>🧹 Interior Cleaning</h3>
          <p>Complete interior cleaning and vacuuming.</p>
        </div>

        <div className="wash-service">
          <h3>✨ Car Polishing</h3>
          <p>Make your car shine like new.</p>
        </div>

      </div>

      {carwashpopup&&(
        <div className="washbook-card">
          <div className="edit-header">
            <h2>Book Your Car Wash</h2>
            
            <button onClick={() => setcarwashpopup(false)} id='clsBtn'>×</button>

          </div>
        
        <form >
          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            // value={formData.name}
            // onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter 10 digit phone number"
            pattern="[0-9]{10}"
            // value={formData.phone}
            // onChange={handleChange}
            required
          />

          <label>Wash Package</label>
          <select
            name="washType"
            // value={formData.washType}
            // onChange={handleChange}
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
            // min={new Date().toISOString().split('T')[0]}
            // value={formData.date}
            // onChange={handleChange}
            required
          />

          <label>Booking Time</label>
          <select
            name="time"
            // value={formData.time}
            // onChange={handleChange}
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
      )}


      <h2 className="wash-title">Choose Your Wash Package</h2>

      <div className="wash-container">

        {washPlans.map((plan) => (

          <div className="wash-card" key={plan.id}>

            <h2>{plan.name}</h2>

            <h1>{plan.price}</h1>

            <p>Duration: {plan.duration}</p>

            <hr />

            <h3>What's Included?</h3>

            {plan.features.map((feature, index) => (
              <p key={index}>✓ {feature}</p>
            ))}

           <button onClick={()=>setcarwashpopup(true)}>Book Now</button>

          </div>

        ))}

      </div>

    </div>
  );
};

export default CarWash;
