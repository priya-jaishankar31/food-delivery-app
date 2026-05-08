import React from 'react'
import logo from '../../assets/home.png'
import'./Home.css'
import { useNavigate } from 'react-router-dom'
import Topbar from '../../components/Topbar/Topbar'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Card from './card'

export default function Home() {
  const navigate = useNavigate()

  const orderMenuHandler = () => {
      navigate('/menu') 
  }
  return (
    <>
    <Topbar/>
    <Navbar/>
    <div className='home'>
        <img src={logo} alt='home'/>
        <div className='overlay'>
        <div>
          <button className='order-button' onClick={orderMenuHandler}>Order Now</button> 
        </div> 
        </div>
    </div>
    <Card/>
    <Footer/>
    </>
  );
}
