import axiosInstance from '../utils/axiosInstance';

export const chatAPI = {
  sendMessage: async (message) => {
    const { data } = await axiosInstance.post('/chat/message', { message });
    return data;
  },

  getHistory: async () => {
    const { data } = await axiosInstance.get('/chat/history');
    return data;
  },

  clearChat: async () => {
    const { data } = await axiosInstance.delete('/chat/clear');
    return data;
  },
};
