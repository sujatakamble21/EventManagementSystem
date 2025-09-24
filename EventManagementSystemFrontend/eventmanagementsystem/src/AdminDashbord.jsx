import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SideBar from './SideBar';

export default function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalEventsDone, setTotalEventsDone] = useState(0);

  useEffect(() => {
    const fetchTotalUsers = async () => {
      try {
        const response = await axios.get('http://localhost:8080/event/total');
        setTotalUsers(response.data);
      } catch (error) {
        console.error('Error fetching total users:', error);
      }
    };

    const fetchTotalEventsDone = () => {
      const doneEvents = JSON.parse(localStorage.getItem('doneEvents')) || [];
      setTotalEventsDone(doneEvents.length);
    };

    fetchTotalUsers();
    fetchTotalEventsDone();
  }, []);

  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="row">
        
        
        <div className="col-md-3 col-lg-2 p-0 bg-white border-end shadow-sm">
          <SideBar />
        </div>

        {/* Main Dashboard Content */}
        <div className="col-md-9 col-lg-10 py-4 px-5">
          <h2 className="mb-4">Admin Dashboard</h2>

          <div className="row g-4">
            {/* Total Users Card */}
            <div className="col-md-6">
              <div className="card border-primary bg-white shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">Total Registered Users</h5>
                  <h2 className="text-dark">{totalUsers}</h2>
                  <p className="text-muted">All users registered in the system</p>
                </div>
              </div>
            </div>

            {/* Total Events Done Card */}
            <div className="col-md-6">
              <div className="card border-success bg-white shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-success">Total Events Completed</h5>
                  <h2 className="text-dark">{totalEventsDone}</h2>
                  <p className="text-muted">Events marked as completed (DONE)</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
