import axiosInstance from '../utils/axiosInstance';

export const videoAPI = {
  getVideos: async (subject = '', teacher = '') => {
    const { data } = await axiosInstance.get('/videos', {
      params: { subject, teacher },
    });
    return data;
  },

  getVideo: async (id) => {
    const { data } = await axiosInstance.get(`/videos/${id}`);
    return data;
  },

  createVideo: async (formData) => {
    const { data } = await axiosInstance.post('/videos', formData);
    return data;
  },

  updateVideo: async (id, updates) => {
    const { data } = await axiosInstance.put(`/videos/${id}`, updates);
    return data;
  },

  deleteVideo: async (id) => {
    const { data } = await axiosInstance.delete(`/videos/${id}`);
    return data;
  },

  markAsWatched: async (id) => {
    const { data } = await axiosInstance.post(`/videos/${id}/watch`);
    return data;
  },
};
