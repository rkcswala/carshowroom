
import React, { useState } from 'react';
import '../style/contact.css';
import serverApi from '../serverapi';

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverApi}/api/contact/postmessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      alert('Message send Successfully.')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      alert('Messagge error', error)
    }
  };

  return (
    <div className="contact">

      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We Would Love To Hear From You</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>📍 Address: Jaipur, Rajasthan, India</p>

          <p>📞 Phone: +91 *********</p>

          <p>📧 Email: carshowroom@gmail.com</p>

          <p>🕒 Opening Hours: 9 AM - 8 PM</p>

        </div>

        <div className="contact-form">

          <h2>Send Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Enter Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;
