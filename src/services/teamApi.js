import axios from 'axios';

// Базовый URL для API (можно настроить через переменные окружения)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Создаем экземпляр axios с базовой конфигурацией
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для добавления токена авторизации (если нужно)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ответов
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Обработка неавторизованного доступа
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API методы для работы с командой
export const teamApi = {
  // Получить всех участников команды
  getTeamMembers: async () => {
    try {
      const response = await apiClient.get('/team');
      return response.data;
    } catch (error) {
      console.error('Ошибка при загрузке участников команды:', error);
      throw error;
    }
  },

  // Получить участника команды по ID
  getTeamMember: async (id) => {
    try {
      const response = await apiClient.get(`/team/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Ошибка при загрузке участника команды с ID ${id}:`, error);
      throw error;
    }
  },

  // Добавить нового участника команды
  addTeamMember: async (memberData) => {
    try {
      const response = await apiClient.post('/team', memberData);
      return response.data;
    } catch (error) {
      console.error('Ошибка при добавлении участника команды:', error);
      throw error;
    }
  },

  // Обновить участника команды
  updateTeamMember: async (id, memberData) => {
    try {
      const response = await apiClient.put(`/team/${id}`, memberData);
      return response.data;
    } catch (error) {
      console.error(`Ошибка при обновлении участника команды с ID ${id}:`, error);
      throw error;
    }
  },

  // Удалить участника команды
  deleteTeamMember: async (id) => {
    try {
      const response = await apiClient.delete(`/team/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Ошибка при удалении участника команды с ID ${id}:`, error);
      throw error;
    }
  },

  // Получить статистику команды
  getTeamStats: async () => {
    try {
      const response = await apiClient.get('/team/stats');
      return response.data;
    } catch (error) {
      console.error('Ошибка при загрузке статистики команды:', error);
      throw error;
    }
  }
};

export default teamApi;
