import axiosInstance from '../utils/axiosInstance';

export const progressAPI = {
  getProgress: async () => {
    const { data } = await axiosInstance.get('/progress');
    return data;
  },
};
