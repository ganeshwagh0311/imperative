import React, { useState } from "react";

const PdfUploader = ({ onUpload }) => {
  const [file, setFile] = useState(null); // <-- correct state for file

  const handleFileChange = (e) => {
    setFile(e.target.files[0]); // <-- save selected file
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Select a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const response = await fetch("http://localhost:1010/api/pdf/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const pdfPath = await response.text();
        const pdfUrl = `http://localhost:1010${pdfPath}`;
        alert("PDF uploaded successfully!");
        onUpload(pdfUrl); // <-- send uploaded file URL to parent
      } else {
        alert("Failed to upload PDF");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading PDF");
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload PDF</button>
    </div>
  );
};

export default PdfUploader;
