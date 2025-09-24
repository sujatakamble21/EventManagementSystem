import React from 'react';
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaClipboardList, FaEnvelope, FaPhoneAlt, FaCheckCircle, FaUserCheck } from 'react-icons/fa';

export default function SlideBar() {
  return (
    <div className="bg-white border-end shadow-sm vh-100 p-4" style={{ width: '240px' }}>
      <h4 className="mb-4 fw-bold text-primary text-center">Admin Panel</h4>
      <nav className="nav flex-column">
        <Link to="/dhome" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaTachometerAlt className="me-2" /> Dashboard
        </Link>
        <Link to="/dservice" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaClipboardList className="me-2" /> Services
        </Link>
        <Link to="/registeredevents" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaClipboardList className="me-2" /> Registered Events
        </Link>
        <Link to="/dcontact" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaPhoneAlt className="me-2" /> Done Contact
        </Link>
        <Link to="/clientvisited" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaUserCheck className="me-2" /> Client Visited
        </Link>
        <Link to="/eventdone" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaCheckCircle className="me-2" /> Event Done
        </Link>
        <Link to="/messages" className="nav-link text-dark mb-3 d-flex align-items-center">
          <FaEnvelope className="me-2" /> Messages
        </Link>
      </nav>
    </div>
  );
}
