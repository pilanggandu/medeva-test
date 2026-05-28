import api from './api.js';

export const getCategories = (params) => api.get('/kategori-ruangan', { params });
export const getCategoryById = (id) => api.get(`/kategori-ruangan/${id}`);
export const createCategory = (data) => api.post('/kategori-ruangan', data);
export const updateCategory = (id, data) => api.put(`/kategori-ruangan/${id}`, data);
export const getClass = () => api.get('/kelas-ruangan');