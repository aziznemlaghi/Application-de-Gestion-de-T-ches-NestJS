import axios from 'axios';

const API_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const tasksAPI = {
  // Get all tasks
  getTasks: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    return api.get(`/tasks?${params.toString()}`);
  },

  // Get single task
  getTask: (id) => api.get(`/tasks/${id}`),

  // Create task
  createTask: (taskData) => api.post('/tasks', taskData),

  // Update task
  updateTask: (id, taskData) => api.patch(`/tasks/${id}`, taskData),

  // Delete task
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  // Update task status
  updateTaskStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),

  // Get statistics
  getStatistics: () => api.get('/tasks/statistics'),
};

export default api;
