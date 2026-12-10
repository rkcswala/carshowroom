
import React, { useState } from 'react';
import '../style/customersupport.css';
import {useNavigate} from 'react-router-dom'
const CustomerSupport = () => {
 const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Your message has been submitted successfully!');

    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    navigate('/Service')

  };

  const faqs = [
    {
      question: 'How can I book a car?',
      answer: 'You can book your favourite car through our website.'
    },
    {
      question: 'How can I book a test drive?',
      answer: 'Visit our Test Drive page and fill out the booking form.'
    },
    {
      question: 'Do you provide car insurance?',
      answer: 'Yes, we provide different car insurance plans.'
    },
    {
      question: 'How can I contact customer support?',
      answer: 'You can contact us through phone, email or contact form.'
    }
  ];

  return (
    <div className="support-page">

     
      <div className="support-header">
        <h1>Customer Support</h1>
        <p>We are always here to help you!</p>
      </div>

    
      <h2 className="support-title">How Can We Help You?</h2>

      <div className="support-contact">

        <div className="contact-card">
          <h2>📞</h2>
          <h3>Call Us</h3>
          <p>+91 987654****</p>
        </div>

        <div className="contact-card">
          <h2>📧</h2>
          <h3>Email Us</h3>
          <p>support@carshowroom.com</p>
        </div>

        <div className="contact-card">
          <h2>📍</h2>
          <h3>Visit Us</h3>
          <p>Jaipur, Rajasthan, India</p>
        </div>

      </div>

      {/* Contact Form */}
      <div className="support-container">

        <div className="support-form">

          <h2>Send Us a Message</h2>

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

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Submit Message
            </button>

          </form>

        </div>

      </div>

      {/* FAQ Section */}
      <h2 className="support-title">Frequently Asked Questions</h2>

      <div className="faq-container">

        {faqs.map((faq, index) => (

          <div className="faq-card" key={index}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>

        ))}

      </div>

    </div>
  );
};

export default CustomerSupport;
