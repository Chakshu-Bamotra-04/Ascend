import api from './api';
export const listAchievements = () => api.get('/achievements').then((r) => r.data);
