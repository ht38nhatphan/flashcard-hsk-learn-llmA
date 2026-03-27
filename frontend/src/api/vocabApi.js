import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const vocabApi = {
  generateCards: async (topic, hskLevel) => {
    try {
      // hskLevel format is "HSK1", we need the number. 
      const levelNum = hskLevel.replace('HSK', '');
      const response = await apiClient.get(`/cards/level/${levelNum}`);
      return response.data;
    } catch (error) {
      console.error('Lỗi khi gọi API generate:', error);
      throw error;
    }
  },

  autofillCard: async (word) => {
    try {
      const response = await apiClient.get(`/cards/search`, { params: { q: word } });
      return response.data;
    } catch (error) {
      console.error('Lỗi khi gọi API autofill:', error);
      throw error;
    }
  },
};
