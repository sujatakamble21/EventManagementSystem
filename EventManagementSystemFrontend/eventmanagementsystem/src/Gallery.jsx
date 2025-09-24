import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import Footer from './Footer';

const Gallery = () => {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/media/all')
      .then(response => setMedia(response.data))
      .catch(error => console.error('Error fetching media:', error));
  }, []);

  const images = media.filter(item => item.fileType === 'image');
  const videos = media.filter(item => item.fileType === 'video');

  const mediaStyle = {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '12px',
    transition: 'transform 0.3s ease',
  };

  return (
    <div>
        <NavBar></NavBar>
    <div className="container my-5">

      {/* Title and description */}
      <div className="text-center mb-5">
        <p className="lead text-dark">
          Explore our collection of beautiful images and exciting videos.
        </p>
      </div>

      {/* Images Section */}
      <section className="mb-5 p-4 bg-light rounded shadow-sm">
        <h3 className="text-dark mb-4 text-center">Images</h3>
        <div className="d-flex flex-wrap justify-content-center">
          {images.map(item => (
            <div
              key={item.id}
              className="m-2 shadow-sm rounded overflow-hidden"
              style={{ width: '18%', cursor: 'pointer', background: 'white' }}
              onMouseEnter={e => e.currentTarget.firstChild.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.firstChild.style.transform = 'scale(1)'}
            >
              <img
                src={`http://localhost:8080${item.filePath}`}
                alt={item.fileName}
                style={mediaStyle}
                className="img-fluid"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Videos Section */}
      <section className="mb-5 p-4 bg-light rounded shadow-sm">
        <h3 className="text-dark mb-4 text-center">Videos</h3>
        <div className="d-flex flex-wrap justify-content-center">
          {videos.map(item => (
            <div
              key={item.id}
              className="m-2 shadow-sm rounded overflow-hidden"
              style={{ width: '22%', cursor: 'pointer', background: 'white' }}
              onMouseEnter={e => e.currentTarget.firstChild.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.firstChild.style.transform = 'scale(1)'}
            >
              <video
                controls
                src={`http://localhost:8080${item.filePath}`}
                style={{ width: '100%', height: '180px', borderRadius: '12px', transition: 'transform 0.3s ease' }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
    <Footer></Footer>
    </div>
  );
};

export default Gallery;
