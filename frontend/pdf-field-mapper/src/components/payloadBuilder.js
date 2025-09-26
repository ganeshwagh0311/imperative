const handleSaveMappings = async () => {
  if (!annotations.length) {
    alert("No annotations to save!");
    return;
  }

  const payload = annotations.map(a => ({
    process: a.process,
    form_id: a.form_id,
    field_id: a.field_id,
    field_name: a.field_name,
    field_header: a.field_header,
    page: a.page,
    scale: a.scale,
    field_type: a.field_type,
    bbox: a.bbox,
    metadata: a.metadata
  }));

  try {
    const response = await saveMappings(payload);
    console.log("Saved successfully:", response.data);
    alert("Mappings saved!");
  } catch (error) {
    console.error("Save error:", error);
    alert("Failed to save mappings");
  }
};
