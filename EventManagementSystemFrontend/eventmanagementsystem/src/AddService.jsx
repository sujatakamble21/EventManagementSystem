import React, { useState } from 'react';
import axios from 'axios';
import SideBar from './SideBar';
import { useNavigate } from 'react-router-dom';

export default function AddService() {
    const navigate = useNavigate(); 
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    iconUrl: '' 
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/service/add", formData);
      alert("Service added successfully!");
      setFormData({ name: '', description: '', iconUrl: '' });
      navigate("/service");
    } catch (err) {
      console.error("Error adding service:", err);
      alert("Failed to add service. Try again.");
    }
  };

  return (
   <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>

        {/* Form */}
        <div className="col-md-9 col-lg-10 p-4">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-8"> {/* narrower width */}
              <div className="card shadow-lg">
                <div className="card-body">
                  <h4 className="card-title mb-4 text-primary text-center">Add New Service</h4>
                  <form onSubmit={handleAdd}>
                    <div className="mb-3">
                      <label className="form-label">Service Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <textarea
                        name="description"
                        className="form-control"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        required
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Icon URL</label>
                      <input
                        type="text"
                        name="iconUrl"
                        className="form-control"
                        value={formData.iconUrl}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Add Service</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  );
}
