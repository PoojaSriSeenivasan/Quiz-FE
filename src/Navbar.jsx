import React from 'react';
import { NavLink } from 'react-router-dom';
import './css/Navbar.css'

const Navbar = () => {
  return (
    <div>
    <div className="container-fulid">
      <div className="row-12">
        <nav className="custom-navbar">
          <div className="navbar-container">
            <NavLink className="navbar-brand" to="/">QuizTime</NavLink>
            <ul className="navbar-links">
              <li>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} 
                  end
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
   
 
      </div>
      
    </div>
    
</div>
    
  );
};

export default Navbar;
  