import React from 'react'
import Topbar from '../../components/Topbar/Topbar'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import './Aboutus.css'

export default function Aboutus() {
  return (
    <>
    <Topbar/>
    <Navbar/>
    
        <h1 className="about-title">About Us</h1>
        <div className="about-container">

        <div className="about-content">
          
          {/* LEFT TEXT */}
          <div className="about-text">
            <p>
              At Pop’s Kitchen, we believe food is more than just a meal—it’s a movement. 
              Pop’s Kitchen is a community-powered initiative by the Centre for Social Innovations 
              with a simple yet powerful idea.
            </p>

            <p className="quote">
              “Every meal you order helps feed someone who needs it.”
            </p>

            <p>
              We combine quality, home-style food delivery with a deep-rooted commitment 
              to social impact—tackling hunger, creating dignified employment, and uplifting 
              communities through food.
            </p>

            <h3>What we do?</h3>

            <ul className="about-list">
              <li>
                🍲 <strong>Meal-for-Meal Program</strong>
                <p>
                  Every time you order, we donate a nutritious meal to someone in need.
                </p>
              </li>

              <li>
                👨‍🍳 <strong>Chef Training Program</strong>
                <p>
                  Training individuals to build careers in the food industry.
                </p>
              </li>
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="about-image">
            <img
              src="\src\assets\about-us.jpg"
              alt="food"
            />
          </div>

        </div>
      </div>
    <Footer/> 

    </>
    
  )
}
