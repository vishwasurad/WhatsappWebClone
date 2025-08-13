import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getConversations = async () => {
  const response = await api.get('/conversations');
  return response.data;
};

export const getMessages = async (wa_id) => {
  const response = await api.get(`/conversations/${wa_id}/messages`);
  return response.data;
};

export const sendMessage = async (messageData) => {
  const response = await api.post('/messages', messageData);
  return response.data;
};

export const updateMessageStatus = async (messageId, status) => {
  const response = await api.patch(`/messages/${messageId}/status`, { status });
  return response.data;
};

export default api;
