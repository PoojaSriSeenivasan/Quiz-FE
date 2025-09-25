import React, { useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/Result.css';

const ResultScreen = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const {
    userId,
    name,
    score,
    totalQuestions,
    correctQuestions,
    incorrectQuestions,
  } = state || {};

  const percentage = ((score / totalQuestions) * 100).toFixed(0);

  const getEmoji = () => {
    if (percentage >= 90) return '🏅 Excellent!';
    if (percentage >= 75) return '🎉 Great Job!';
    if (percentage >= 50) return '👍 Good Try!';
    return '😅 Keep Practicing!';
  };

  useEffect(() => {
    const saveResult = async () => {
      const alreadySaved = localStorage.getItem('resultSaved');
      const inMemoryFlag = window.resultSavedOnce;

      if (alreadySaved === 'true' || inMemoryFlag) return;

      try {
        if (!userId) {
          console.warn('⚠️ Invalid or missing userId. Result not saved.');
          return;
        }

        const response = await axios.post('http://localhost:5000/api/result', {
          user: userId,
          score,
          totalQuestions,
          correctQuestions,
          incorrectQuestions,
        });

        if (response.status === 201) {
          localStorage.setItem('resultSaved', 'true');
          window.resultSavedOnce = true;
          console.log('✅ Result saved');
        }
      } catch (error) {
        console.error('❌ Error saving result:', error);
      }
    };

    saveResult();
  }, [userId, score, totalQuestions, correctQuestions, incorrectQuestions]);

  return (
    <div className="result-container">
      <h2>Your Result</h2>
      <p className="emoji-feedback">{getEmoji()}</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Score:</strong> {score}</p>
      <p><strong>Total Questions:</strong> {totalQuestions}</p>
      <p><strong>Correct:</strong> {correctQuestions.length}</p>
      <p><strong>Incorrect:</strong> {incorrectQuestions.length}</p>
      <button
        style={{ border: '2px solid orange', borderRadius: '20px', marginLeft: '30px', width: '200px' }}
        onClick={() => {
          localStorage.removeItem('resultSaved'); // Reset for next quiz
          window.resultSavedOnce = false;
          navigate('/category');
        }}
      >
        PLAY AGAIN
      </button>
    </div>
  );
};

export default ResultScreen;
