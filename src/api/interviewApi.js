import axios from 'axios';

const API_BASE_URL = 'https://swipe-project-backend.onrender.com/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadResumeAPI = async (formData) => {
  const response = await axios.post(`${API_BASE_URL}/upload-resume`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const generateQuestionAPI = async (level) => {
  const response = await apiClient.post('/generate-question', { level });
  return response.data;
};

export const evaluateAnswerAPI = async (payload) => {
  const response = await apiClient.post('/evaluate-answer', payload);
  return response.data;
};

export const generateSummaryAPI = async (candidateData) => {
  const response = await apiClient.post('/generate-summary', { candidate: candidateData });
  return response.data;
};