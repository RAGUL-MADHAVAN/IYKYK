import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getQuizzesBySubject } from "../api/api";
import "../css/quizList.css";

export default function QuizList({ subject }) {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getQuizzesBySubject(subject)
      .then((res) => setQuizzes(res.data))
      .catch((err) => console.log(err));
  }, [subject]);

  return (
    <div className="quiz-list">
      {quizzes.map((quiz) => (
        <div
          key={quiz._id}
          className="quiz-card"
          onClick={() => navigate(`/quiz/${quiz._id}/levels`)}
        >
          <h3>{quiz.title}</h3>
          <p>{quiz.subject}</p>
        </div>
      ))}
    </div>
  );
}
