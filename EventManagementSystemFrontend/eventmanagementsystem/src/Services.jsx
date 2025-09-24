import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import Footer from './Footer';

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/service/all')
      .then(res => setServices(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <NavBar />
      <div className="container my-5">
        <h3 className="mb-5 text-center text-primary fw-bold">Our Services</h3>
        <div className="row g-4 justify-content-center">
          {services.length === 0 ? (
            <p className="text-center text-muted">No services available at the moment.</p>
          ) : (
            services.map(service => {
              const iconUrl = service.iconUrl && service.iconUrl.startsWith('http')
                ? service.iconUrl
                : `http://localhost:8080${service.iconUrl || ''}`;

              return (
                <div key={service.id} className="col-6 col-md-3">
                  <div 
                    className="card text-center p-4 h-100 rounded-4 border-primary shadow-sm"
                    style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img
                      src={iconUrl}
                      alt={service.name || 'Service icon'}
                      className="mx-auto mb-3"
                      style={{ height: '80px', width: '80px', objectFit: 'contain' }}
                    />
                    <h5 className="fw-bold text-primary mb-2">{service.name}</h5>
                    <p className="text-secondary">{service.description}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
