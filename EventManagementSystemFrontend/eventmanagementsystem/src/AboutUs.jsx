import React from 'react';
import Footer from './Footer';
import NavBar from './NavBar';

export default function AboutUs() {
  const events = [
    {
      year: "2017",
      title: "Founded",
      desc: "Started our journey in event planning",
      align: "left",
      color: '#d4edda' 
    },
    {
      year: "2019",
      title: "Innovation Leader",
      desc: "Pioneered virtual & hybrid events",
      align: "right",
      color: "#ffc107",
    },
    {
      year: "2022",
      title: "Industry Recognition",
      desc: "Received multiple excellence awards",
      align: "left",
      color: '#d4edda' 
    },
    {
      year: "2024",
      title: "Global Expansion",
      desc: "Marking our footprint across borders",
      align: "right",
      color: "#ffc107",
    },
  ];

  return (
    <div>
      <NavBar />

      <div className="container py-5">
        {/* Page Header */}
        <h1 className="text-center mb-5 fw-bold">
          About Us
        </h1>

        {/* Our Story */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="/images/story.png"
              alt="Our Story"
              className="img-fluid rounded shadow"
              style={{ maxWidth: '800px', maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-4" style={{ color: "#1a237e" }}>Our Story</h2>
            <p className="lead text-muted">
              At <strong>Aarambh Creations</strong>, we believe every celebration marks a new beginning. Founded with the passion to bring dreams to life, we specialize in designing and managing unforgettable events that reflect creativity, elegance, and precision.
            </p>
            <p className="lead text-muted">
              From weddings to corporate galas, we have helped countless clients celebrate their special moments with grandeur and grace.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-5">
          <h2 className="text-center fw-bold mb-4" style={{ color: "#1a237e" }}>
            Our Core Values
          </h2>
          <div className="row text-center g-4">
            {["Creativity", "Commitment", "Client-Centric"].map((title, idx) => {
              const descriptions = [
                "Every event is a canvas; we add the color and flair that makes it uniquely yours.",
                "We go the extra mile to ensure every detail is perfectly executed.",
                "Your vision is our mission — we listen, plan, and deliver with heart.",
              ];
              return (
                <div key={idx} className="col-md-4">
                  <div
                    className="p-4 rounded shadow core-value-card"
                    style={{
                      border: "2px solid orange",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                  >
                    <h5 style={{ color: "#e83e8c" }} className="mb-3">
                      {title}
                    </h5>
                    <p className="text-muted mb-0">{descriptions[idx]}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <style jsx>{`
            .core-value-card:hover {
              box-shadow: 0 8px 20px rgba(253, 126, 20, 0.4);
              transform: translateY(-6px);
              border-color: #fd7e14;
            }
          `}</style>
        </div>

        {/* Our Journey */}
        <div className="container py-5 position-relative">
          <h2 className="text-center fw-bold mb-4" style={{ color: "#1a237e" }}>
            Our Journey
          </h2>
          <p className="text-center mb-5" style={{ color: "#6c757d" }}>
            Key milestones that have shaped our success story
          </p>

          {/* Center vertical line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "20%",
              bottom: "10%",
              width: "4px",
              backgroundColor: "#ffc107",
              transform: "translateX(-50%)",
            }}
          ></div>

          {events.map((item, index) => (
            <div
              key={index}
              className="row mb-5 align-items-center"
              style={{ position: "relative" }}
            >
              {item.align === "left" ? (
                <>
                  <div className="col-5 text-end">
                    <div
                      className="shadow p-3 rounded d-inline-block"
                      style={{
                        backgroundColor: item.color || "#fff",
                        color: item.color ? "#000" : "#1a237e",
                        minWidth: "400px",
                        height: "150px",
                      }}
                    >
                      <h5 className="fw-bold mb-1">{item.year}</h5>
                      <p className="mb-0">
                        {item.title}
                        <br />
                        <span style={{ color: "#6c757d" }}>{item.desc}</span>
                      </p>
                    </div>
                  </div>
                  <div className="col-2 d-flex justify-content-center">
                    <span
                      className="rounded-circle bg-warning"
                      style={{
                        width: "20px",
                        height: "20px",
                        position: "relative",
                        zIndex: "2",
                      }}
                    ></span>
                  </div>
                  <div className="col-5"></div>
                </>
              ) : (
                <>
                  <div className="col-5"></div>
                  <div className="col-2 d-flex justify-content-center">
                    <span
                      className="rounded-circle bg-warning"
                      style={{
                        width: "20px",
                        height: "20px",
                        position: "relative",
                        zIndex: "2",
                      }}
                    ></span>
                  </div>
                  <div className="col-5 text-start">
                    <div
                      className="shadow p-3 rounded d-inline-block"
                      style={{
                        backgroundColor: item.color || "#fff",
                        color: item.color ? "#000" : "#1a237e",
                        minWidth: "400px",
                        height: "150px",
                      }}
                    >
                      <h5 className="fw-bold mb-1">{item.year}</h5>
                      <p className="mb-0">
                        {item.title}
                        <br />
                        <span style={{ color: "#6c757d" }}>{item.desc}</span>
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-5">
          <h3 className="fw-bold mb-3" style={{ color: "#1a237e" }}>
            Let’s Start Something Beautiful
          </h3>
          <p className="lead text-muted mb-4">
            Contact Aarambh Creations to turn your dream event into a dazzling reality.
          </p>
          <a href="/contact" className="btn btn-warning text-white px-4 py-2">
            Get in Touch
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
