import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <div>
      <footer className="bg-dark text-white pt-4 pb-2 mt-5">
        <div className="container">
          <div className="row">

           {/* About Us */}
  <div className="col-md-4 mb-4 text-start">
  <img 
    src="/images/footerlogo.png"
    alt="Aarambh Creations Logo" 
    className="mb-3" 
    style={{ maxWidth: '150px', height: 'auto' }} 
  />
  <p className="text-light">
    Aarambh Creations is your one-stop destination for exceptional event planning services. 
    From weddings to corporate gatherings, we make your events truly memorable.  
  </p>
</div>



            {/* Quick Links */}
            <div className="col-md-4 mb-4">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li><Link to="/about" className="text-white text-decoration-none">About Us</Link></li>
                <li><Link to="/service" className="text-white text-decoration-none">Services</Link></li>
                 <li><Link to="/gallery" className="text-white text-decoration-none">Gallery</Link></li>
                <li><Link to="/register" className="text-white text-decoration-none">Register Event</Link></li>
                <li><Link to="/contact" className="text-white text-decoration-none">Contact Us</Link></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="col-md-4 mb-4">
              <h5>Contact Us</h5>
              <p className="mb-1">📍 123 Event Avenue, Dhankawadi, Pune, Maharashtra, India, 411043</p>
              <p className="mb-1">📞 +91 8010961609</p>
              <p className="mb-3">✉️ aarambhcreations@gmail.com</p>

              {/* Social Media Links */}
              <div className="mt-3">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-5">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-5">
                  <i className="bi bi-youtube"></i>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-5">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://wa.me/918010961609" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-5">
                  <i className="bi bi-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-3 small text-light">
            &copy; {new Date().getFullYear()} Aarambh Creations. All rights reserved | Developed by Sujata Kamble
          </div>
        </div>
      </footer>
    </div>
  );
}
