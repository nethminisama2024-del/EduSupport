import axiosInstance from '../utils/axiosInstance';

export const notesAPI = {
  getNotes: async (subject = '') => {
    const { data } = await axiosInstance.get('/notes', {
      params: { subject },
    });
    return data;
  },

  getNote: async (id) => {
    const { data } = await axiosInstance.get(`/notes/${id}`);
    return data;
  },

  uploadNote: async (formData) => {
    const { data } = await axiosInstance.post('/notes', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  deleteNote: async (id) => {
    const { data } = await axiosInstance.delete(`/notes/${id}`);
    return data;
  },

  downloadNote: async (id) => {
    const { data } = await axiosInstance.get(`/notes/${id}/download`);
    return data;
  },
};
