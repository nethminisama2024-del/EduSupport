import axiosInstance from '../utils/axiosInstance';

export const announcementsAPI = {
  getAnnouncements: async (subject = '') => {
    const { data } = await axiosInstance.get('/announcements', {
      params: { subject },
    });
    return data;
  },

  createAnnouncement: async (formData) => {
    const { data } = await axiosInstance.post('/announcements', formData);
    return data;
  },

  deleteAnnouncement: async (id) => {
    const { data } = await axiosInstance.delete(`/announcements/${id}`);
    return data;
  },
};
