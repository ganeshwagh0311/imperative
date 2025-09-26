import React, { useState } from "react";
import { saveMappings, fetchMappings } from "../services/api";

const PdfAnnotator = ({ pdfFile, processId, formId }) => {
  const [annotations, setAnnotations] = useState([]);
  const [fetchedMappings, setFetchedMappings] = useState([]);

  // Example: Add test annotation
  const addTestAnnotation = () => {
    const newAnnotation = {
      process: processId,
      form_id: formId,
      field_id: annotations.length + 1,
      field_name: "Test Field " + (annotations.length + 1),
      field_header: "Test Field " + (annotations.length + 1),
      field_type: "text",
      page: 1,
      scale: 1,
      bbox: [0, 0, 100, 50],
      metadata: {}
    };

    setAnnotations(prev => [...prev, newAnnotation]);
  };

  // Save annotations to backend
  const handleSaveMappings = async () => {
    if (!annotations.length) {
      alert("No annotations to save!");
      return;
    }

    try {
      const response = await saveMappings(annotations);
      console.log("Saved successfully:", response.data);
      alert("Mappings saved!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save mappings");
    }
  };

  // Fetch saved mappings from backend
  const handleFetchMappings = async () => {
    if (!processId || !formId) {
      console.error("Process ID or Form ID missing");
      return;
    }
    try {
      const res = await fetchMappings(processId, formId); // make sure fetchMappings uses processId & formId
      setFetchedMappings(res.data); // update state
      console.log("Fetched mappings:", res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  return (
    <div>
      <h2>PDF Annotator</h2>

      <button onClick={addTestAnnotation}>Add Test Annotation</button>
      <button onClick={handleSaveMappings}>Save Mappings</button>
      <button onClick={handleFetchMappings}>Fetch Mappings</button>

      <h3>Annotations</h3>
      <div>
        {annotations.length
          ? annotations.map(a => <div key={a.field_id}>{JSON.stringify(a)}</div>)
          : <p>[]</p>}
      </div>

      <h3>Fetched Mappings</h3>
      <div>
        {fetchedMappings.length
          ? fetchedMappings.map(m => <div key={m.id}>{JSON.stringify(m)}</div>)
          : <p>[]</p>}
      </div>
    </div>
  );
};

export default PdfAnnotator;
