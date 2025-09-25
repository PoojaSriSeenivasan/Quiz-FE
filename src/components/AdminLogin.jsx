// components/AdminLogin.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'


const AdminLogin = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (name === 'admin' && password === 'admin123') {
      navigate('/admin/dashboard');
    } else {
     Swal.fire({
  icon: 'warning',
  title: 'Unauthorized!',
  text: 'You are not authorized. Please register as a user.',
  confirmButtonColor: '#ff9900',
});
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-box">
       
        <h2>Admin Login</h2>
        <input
          type="text"
          className="register-input"
          placeholder="Admin Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          className="register-input"
          placeholder="Admin Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="register-button" onClick={handleLogin}>
          Login
        </button>
    
      </div>
    </div>
  );
};

export default AdminLogin;
