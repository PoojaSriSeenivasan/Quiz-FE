import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/Model.css'; // Make sure this CSS file exists

const DifficultyScreen = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { category } = state || {};

  const handleDifficultySelect = (difficulty) => {
    navigate('/quiz', { state: { category, difficulty } });
  };

  return (
    <div className="difficulty-modal d-flex justify-content-center align-items-center vh-100">
      <div className="modal-content text-center">
        <h2>Choose Difficulty for {category}</h2>
        <div className="d-flex flex-column gap-3 mt-4">
          {['easy', 'medium', 'hard'].map((level) => (
            <button
              key={level}
              className={`difficulty-btn ${level}`}
              onClick={() => handleDifficultySelect(level)}
            >
              {level.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DifficultyScreen;
