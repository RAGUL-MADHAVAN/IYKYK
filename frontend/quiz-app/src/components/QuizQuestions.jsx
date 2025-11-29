import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuestionsByLevel } from "../api/api";
import "../css/quizQuestions.css";

export default function QuizQuestions() {
  const { quizId, level } = useParams();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    getQuestionsByLevel(quizId, level)
      .then((res) => setQuestions(res.data))
      .catch((err) => console.log(err));
  }, [quizId, level]);

  const handleAnswer = (option) => {
    if (option === questions[current].correctOption) setScore(score + 1);
    if (current + 1 < questions.length) setCurrent(current + 1);
    else alert(`Quiz finished! Your score: ${score + (option === questions[current].correctOption ? 1 : 0)}`);
  };

  if (questions.length === 0) return <p>Loading questions...</p>;

  return (
    <div className="quiz-questions">
      <h2>Level {level}</h2>
      <p>{questions[current].question}</p>
      <div className="options">
        {Object.entries(questions[current].options).map(([key, value]) => (
          <button key={key} onClick={() => handleAnswer(key)}>
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
