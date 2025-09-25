import React from 'react'
import Map from './Map'
import { FaPhoneVolume } from "react-icons/fa6"
import { GrInstagram } from "react-icons/gr"
import { PiLinkedinLogoBold } from "react-icons/pi"
import { IoMailOpenOutline } from "react-icons/io5"
import Whatsapp from "../assets/Pics/Whatsapp1.jpg"
import email from '../assets/Pics/email.jpg'


const Contact = () => {
  return (
    <div>
      <div className="container">
       <div className="row" >
        <div className="col-md-12">
          <h3 style={{textAlign:'center',color:'orange'}}>Contact Us</h3>
          <p style={{color:'black'}}>Whether you're a customer interested in our meal delivery services, 
          a home chef looking to join our team, or a business seeking our corporate catering services,
           we're here to help. Fill out the contact form with your details,<br/> and a member of our team will respond to you as soon as possible.</p>
        </div>
        </div>
        <div className="row"style={{justifyContent:'center'}}>
          <div className="col-md-3">
            <div className="card" style={{ width:'250px', border:'none',borderRadius:'45px',height:'250px'}}>
              <div className="card-body" style={{borderRadius:'45px'}}>
            <Map/>
            </div>
           </div> 
          </div>
          <div className="col-md-3">
            <div className="card" style={{ width:'250px',borderRadius:'45px',height:'250px'}}>
              <div className="card-body"style={{borderRadius:'45px'}}>
                <img src={Whatsapp} style={{width:'90px', backgroundColor:'white'}}/><br/><br/>
                <p style={{fontWeight:'bold',fontSize:'20px'}}>Call or WhatsApp</p>
                <p>+9876543210</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card"style={{ width:'250px',borderRadius:'45px',height:'250px'}}>
              <div className="card-body"style={{borderRadius:'45px'}}>
                <img src={email} style={{width:'110px', backgroundColor:'white'}}/>
                <p style={{fontWeight:'bold',fontSize:'20px'}}>Email</p>
                <a href="mailto:poojaspoojasri900@gmail.com" style={{textDecoration:'none', color:'black'}}>srispooja83@gmail</a>
              </div>
            </div>
          </div>
        </div>
      </div><br/>
      <footer style={{backgroundColor:'orange'}}>
              <div className="container fluid">
            <div className="row" >
              <div className="col-md-12">          
                <p style={{color:'white', textAlign:'center'}}><FaPhoneVolume />&nbsp;+9876543210&nbsp;&nbsp;<GrInstagram />&nbsp;&nbsp;<PiLinkedinLogoBold />&nbsp;&nbsp;<IoMailOpenOutline /></p>
                <p style={{color:'white',textAlign:'center'}}>COPYRIGHT 2019 © EASY DINE SERVICES. ALL RIGHTS RESERVED.</p>
              
              </div>
            </div>
            </div>
          </footer>
    </div>
  )
}

export default Contact
