import React, { useEffect, useState } from 'react';
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './NavBar';
import Footer from './Footer';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';
import CountUp from 'react-countup';

export default function Home() {
  const words = ['Memorable', 'Fantastic', 'Extraordinary'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
  AOS.init({ duration: 1200, once: true });
   }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactno: '',
    eventtype: '',
    eventDate: '',
    location: '',
  });

  const [showModal, setShowModal] = useState(false);

  // Show modal after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Lock scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : 'auto';
  }, [showModal]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/event/register', formData);
      console.log('Server response:', response.data);
      alert('Event registered successfully!');
      setShowModal(false);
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

      {/* Hero Section */}
      <section>
        <div className="hero-section d-flex align-items-center justify-content-center text-center text-white">
          <div>
            <h1 className="display-4" style={{ fontSize: '5rem', fontWeight: 'bold' }}>
              Making Your Event
            </h1>
            <h2 className="rotate-word">{words[index]}</h2>
          </div>
        </div>
      </section>

      {/* Custom Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <h4 className="text-center mb-4" style={{ color: '#343a40', fontWeight: 'bold' }}>
                    Making Your Event Unforgettable!
                  </h4>
                  <h6 className="text-center mb-4" style={{ color: '#343a40' }}>
                    Fill the Details below, and our expert team will reach out to plan the perfect event for you.
                  </h6>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Your Name</label>
                      <input type="text" className="form-control" name="name" required onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email ID</label>
                      <input type="email" className="form-control" name="email" required onChange={handleChange} />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Contact No</label>
                      <input type="tel" className="form-control" name="contactno" required onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Event Type</label>
                      <select className="form-select" name="eventtype" required onChange={handleChange}>
                        <option value="">Select Event Type</option>
                        <option>Corporate Event</option>
                        <option>Engagement Event</option>
                        <option>Birthday Party</option>
                        <option>Wedding Event</option>
                      </select>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Event Date</label>
                      <input type="date" className="form-control" name="eventDate" required onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-4">
                      <label className="form-label">Event Location</label>
                      <input type="text" className="form-control" name="location" required onChange={handleChange} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

     {/* Successful Events Section */}
<section className="py-5 text-center position-relative overflow-hidden">
  <div className="container">
    <h2 className="mb-5" data-aos="fade-down">Our Successful Events</h2>
    <div className="row g-4">
      {[
        { number: 200, text: 'Corporate Events', color: 'primary', gradient: 'bg-gradient-primary' },
        { number: 150, text: 'Corporate Clients', color: 'success', gradient: 'bg-gradient-success' },
        { number: 250, text: 'Engagement Events', color: 'warning', gradient: 'bg-gradient-warning' },
        { number: 400, text: 'Birthday Parties', color: 'danger', gradient: 'bg-gradient-danger' },
      ].map((item, idx) => (
        <div className="col-6 col-md-3" key={idx} data-aos="zoom-in" data-aos-delay={idx * 100}>
          <div className={`p-4 rounded-3 shadow-lg text-white ${item.gradient} position-relative event-card-hover`}>
            <h3>
              <CountUp end={item.number} suffix="+" duration={2} />
            </h3>
            <p className="mb-0">{item.text}</p>
            <span className="decor decor-one"></span>
            <span className="decor decor-two"></span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


            {/* Our Work Section */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="mb-4">Our Work</h2>

          {/* Row 1: 1 Video + 2 Images */}
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="ratio ratio-16x9">
                <iframe src="https://www.youtube.com/embed/TDF-AuwOA54" title="Event Video 1" allowFullScreen></iframe>
              </div>
            </div>
            {[
              { img: 'event1.jpeg', title: 'Corporate Meet', location: 'JW Marriott, Pune' },
              { img: 'event2.jpg', title: 'Engagement Ceremony', location: 'The Leela, Pune' },
            ].map((item, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className="card shadow-sm h-100">
                  <div className="ratio ratio-16x9">
                    <img src={`images/${item.img}`} className="img-fluid rounded-top" alt={item.title} />
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">Completed at {item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 4 Images */}
          <div className="row">
            {[
              { img: 'event3.jpeg', title: 'Birthday Bash', location: 'Hyatt Regency, Pune' },
              { img: 'event4.jpeg', title: 'Product Launch', location: 'Taj Lands End, Pune' },
              { img: 'event5.jpeg', title: 'Haladi Cermony', location: 'Ramoji Film City, Pune' },
              { img: 'event6.jpeg', title: 'Wedding Event', location: 'ITC Grand Chola, Pune' },
            ].map((item, idx) => (
              <div className="col-md-3 mb-4" key={idx}>
                <div className="card shadow-sm h-100">
                  <div className="ratio ratio-16x9">
                    <img src={`images/${item.img}`} className="img-fluid rounded-top" alt={item.title} />
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">Completed at {item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3: 2 Images + 1 Video */}
          <div className="row">
            {[
              { img: 'event7.jpeg', title: 'Wedding Reception', location: 'Radisson Blu, Pune' },
              { img: 'event8.png', title: 'Corporate Meet', location: 'TCS Pune' },
            ].map((item, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className="card shadow-sm h-100">
                  <div className="ratio ratio-16x9">
                    <img src={`images/${item.img}`} className="img-fluid rounded-top" alt={item.title} />
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">Completed at {item.location}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="col-md-4 mb-4">
              <div className="ratio ratio-16x9">
                <iframe src="https://www.youtube.com/embed/ixQGbNTKHPs" title="Event Video 2" allowFullScreen></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
<div className="floating-buttons-vertical">
  {/* WhatsApp Icon */}
  <a
    href="https://wa.me/918010961609"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="/images/whatsapp.png" alt="WhatsApp" className="float-icon" />
  </a>

  {/* Phone Icon */}
  <a href="tel:+918010961609">
    <img src="/images/phone.png" alt="Phone" className="float-icon" />
  </a>
</div>



      <Footer />
    </div>
  );
}
