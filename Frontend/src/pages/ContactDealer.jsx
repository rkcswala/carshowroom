
import React, { useState } from 'react';
import '../style/contactdealer.css'

const ContactDealer = () => {

  const [search, setSearch] = useState('');

  const dealers = [
    {
      id: 1,
      name: 'BMW Motors',
      city: 'Jaipur',
      address: 'Tonk Road, Jaipur, Rajasthan',
      phone: '+91 9876543210',
      brand: 'BMW'
    },
    {
      id: 2,
      name: 'Audi Car Dealer',
      city: 'Delhi',
      address: 'Connaught Place, New Delhi',
      phone: '+91 9876543211',
      brand: 'Audi'
    },
    {
      id: 3,
      name: 'Mercedes Benz Showroom',
      city: 'Mumbai',
      address: 'Andheri East, Mumbai',
      phone: '+91 9876543212',
      brand: 'Mercedes'
    },
    {
      id: 4,
      name: 'Toyota Motors',
      city: 'Jaipur',
      address: 'Malviya Nagar, Jaipur',
      phone: '+91 9876543213',
      brand: 'Toyota'
    }
  ];

  const filteredDealers = dealers.filter((dealer) =>
    dealer.name.toLowerCase().includes(search.toLowerCase()) ||
    dealer.city.toLowerCase().includes(search.toLowerCase()) ||
    dealer.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dealer-page">

      {/* Header */}
      <div className="dealer-header">
        <h1>Contact Our Dealers</h1>
        <p>Find your nearest car dealer and get the best deals.</p>
      </div>

      <h2 className="dealer-title">Our Dealers</h2>

      <div className="dealer-container">

        {filteredDealers.length > 0 ? (
          filteredDealers.map((dealer) => (

            <div className="dealer-card" key={dealer.id}>

              <h2>🚗 {dealer.name}</h2>

              <p><b>Brand:</b> {dealer.brand}</p>

              <p><b>City:</b> {dealer.city}</p>

              <p><b>Address:</b> {dealer.address}</p>

              <p><b>Phone:</b> {dealer.phone}</p>

              <div className="dealer-buttons">

                <a href={`tel:${dealer.phone}`}>
                  Call Dealer
                </a>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dealer.address)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Location
                </a>

              </div>

            </div>

          ))
        ) : (
          <h2>No Dealer Found!</h2>
        )}

      </div>

      {/* Contact Form */}
      <div className="dealer-contact">

        <h2>Send Dealer Enquiry</h2>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert('Your enquiry has been submitted!');
          e.target.reset();
        }}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            required
          />

          <select required defaultValue="">
            <option value="" disabled>Select Car Brand</option>
            <option>BMW</option>
            <option>Audi</option>
            <option>Mercedes</option>
            <option>Toyota</option>
            <option>Other</option>
          </select>

          <textarea
            placeholder="Write your enquiry..."
            rows="4"
            required
          />

          <button type="submit">Submit Enquiry</button>

        </form>

      </div>

    </div>
  );
};

export default ContactDealer;
