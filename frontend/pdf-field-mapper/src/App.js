import React, { useState } from "react";
import PdfUploader from "./components/PdfUploader";
import PdfAnnotator from "./components/PdfAnnotator";
import FieldList from "./components/FieldList";
import { saveMappings, fetchMappings } from "./services/api";

function App() {
  const [pdfFile, setPdfFile] = useState(null);
  const [fields, setFields] = useState([]);

  const processId = 49; // Example process ID
  const formId = 20;    // Example form ID

  // Called when PdfUploader successfully uploads a PDF
  const handleUpload = (file) => setPdfFile(file);

  // Called when PdfAnnotator adds a new field
  const handleAddField = (field) => setFields([...fields, field]);

  // Click handler for selecting a field from FieldList
  const handleSelectField = (field) => {
    alert(`Selected Field: ${field.fieldName}, Type: ${field.fieldType}`);
  };

  // Prepare payload for backend
  const preparePayload = () => {
    return fields.map((f) => ({
      process: processId,
      form_id: formId,
      field_id: f.id,
      field_name: f.fieldName,
      field_header: f.fieldName,
      field_type: f.fieldType,
      page: f.page || 1,
      scale: 1,
      bbox: {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
      },
      metadata: { required: true },
    }));
  };

  // Save mapped fields to backend
  const handleSave = async () => {
    const payload = preparePayload();
    try {
      const res = await saveMappings(payload);
      alert("Mappings saved successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("Error saving mappings");
    }
  };

  // Fetch saved mappings from backend
  const handleFetch = async () => {
    try {
      const res = await fetchMappings(processId, formId);
      alert("Fetched saved mappings!");
      console.log(res.data);

      const fetchedFields = res.data.map((f) => ({
        id: f.id,
        fieldName: f.field_name,
        fieldType: f.field_type,
        x1: f.bbox.x1,
        y1: f.bbox.y1,
        x2: f.bbox.x2,
        y2: f.bbox.y2,
        page: f.page,
      }));
      setFields(fetchedFields);
    } catch (err) {
      console.error(err);
      alert("Error fetching mappings");
    }
  };

  return (
    <div className="App">
      <h1>PDF Field Mapper</h1>

      {/* PDF Upload */}
      <PdfUploader onUpload={handleUpload} />

      {/* PDF Annotation */}
      {pdfFile && (
        <PdfAnnotator 
          pdfFile={pdfFile} 
          processId={processId} 
          formId={formId} 
          onAddField={handleAddField} 
        />
      )}

      {/* Field List */}
      <FieldList fields={fields} onSelectField={handleSelectField} />

      {/* Save / Fetch Buttons */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={handleSave}>Save Mappings</button>
        <button onClick={handleFetch} style={{ marginLeft: "10px" }}>
          Fetch Saved Mappings
        </button>
      </div>
    </div>
  );
}

export default App;
