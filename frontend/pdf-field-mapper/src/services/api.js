import axios from "axios";

const BASE_URL = "http://localhost:1010/api";

// Save mappings
export const saveMappings = (mappings) => {
  return axios.post(`${BASE_URL}/pdf-annotation-mappings/bulk`, mappings);
};

// Fetch mappings
export const fetchMappings = (processId, formId) => {
  return axios.get(`${BASE_URL}/app_admin/pdf-mappings`, {
    params: { process_id: processId, form_id: formId }
  });
};

