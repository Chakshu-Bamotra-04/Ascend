import api from './api';
export const getMe = () => api.get('/users/me').then((r) => r.data);
export const updateMe = (patch) => api.put('/users/me', patch).then((r) => r.data);
