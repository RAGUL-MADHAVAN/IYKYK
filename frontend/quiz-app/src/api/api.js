import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getQuizzesBySubject = (subject) => api.get(`/quizzes/subject/${subject}`);
export const getQuestionsByLevel = (quizId, level) => api.get(`/quizzes/${quizId}/level/${level}`);

export default api;
