import apiClient from './client';

export const authAPI = {
  sendOTP: async (mobile: string) => {
    const formData = new FormData();
    formData.append('mobile', mobile);
    
    const response = await apiClient.post('/auth/send-otp', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  verifyOTP: async (mobile: string, otp: string) => {
    const formData = new FormData();
    formData.append('mobile', mobile);
    formData.append('otp', otp);
    
    const response = await apiClient.post('/auth/verify-otp', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  createProfile: async (data: {
    mobile: string;
    name: string;
    email: string;
    qualification: string;
    profile_image: File;
  }) => {
    const formData = new FormData();
    formData.append('mobile', data.mobile);
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('qualification', data.qualification);
    formData.append('profile_image', data.profile_image);
    
    const response = await apiClient.post('/auth/create-profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },
};