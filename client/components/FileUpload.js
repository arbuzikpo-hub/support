import { useState } from 'react';

export default function FileUpload() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('documents', files[i]);
    }

    try {
      const response = await fetch('/api/upload', { // This will be proxied to the server
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      console.log(data);
      alert('Files uploaded successfully!');
    } catch (error) {
      console.error(error);
      alert('Error uploading files.');
    }
  };

  return (
    <div>
      <h2>Upload Documents</h2>
      <input type="file" multiple onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}