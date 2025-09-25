// App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RegisterScreen from './screens/RegisterScreen';
import QuizScreen from './screens/QuizScreen';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Navbar';
import ResultScreen from './screens/ResultScreen';
import CategoryScreen from './screens/CategoryScreen';
import LoginToviewSocreScreen from './screens/LoginToviewSocreScreen';
import About from './Pages/About';
import Home from './Pages/Home';
import Contact from './Pages/Contact';
import DifficultyScreen from './screens/DifficultyScreen';
import AdminLogin from './components/AdminLogin';

import AdminPanel from './components/AdminPanel';

const App = () => (
  <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/admin-login' element={<AdminLogin/>}/>
      <Route path='/about' element={<About />} />
      <Route path='/admin/dashboard' element={<AdminPanel/>}/>
      <Route path='/register' element={<RegisterScreen />} />
      <Route path='/category' element={<CategoryScreen />} />
      <Route path='/login-to-see-score' element={<LoginToviewSocreScreen />} />
      <Route path="/difficulty" element={<DifficultyScreen/>} />
      <Route path='/quiz' element={<QuizScreen />} />
      <Route path='/result' element={<ResultScreen />} />
    </Routes>
  </>
);

export default App;
