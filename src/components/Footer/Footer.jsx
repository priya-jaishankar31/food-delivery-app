import React from 'react'
import './Footer.css'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section footer-left">
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Shipping Policy</li>
            <li>Refund Policy</li>
            <li>Privacy Policy</li>
            <li>Terms and Conditions</li>
          </ul>

          <button className="rewards-btn">🎁 My Rewards</button>
        </div>

        <div className="footer-section footer-center">
          <div className="logo">
            <img src='https://orders.popskitchen.in/storage/2024/08/Pops-Kitchen-Logo-Final-Variation-02.png'  width={300}/> 
          </div>

          <p>A community driven kitchen.</p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaWhatsapp />
          </div>
        </div>

        <div className="footer-section footer-right">
          <h3>POP'S CRAZY DEALS!</h3>

          <p>
            Admin sometimes gets high on delicious food and might post some
            unbelievable offers here in addition to the regular offers.
          </p>

          <h4>Get flat 30% off on Spending Rs.500 and more.</h4>

          <div className="payments">
            <FaCcVisa />
            <FaCcMastercard />
            <SiGooglepay />
            <FaCcPaypal />
            <FaCcAmex />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Pop's Kitchen. All rights reserved.
      </div>
    </footer>
    </>
  )
}
