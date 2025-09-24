import React, { useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import Footer from './Footer';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/contact/submit', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      alert('Error sending message');
      console.error(err);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="container py-5">
        <h2 className="text-center mb-5">Get in Touch with Us</h2>

        <div className="row">
          
<div className="col-md-6 mb-4">
  <div className="card shadow-sm p-4 h-100">
    <h4 className="mb-4">Contact Information</h4>
    <p style={{ fontSize: '1.2rem' }}>
      <i className="bi bi-envelope-fill me-2" style={{ color: '#0d6efd' }}></i>
      <strong>Email:</strong> aarambhcreations@gmail.com
    </p>
    <p style={{ fontSize: '1.2rem' }}>
      <i className="bi bi-telephone-fill me-2" style={{ color: '#0d6efd' }}></i>
      <strong>Phone:</strong> +91 8010961609
    </p>
    <p style={{ fontSize: '1.2rem' }}>
      <i className="bi bi-geo-alt-fill me-2" style={{ color: '#0d6efd' }}></i>
      <strong>Address:</strong> 123 Event Avenue, Dhankawadi, Pune, Maharashtra, India, 411043
    </p>
  </div>
</div>

         
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm p-4 h-100">
              <h4 className="mb-4">Send Us a Message</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Write your message..."
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>

        
        <div className="text-center mt-4 mb-3">
          <h4>Our Location</h4>
          <p>Find us here on the map. We look forward to meeting you!</p>
        </div>

        <div className="d-flex justify-content-center mb-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.103131602236!2d73.8478072148378!3d18.520430387410504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c070f0a6f8d1%3A0xa6a34e1cd823af9a!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1627743186437!5m2!1sen!2sin"
            width="600"    
            height="400"   
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Google Map"
          ></iframe>
        </div>
      </div>

      <Footer />
    </div>
  );
}
