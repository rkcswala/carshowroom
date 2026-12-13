
import React, { useState } from 'react';
import '../style/carRepair.css';
import {useNavigate} from 'react-router-dom';
import serverApi from '../serverapi';
const CarRepair = () => {
  const navigate = useNavigate()

  const [search, setSearch] = useState('');
  const [bookpopup, setbookpopup] = useState(false);

  const stations = [
    {
      id: 1,
      name: 'Premium Auto Garage',
      location: 'Vaishali Nagar, Jaipur',
      address: 'Near Amrapali Circle, Jaipur, Rajasthan',
      phone: '+91 9876543210',
      services: 'Engine Repair, Oil Change, Car Wash',
      rating: '4.8',
      map: 'https://www.google.com/maps/search/?api=1&query=car+repair+Vaishali+Nagar+Jaipur'
    },
    {
      id: 2,
      name: 'Royal Car Service Center',
      location: 'Malviya Nagar, Jaipur',
      address: 'Near Gaurav Tower, Jaipur, Rajasthan',
      phone: '+91 9876543211',
      services: 'AC Repair, Brake Repair, Denting',
      rating: '4.7',
      map: 'https://www.google.com/maps/search/?api=1&query=car+repair+Malviya+Nagar+Jaipur'
    },
    {
      id: 3,
      name: 'Speed Auto Care',
      location: 'Mansarovar, Jaipur',
      address: 'Near Mansarovar Metro Station, Jaipur',
      phone: '+91 9876543212',
      services: 'Battery, Tyre, General Service',
      rating: '4.6',
      map: 'https://www.google.com/maps/search/?api=1&query=car+repair+Mansarovar+Jaipur'
    },
    {
      id: 4,
      name: 'City Car Workshop',
      location: 'Jagatpura, Jaipur',
      address: 'Near Akshay Patra, Jagatpura, Jaipur',
      phone: '+91 9876543213',
      services: 'Engine, Suspension, Washing',
      rating: '4.5',
      map: 'https://www.google.com/maps/search/?api=1&query=car+repair+Jagatpura+Jaipur'
    }
  ];

  const filteredStations = stations.filter((station) =>
    station.name.toLowerCase().includes(search.toLowerCase()) ||
    station.location.toLowerCase().includes(search.toLowerCase())
  );


  const [form, setForm] = useState({
      name: '',
      address: '',
      phone: '',
      date: '',
      
    });
  
  
    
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
  
        const response = await fetch(`${serverApi}/api/service/repairbooking`,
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
       
        alert('Service booking successfully 👍!');
  
       
        setForm({
          name: '',
          address: '',
          phone: '',
          date: '',
          
        });
  
        navigate('/');
  
      } catch (error) {
        alert(error.message || 'An error occurred while booking.😒');
  
      } 
    };
  return (
    <div className="repair-page">

      {/* Hero Section */}
      <div className="repair-hero">
        <h1>Car Repair & Maintenance</h1>
        <p>Find the best car repair stations near you.</p>

      </div>

      {/* Services */}
      <h2 className="repair-heading">Our Repair Services</h2>

      <div className="service-container">
        <div className="service-box">
          <h3>🔧 Engine Repair</h3>
          <p>Professional engine inspection and repair.</p>
        </div>

        <div className="service-box">
          <h3>❄️ AC Repair</h3>
          <p>Car AC inspection and maintenance.</p>
        </div>

        <div className="service-box">
          <h3>🛞 Tyre Service</h3>
          <p>Tyre replacement and wheel alignment.</p>
        </div>

        <div className="service-box">
          <h3>🛢️ Oil Change</h3>
          <p>Engine oil and filter replacement.</p>
        </div>
      </div>

      {bookpopup && (
        <div className="servicebook-popup">
          <div className="edit-header">
            <h2>Car Service Booking</h2>
            <button onClick={() => setbookpopup(false)}> × </button>

          </div>



          <form onSubmit={handleSubmit} >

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
              min={new Date().toLocaleDateString()}
              value={form.date}
              onChange={handleChange}
              required
            />


            <button type="submit">
              Book Now
            </button>

          </form>

        </div>
      )}
      <h2 className="repair-heading">Nearby Repair Stations</h2>

      <div className="station-container">

        {filteredStations.length > 0 ? (
          filteredStations.map((station) => (

            <div className="station-card" key={station.id}>

              <div className="station-image">
                <img
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600"
                  alt="Car repair workshop"
                />
              </div>

              <div className="station-info">

                <h2>{station.name}</h2>

                <p>📍 {station.location}</p>

                <p>{station.address}</p>

                <p>⭐ {station.rating} Rating</p>

                <p>📞 {station.phone}</p>

                <p><b>Services:</b> {station.services}</p>

                <div className="station-buttons">

                  <a
                    href={station.map}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Location
                  </a>

                  <button onClick={() => setbookpopup(true)}>Book Service</button>

                </div>

              </div>

            </div>

          ))
        ) : (
          <h2>No Repair Station Found!</h2>
        )}

      </div>

    </div>
  );
};

export default CarRepair;
