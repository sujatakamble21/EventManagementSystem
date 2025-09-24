import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SideBar from './SideBar';

export default function DEvent() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:8080/event/all');
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleContactClick = (eventData) => {
    const contacted = JSON.parse(localStorage.getItem('contactedEvents')) || [];

    const alreadyExists = contacted.some(ev => ev.id === eventData.id);
    if (!alreadyExists) {
      contacted.push(eventData);
      localStorage.setItem('contactedEvents', JSON.stringify(contacted));
    }

    navigate('/dcontact');
  };

  const getContactedEvents = () => {
    return JSON.parse(localStorage.getItem('contactedEvents')) || [];
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
         <SideBar />
          </div>

        <div className="col-md-9 col-lg-10 p-4">
          <h2 className="mb-4">Registered Events</h2>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Event Name</th>
                  <th>Email</th>
                  <th>Contact No</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => {
                  const contactedEvents = getContactedEvents();
                  const isContacted = contactedEvents.some(e => e.id === event.id);

                  return (
                    <tr key={event.id} className={isContacted ? 'table-success' : ''}>
                      <td>{event.id}</td>
                      <td>{event.name}</td>
                      <td>{event.email}</td>
                      <td>{event.contactno}</td>
                      <td>{event.eventtype}</td>
                      <td>{event.eventDate}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleContactClick(event)}
                          disabled={isContacted}
                        >
                          {isContacted ? 'Contacted' : 'Contact'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
