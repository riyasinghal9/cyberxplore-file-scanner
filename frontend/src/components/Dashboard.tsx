import React, { useEffect, useState } from 'react';
import axios from 'axios';

type FileData = {
  filename: string;
  status: string;
  result: string;
  uploadedAt: string;
  scannedAt: string;
};

function Dashboard() {
  const [files, setFiles] = useState<FileData[]>([]);

  const fetchFiles = async () => {
    const res = await axios.get("http://localhost:5000/files");
    setFiles(res.data);
  };

  useEffect(() => {
    fetchFiles();
    const interval = setInterval(fetchFiles, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Scan Dashboard</h2>
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Filename</th>
            <th>Status</th>
            <th>Result</th>
            <th>Uploaded At</th>
            <th>Scanned At</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file, i) => (
            <tr key={i} style={{
              background: file.result === "infected" ? "#f8d7da" : file.result === "clean" ? "#d4edda" : "#fff3cd"
            }}>
              <td>{file.filename}</td>
              <td>{file.status}</td>
              <td>{file.result || "N/A"}</td>
              <td>{new Date(file.uploadedAt).toLocaleString()}</td>
              <td>{file.scannedAt ? new Date(file.scannedAt).toLocaleString() : "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
