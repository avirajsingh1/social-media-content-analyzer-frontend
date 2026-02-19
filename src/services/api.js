import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Upload file and extract text
export const uploadFile = async (formData) => {
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response;
};

// Analyze text
export const analyzeText = async (data) => {
  const response = await api.post('/analyze', data);
  return response;
};

// Get analysis history
export const getHistory = async () => {
  const response = await api.get('/history');
  return response;
};

// Get specific analysis
export const getAnalysis = async (id) => {
  const response = await api.get(`/history/${id}`);
  return response;
};

// Delete analysis
export const deleteAnalysis = async (id) => {
  const response = await api.delete(`/history/${id}`);
  return response;
};

export default api;
