import React from 'react'
import Topbar from '../../components/Topbar/Topbar'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer' 
import './Dashboard.css'
import { useEffect } from 'react' 
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
     const navigate = useNavigate()
     const loggedUser = localStorage.getItem("loggedUser")
      const handleLogout = () => {
    localStorage.removeItem("loggedUser")
    navigate("/")
  }
   useEffect(() => {
  const user = localStorage.getItem("loggedUser")

  if (!user) {
    navigate("/")
  }
  }, [navigate])
  return (
    <>
    <Topbar/>
    <Navbar/>
    <div className="dashboard-container">
      <div className="dashboard-box">
        
        {/* Left Sidebar */}
        <div className="sidebar">
          <div className="user">
            <div className="avatar"></div>
            <p>Hello,<br />{loggedUser}</p>
          </div>

          <ul>
            <li>ORDERS</li>
            <li>LOYALTY POINTS & REWARDS</li>
            <li>COUPONS</li>
            <li>ADDRESSES</li>
            <li>ACCOUNT DETAILS</li>
            <li className="logout" onClick = {handleLogout}>LOG OUT</li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="content">
          <p>
            From your account dashboard you can view your recent orders,
            manage your shipping and billing addresses, and edit your password
            and account details.
          </p>
        </div>

      </div>
    </div>
    <Footer/>
    </>
  )
}
