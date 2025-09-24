import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SideBar from './SideBar';
import { useNavigate } from 'react-router-dom';

export default function DService() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get("http://localhost:8080/service/all");
      setServices(response.data);
    } catch (err) {
      console.error("Error fetching services:", err);
      alert("Failed to load services.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await axios.delete(`http://localhost:8080/service/delete/${id}`);
        alert("Service deleted successfully!");
        fetchServices();
      } catch (err) {
        console.error("Error deleting service:", err);
        alert("Failed to delete service.");
      }
    }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>

        {/* Content */}
        <div className="col-md-9 col-lg-10 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-4 text">All Services</h2>
            <button className="btn btn-success" onClick={() => navigate('/addservice')}>
              + Add Service
            </button>
          </div>

          <div className="table-responsive shadow rounded">
            <table className="table table-bordered table-hover">
              <thead className="table-primary text-center">
                <tr>
                  <th>#</th>
                  <th>Service Name</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {services.length > 0 ? (
                  services.map((service, index) => (
                    <tr key={service.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>{service.name}</td>
                      <td>{service.description}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(service.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No services found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
