import apiClient from './client';
import { Answer } from '@/types';

export const examAPI = {
  getQuestions: async () => {
    const response = await apiClient.get('/question/list');
    return response.data;
  },

  submitAnswers: async (answers: Answer[]) => {
    const formattedAnswers = answers.map(answer => ({
      question_id: answer.question_id,
      selected_option_id: answer.selected_option_id
    }));
    
    const formData = new FormData();
    formData.append('answers', JSON.stringify(formattedAnswers));
    
    const response = await apiClient.post('/answers/submit', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};