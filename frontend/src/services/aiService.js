import api from "./api";

export const generateQuestions = (topic) =>
  api.post("/ai/questions", { topic });
