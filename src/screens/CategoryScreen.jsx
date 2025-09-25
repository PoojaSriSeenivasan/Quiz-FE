import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/CategoryScreen.css';

// Import category images (replace these with actual unique images if available)
import scienceImg from '../assets/Pics/science.gif';
import mathsImg from '../assets/Pics/Maths.gif';
import logicalImg from '../assets/Pics/logic.gif';
import gameImg from '../assets/Pics/game.gif';

const categories = [
  { name: 'Science', image: scienceImg },
  { name: 'Maths', image: mathsImg },
  { name: 'Logical', image: logicalImg },
  { name: 'Game', image: gameImg },
];

const CategoryScreen = () => {
  const navigate = useNavigate();
  const { state } = useLocation(); // Expects user info from registration/login

  const selectCategory = (category) => {
    navigate('/difficulty', { state: { ...state, category } }); // 🔁 navigate to difficulty selection
  };

  return (
    <div className="category-container">
      <h2 className="category-title" style={{ color: 'orange', textAlign: 'center' }}>
        Choose a Category
      </h2>

      <div className="category-grid">
        {categories.map((cat) => (
          <div
            className="category-card curve-style"
            key={cat.name}
            onClick={() => selectCategory(cat.name.toLowerCase())}
          >
            <div className="blob-container">
              <img src={cat.image} alt={cat.name} className="blob-img" />
            </div>
            <div className="blob-title">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryScreen;
