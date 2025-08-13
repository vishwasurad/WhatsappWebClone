import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getConversations = async () => {
  console.log('🌐 API: Fetching conversations from:', API_BASE_URL + '/conversations');
  const response = await api.get('/conversations');
  console.log('📥 API: Conversations response:', response.data);
  return response.data;
};

export const getMessages = async (wa_id) => {
  console.log('🌐 API: Fetching messages for:', wa_id, 'from:', API_BASE_URL + `/conversations/${wa_id}/messages`);
  const response = await api.get(`/conversations/${wa_id}/messages`);
  console.log('📥 API: Messages response:', response.data);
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
