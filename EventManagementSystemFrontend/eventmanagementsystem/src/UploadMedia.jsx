import React, { useState } from 'react';
import axios from 'axios';

const UploadMedia = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await axios.post("http://localhost:8080/media/upload", formData);
            setMessage(res.data);
        } catch (err) {
            setMessage("Upload failed");
        }
    };

    return (
        <div className="container mt-4">
            <h3>Upload Photo or Video</h3>
            <input type="file" onChange={handleFileChange} className="form-control my-2" />
            <button className="btn btn-primary" onClick={handleUpload}>Upload</button>
            <p className="mt-2">{message}</p>
        </div>
    );
};

export default UploadMedia;
