import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../css/quizLevels.css";

export default function QuizLevels() {
  const navigate = useNavigate();
  const { quizId } = useParams();
  const levels = [1, 2, 3, 4, 5, 6];

  return (
    <div className="quiz-levels">
      <h2>Select Level</h2>
      <div className="levels-container">
        {levels.map((level) => (
          <button
            key={level}
            className="level-button"
            onClick={() => navigate(`/quiz/${quizId}/level/${level}`)}
          >
            Level {level}
          </button>
        ))}
      </div>
    </div>
  );
}
