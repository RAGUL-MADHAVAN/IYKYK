import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DataStructuresQuiz from "./pages/DataStructuresQuiz";
import QuizLevels from "./components/QuizLevels";
import QuizQuestions from "./components/QuizQuestions";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DataStructuresQuiz />} />
        <Route path="/quiz/:quizId/levels" element={<QuizLevels />} />
        <Route path="/quiz/:quizId/level/:level" element={<QuizQuestions />} />
      </Routes>
    </Router>
  );
}

export default App;
