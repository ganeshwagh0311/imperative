import React, { useState } from "react";
import PdfAnnotator from "./PdfAnnotator";

const PdfFieldMapper = () => {
  const [pdfFile, setPdfFile] = useState(null);

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file) setPdfFile(file);
  };

  return (
    <div>
      <h2>PDF Field Mapper</h2>
      <input type="file" accept="application/pdf" onChange={handlePdfChange} />
      
      {pdfFile && (
       <PdfAnnotator
  pdfFile={pdfFile}
  processId={49}   // pass actual processId
  formId={20}      // pass actual formId
        
        />
      )}
    </div>
  );
};

export default PdfFieldMapper;
