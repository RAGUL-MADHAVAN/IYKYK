import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  question: String,
  options: {
    a: String,
    b: String,
    c: String,
    d: String
  },
  correctOption: String,
  level: Number,
  subject: String
});

export default mongoose.model("Questions", QuestionSchema);
