import api from './api';
export const listQuests = (type) => api.get('/quests', { params: type ? { type } : {} }).then((r) => r.data);
export const createQuest = (data) => api.post('/quests', data).then((r) => r.data);
export const completeQuest = (id) => api.post(`/quests/${id}/complete`).then((r) => r.data);
