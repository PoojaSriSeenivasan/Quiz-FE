import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/QuizScreen.css'; // Optional for styling

const QuizScreen = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { category, difficulty, name, password } = state;

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctQuestions, setCorrectQuestions] = useState([]);
  const [incorrectQuestions, setIncorrectQuestions] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`/api/quiz/${category}?difficulty=${difficulty}`);
        setQuestions(res.data);
      } catch (err) {
        console.error('Error loading questions:', err);
      }
    };
    fetchQuestions();
  }, [category, difficulty]);

  const handleAnswer = (option) => {
    const currentQ = questions[currentIndex];
    if (option === currentQ.correctAnswer) {
      setScore(score + 1);
      setCorrectQuestions([...correctQuestions, currentIndex + 1]);
    } else {
      setIncorrectQuestions([...incorrectQuestions, currentIndex + 1]);
    }

    setSelected(option);
  };

  const handleNext = () => {
    setSelected(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSubmit = () => {
    navigate('/login-to-see-score', {
      state: {
        name,
        password,
        score,
        totalQuestions: questions.length,
        correctQuestions,
        incorrectQuestions,
      }
    });
  };

  if (!questions.length) return <p>Loading questions...</p>;

  const currentQ = questions[currentIndex];

  return (
    <div className="quiz-container">
      <h2>Question {currentIndex + 1} of {questions.length}</h2>
      <h4>{currentQ.question}</h4>
      <div className="options">
        {currentQ.options.map((option, idx) => (
          <button
            key={idx}
            className={`option-btn ${selected === option ? (option === currentQ.correctAnswer ? 'correct' : 'wrong') : ''}`}
            onClick={() => handleAnswer(option)}
            disabled={!!selected}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-3">
        {selected && currentIndex < questions.length - 1 && (
          <button className="quiz-next-btn" onClick={handleNext}>Next</button>
        )}

        {selected && currentIndex === questions.length - 1 && (
          <button className="quiz-submit-btn" onClick={handleSubmit}>Submit Quiz</button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;
