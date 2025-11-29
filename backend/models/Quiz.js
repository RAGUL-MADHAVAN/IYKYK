import mongoose from "mongoose";

const QuizSchema = new mongoose.Schema({
  title: String,
  subject: String,
  levels: Object,    
  createdBy: String
});

export default mongoose.model("Quizzes", QuizSchema);
