import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../css/Register.css'; // <-- Add this import
import Swal from 'sweetalert2'

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const register = async () => {
    try {
      const res = await axios.post('/api/users/register', { name, password });
      navigate('/category', { state: { userId: res.data.userId } });
    } catch (err) {
      Swal.fire({
  icon: 'warning',
  title: 'Unauthorized!',
  text: 'Register filed',
  confirmButtonColor: '#ff9900',
});
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-box">
        <h2>Register to Start the Quiz</h2>
        <input
          type="text"
          className="register-input"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          className="register-input"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="register-button" onClick={register}>
          Register
        </button>
        <br/><br/>
        <button
  className="register-button"
  onClick={() => navigate('/admin-login')}
  style={{ backgroundColor: '#ff9800' }}
>
  Admin Login
</button>

      </div>
    </div>
  );
};

export default RegisterScreen;