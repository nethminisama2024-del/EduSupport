import axiosInstance from '../utils/axiosInstance';

export const teachersAPI = {
  getTeachers: async () => {
    const { data } = await axiosInstance.get('/teachers');
    return data;
  },

  getTeacher: async (id) => {
    const { data } = await axiosInstance.get(`/teachers/${id}`);
    return data;
  },

  createProfile: async (formData) => {
    const { data } = await axiosInstance.post('/teachers/profile', formData);
    return data;
  },

  sendMessage: async (teacherId, message) => {
    const { data } = await axiosInstance.post('/teachers/message', {
      teacherId,
      message,
    });
    return data;
  },
};
