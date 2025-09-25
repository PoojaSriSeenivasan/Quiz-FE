import React, { useState } from 'react';
import location1 from '../assets/Pics/location1.jpg';


function Map() {
  const [location, setLocation] = useState(null);


  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
        },
        (error) => {
          alert(`Error getting location: ${error.message}`);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const openInGoogleMaps = () => {
    if (location) {
      const url = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
      window.open(url, '_blank');
    } else {
      alert("Location not available yet. Please get location first.");
    }
  };

  return (
    <div>
      <div onClick={getLocation}>
         <div className="card" style={{ width:'250px',borderRadius:'45px',height:'250px'}}>
                      <div className="card-body"style={{borderRadius:'45px'}}>
                         <img src={location1} width={100} height={100} alt="Get Location"  style={{marginLeft:'60px',width:'90px', backgroundColor:'white'}}/><br/><br/>
      <input type='button' value={ "Open in Google Maps"} onClick={openInGoogleMaps} disabled={!location} style={{backgroundColor:'white', borderRadius:'30px', color:'black'}}/>
      <p style={{marginRight:'10px'}}>Saravanampatti<br/>&nbsp;&nbsp;
      Coimbatore</p>  
                      </div>
                    </div> 
      </div> 
    </div>
  );
}

export default Map;
