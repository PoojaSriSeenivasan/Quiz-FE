import React from 'react'
import { useNavigate } from 'react-router-dom';
import '../css/About.css'
import SplashCursor from '../css/SplashCursor'



const About = () => {
  const Navigate=useNavigate();
  return (
    <div>
      <SplashCursor/>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h1 className='atle'>About Us</h1>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <h2 style={{textAlign:'center' ,color:'orange',marginTop:'50px', fontSize:'50px'}}>Welcome to QuizzyKids  </h2>
            <h5 style={{textAlign:'center', fontSize:'30px'}} className='parh'>At BrainBuzz, we believe learning should be fun,<br/> interactive, and exciting.a science explorer,<br/> a logic master, or a gaming genius,<br/> our quizzes are built to <br/>challenge  your mind <br/>and make you<br/> smile.</h5>
            <button  style={{border:'2px solid orange', borderRadius:'20px', marginLeft:'450px', width:'200px' }} onClick={()=>Navigate('/')}>PLAY NOW</button>
          </div>
        </div>
        </div>
        <br/>
    
    </div>
  )
}

export default About
