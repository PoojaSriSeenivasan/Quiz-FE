import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/login.css';

const LoginToViewScoreScreen = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState(state?.name || '');
  const [password, setPassword] = useState(state?.password || '');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('/api/users/login', { name, password });

      if (res.status === 200 && res.data.userId) {
        // ✅ Pass userId to result page
        navigate('/result', {
          state: {
            userId: res.data.userId,
            name,
            score: state.score,
            totalQuestions: state.totalQuestions,
            correctQuestions: state.correctQuestions,
            incorrectQuestions: state.incorrectQuestions,
          }
        });
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      setError('Invalid name or password');
    }
  };

  return (
    <div className="login-score-container">
      <div className="login-score-box">
        <h2>Login to View Your Score</h2>
        {error && <p className="error-message">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin} className="btn">
          Login to View Score
        </button>
      </div>
    </div>
  );
};

export default LoginToViewScoreScreen;
