import React, { useEffect, useState } from 'react';
import SideBar from './SideBar';

export default function DContact() {
  const [contactedEvents, setContactedEvents] = useState([]);
  const [visitedEvents, setVisitedEvents] = useState([]);

  useEffect(() => {
    const contacts = JSON.parse(localStorage.getItem('contactedEvents')) || [];
    const visited = JSON.parse(localStorage.getItem('visitedEvents')) || [];
    setContactedEvents(contacts);
    setVisitedEvents(visited);
  }, []);

  const handleClientVisited = (event) => {
    const updatedVisited = [...visitedEvents, event];
    localStorage.setItem('visitedEvents', JSON.stringify(updatedVisited));
    setVisitedEvents(updatedVisited);
  };

  const isVisited = (id) => visitedEvents.some((event) => event.id === id);

  const handleClearAll = () => {
    localStorage.removeItem('contactedEvents');
    localStorage.removeItem('visitedEvents');
    setContactedEvents([]);
    setVisitedEvents([]);
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>
        <div className="col-md-9 col-lg-10 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-4 text">Contacted Events</h2>
            <button
              className="btn btn-danger btn-sm fw-bold shadow-sm"
              onClick={handleClearAll}
            >
              Clear All
            </button>
          </div>

          {contactedEvents.length === 0 ? (
            <p>No events contacted yet.</p>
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
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {contactedEvents.map((event, index) => (
                    <tr
                      key={index}
                      className={isVisited(event.id) ? 'table-success' : ''}
                    >
                      <td>{event.id}</td>
                      <td>{event.name}</td>
                      <td>{event.email}</td>
                      <td>{event.contactno}</td>
                      <td>{event.eventtype}</td>
                      <td>{event.eventDate}</td>
                      <td>
                        {!isVisited(event.id) ? (
                          <button
                            className="btn btn-sm btn-success fw-bold shadow-sm px-3 py-2"
                            onClick={() => handleClientVisited(event)}
                          >
                            Client Visit
                          </button>
                        ) : (
                          <span className="badge bg-success text-white px-3 py-2 fw-semibold shadow-sm opacity-50">
                            Visited
                          </span>
                        )}
                      </td>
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
