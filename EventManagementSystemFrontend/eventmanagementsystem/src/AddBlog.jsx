import React, { useState } from 'react';
import axios from 'axios';
import SideBar from './SideBar';
import { useNavigate } from 'react-router-dom';

export default function AddBlog() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const addBlog = async (e) => {
    e.preventDefault();

    if (!title || !description || !image) {
      alert("Please fill all fields.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", image);

    try {
      const response = await axios.post(`http://localhost:8080/blog/add`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200) {
        alert("Blog added successfully!");
        navigate("/dhome");
      } else {
        alert("Something went wrong while adding the blog.");
      }
    } catch (error) {
      console.error("Error occurred while adding blog:", error);
      alert("Failed to add blog. Check the console for errors.");
    }

    setTitle('');
    setDescription('');
    setImage(null);
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <div className="col-md-3 col-lg-2 p-0">
          <SideBar />
        </div>

        <div className="col-md-9 col-lg-10 d-flex justify-content-center align-items-center">
          <div className="card shadow-sm p-4 rounded" style={{ width: '100%', maxWidth: '600px' }}>
            <h3 className="text-center mb-4">Add New Blog</h3>

            <form onSubmit={addBlog} encType="multipart/form-data">
              <div className="mb-3">
                <label className="form-label">Blog Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter blog title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Blog Description</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your blog content here..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                  required
                />
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Add Blog
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
