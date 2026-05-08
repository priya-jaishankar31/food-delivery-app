import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import './Topbar.css'

export default function Topbar() {
  return (
    <>
  
      <div className="topbar">
         <div className="topbar-right">
          <a href='#'>+91 1234567890</a>
        
         <a href='#'><FaFacebook /></a>
         <a href='#'><FaInstagram /></a>
         <a href='#'><FaTwitter /></a>

        </div>
         </div>
     
  
  
    </>
  )
}
