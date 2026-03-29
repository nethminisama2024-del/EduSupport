import axiosInstance from '../utils/axiosInstance';

export const authAPI = {
  register: async (name, email, password, role) => {
    const { data } = await axiosInstance.post('/auth/register', {
      name,
      email,
      password,
      role,
    });
    return data;
  },

  login: async (email, password) => {
    const { data } = await axiosInstance.post('/auth/login', {
      email,
      password,
    });
    return data;
  },

  getMe: async () => {
    const { data } = await axiosInstance.get('/auth/me');
    return data;
  },
};
