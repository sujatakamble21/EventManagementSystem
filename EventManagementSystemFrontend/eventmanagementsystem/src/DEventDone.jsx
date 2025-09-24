import React, { useEffect, useState } from 'react';
import SideBar from './SideBar';

export default function DEventDone() {
  const [doneEvents, setDoneEvents] = useState([]);

  useEffect(() => {
    const events = JSON.parse(localStorage.getItem('doneEvents')) || [];
    setDoneEvents(events);
  }, []);

  const handleMarkAsDone = (event) => {
    const currentDoneEvents = JSON.parse(localStorage.getItem('doneEvents')) || [];
    currentDoneEvents.push(event);
    localStorage.setItem('doneEvents', JSON.stringify(currentDoneEvents));
    setDoneEvents(currentDoneEvents);
  };

  const handleClearDoneEvents = () => {
    localStorage.removeItem('doneEvents');
    setDoneEvents([]);
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>
        <div className="col-md-9 col-lg-10 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-4 text">Event Done List</h2>
            <button className="btn btn-danger btn-sm fw-bold shadow-sm" onClick={handleClearDoneEvents}>
              Clear All
            </button>
          </div>

          {doneEvents.length === 0 ? (
            <p>No events completed yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Contact No</th>
                    <th>Event Type</th>
                    <th>Event Date</th>
                  </tr>
                </thead>
                <tbody>
                  {doneEvents.map((event, index) => (
                    <tr key={index}>
                      <td>{event.id}</td>
                      <td>{event.name}</td>
                      <td>{event.email}</td>
                      <td>{event.contactno}</td>
                      <td>{event.eventtype}</td>
                      <td>{event.eventDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
