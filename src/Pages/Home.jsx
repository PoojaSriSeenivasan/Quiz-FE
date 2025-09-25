import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'
import GradientText from '../css/GradientText';
import kidsBanner from '../assets/Pics/Banner.gif'; // use your actual path
import thinkingImg from '../assets/Pics/Banner.gif';       // replace with your actual image paths
import emotionsImg from '../assets/Pics/Banner.gif';
import involvementImg from '../assets/Pics/Banner.gif';
import productivityImg from '../assets/Pics/Banner.gif';

const features = [
  { title: 'Thinking', image: thinkingImg, color: '#ff6699' },
  { title: 'Emotions', image: emotionsImg, color: '#33bbff' },
  { title: 'Involvement', image: involvementImg, color: '#66cc33' },
  { title: 'Productivity', image: productivityImg, color: '#ffcc00' },
];

const Home = () => {
  return (
    <div>
    <div className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Text Section */}
          <div className="col-md-6 text-white text-left">
            <h5 className="subtitle"></h5>
         
<GradientText
  colors={["#ff4040ff", "#ffb340ff", "#ff0f43ff", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class"
  
>
 Quiz Time
</GradientText> 

            <p className="description">
              Preschooler for the apcation testing and enrollment process for public and private schools.
              The city of alo abu mal kita kores vai kintor is best for your childs.
            </p>
            <Link to="/register">
              <button className=" get-started-btn">Get Started Now</button>
            </Link>
          </div>

          {/* Right Image Section */}
          <div className="col-md-6 text-center">
            <img src={kidsBanner} alt="Kids" className="img-fluid kids-image" />
          </div>
        </div>
      </div>
    </div>
     </div>
  );
};

export default Home;
