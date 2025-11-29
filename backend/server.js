import express from "express";
import mongoose from "mongoose";
import quizRoutes from "./routes/quizRoutes.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/quiz-app")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/quizzes", quizRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
