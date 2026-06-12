import api from './api';
export const listWorkouts = (category) =>
  api.get('/workouts', { params: category ? { category } : {} }).then((r) => r.data);
