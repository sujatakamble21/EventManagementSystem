import React, { useState, useEffect } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import axios from 'axios';

export default function RegisterEvent() {
  const [services, setServices] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactno: '',
    eventtype: '',  // This should match the service name
    eventDate: '',
    location: '',
  });

  useEffect(() => {
    axios.get('http://localhost:8080/service/all')
      .then(res => setServices(res.data))
      .catch(err => console.error('Error fetching services:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEventTypeChange = (e) => {
    const selectedService = services.find(s => s.id === parseInt(e.target.value));
    setFormData({ ...formData, eventtype: selectedService?.name || '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/event/register', formData);
      alert('Event registered successfully!');
      setFormData({
        name: '',
        email: '',
        contactno: '',
        eventtype: '',
        eventDate: '',
        location: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div>
      <NavBar />
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="card shadow-lg border-0">
                <div className="card-body p-4">
                  <h3 className="card-title text-center mb-4 text-primary">Register Your Event</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Your Name</label>
                      <input type="text" className="form-control" name="name" required value={formData.name} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email ID</label>
                      <input type="email" className="form-control" name="email" required value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Contact No</label>
                      <input type="tel" className="form-control" name="contactno" required value={formData.contactno} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Select Event Type (Service)</label>
                      <select className="form-select" value={services.find(s => s.name === formData.eventtype)?.id || ''} onChange={handleEventTypeChange} required>
                        <option value="">-- Select Event --</option>
                        {services.map(service => (
                          <option key={service.id} value={service.id}>{service.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Event Date</label>
                      <input type="date" className="form-control" name="eventDate" required value={formData.eventDate} onChange={handleChange} />
                    </div>
                    <div className="mb-4">
                      <label className="form-label">Event Location</label>
                      <input type="text" className="form-control" name="location" required value={formData.location} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Register Event</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
