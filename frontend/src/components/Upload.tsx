import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('http://localhost:5000/upload', formData);
      setMessage('Scan in progress...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setMessage('Upload failed');
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Secure File Upload</h2>
      <input type="file" onChange={e => e.target.files && setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>
    </div>
  );
}

export default Upload;
