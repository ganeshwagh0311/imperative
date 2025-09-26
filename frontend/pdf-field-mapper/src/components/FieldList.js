import React from "react";

const FieldList = ({ fields, onSelectField }) => {
  return (
    <div>
      <h3>Mapped Fields</h3>
      {fields.map((field) => (
        <div
          key={field.id}
          onClick={() => onSelectField(field)}
          style={{
            cursor: "pointer",
            margin: "5px",
            border: "1px solid #ccc",
            padding: "5px",
            backgroundColor: "#f5f5f5",
          }}
        >
          {field.fieldName} ({field.fieldType})
        </div>
      ))}
    </div>
  );
};

export default FieldList;
