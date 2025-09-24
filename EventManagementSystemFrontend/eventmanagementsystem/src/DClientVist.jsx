import React, { useEffect, useState } from 'react';
import SideBar from './SideBar';

export default function DClientVist() {
  const [visitedEvents, setVisitedEvents] = useState([]);
  const [doneEventIds, setDoneEventIds] = useState([]);

  useEffect(() => {
    const visited = JSON.parse(localStorage.getItem('visitedEvents')) || [];
    setVisitedEvents(visited);

    const done = JSON.parse(localStorage.getItem('doneEvents')) || [];
    setDoneEventIds(done.map(e => e.id));
  }, []);

  const handleEventDone = (event) => {
    const doneEvents = JSON.parse(localStorage.getItem('doneEvents')) || [];

    
    const alreadyAdded = doneEvents.some(e => e.id === event.id);
    if (!alreadyAdded) {
      doneEvents.push(event);
      localStorage.setItem('doneEvents', JSON.stringify(doneEvents));
      setDoneEventIds([...doneEventIds, event.id]);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>
        <div className="col-md-9 col-lg-10 p-4">
          <h2 className="mb-4 text">Client Visited Events</h2>
          {visitedEvents.length === 0 ? (
            <p>No clients visited yet.</p>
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
                  {visitedEvents.map((event, index) => (
                    <tr
                      key={index}
                      className={doneEventIds.includes(event.id) ? 'table-success' : ''}
                    >
                      <td>{event.id}</td>
                      <td>{event.name}</td>
                      <td>{event.email}</td>
                      <td>{event.contactno}</td>
                      <td>{event.eventtype}</td>
                      <td>{event.eventDate}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleEventDone(event)}
                          disabled={doneEventIds.includes(event.id)}
                        >
                          Event Done
                        </button>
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
