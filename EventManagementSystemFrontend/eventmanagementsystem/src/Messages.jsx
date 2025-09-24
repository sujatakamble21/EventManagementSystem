import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SideBar from './SideBar';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [repliedIds, setRepliedIds] = useState([]);

  useEffect(() => {
    fetchMessages();

    // Load replied message IDs from localStorage
    const storedReplied = JSON.parse(localStorage.getItem('repliedIds')) || [];
    setRepliedIds(storedReplied);
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axios.get('http://localhost:8080/contact/all');
      setMessages(res.data);
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const handleReply = (email, id) => {
    const subject = encodeURIComponent('Reply to your message');
    const body = encodeURIComponent('Hi,\n\nThank you for contacting us.');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');

    // Update local state and localStorage
    const updatedIds = [...repliedIds, id];
    setRepliedIds(updatedIds);
    localStorage.setItem('repliedIds', JSON.stringify(updatedIds));
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
       <SideBar />
         </div>


        <div className="col-md-9 col-lg-10 p-4">
          <h2 className="mb-4 text">User Messages</h2>

          {messages.length === 0 ? (
            <p className="text-center">No messages found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Reply</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg, index) => {
                    const isReplied = repliedIds.includes(msg.id);
                    return (
                      <tr key={msg.id} className={isReplied ? 'table-success' : ''}>
                        <td>{index + 1}</td>
                        <td>{msg.name}</td>
                        <td>{msg.email}</td>
                        <td>{msg.message}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleReply(msg.email, msg.id)}
                            disabled={isReplied}
                          >
                            {isReplied ? 'Replied' : 'Reply'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
