import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const taskAPI = {
  getTasks: () => api.get('/tasks'),
  createTask: (task) => api.post('/tasks', task),
  updateTask: (id, task) => api.put(`/tasks/${id}`, task),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

export const commentAPI = {
  getComments: (taskId) => api.get(`/tasks/${taskId}/comments`),
  createComment: (taskId, comment) => api.post(`/tasks/${taskId}/comments`, comment),
  updateComment: (taskId, commentId, comment) => api.put(`/tasks/${taskId}/comments/${commentId}`, comment),
  deleteComment: (taskId, commentId) => api.delete(`/tasks/${taskId}/comments/${commentId}`),
};