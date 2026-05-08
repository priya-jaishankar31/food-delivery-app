import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Myaccount.css'
import Topbar from '../../components/Topbar/Topbar'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'

export default function Myaccount() {
  const [Username, setUsername] = useState('')
  const [Password, setPassword] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const user = localStorage.getItem("loggedUser")
    if (user) {
      navigate("/dashboard")
    }
  }, [navigate])

  const handleLogin = (e) => {
    e.preventDefault()

    const validUsers = [
      { username: "shyam", password: "shyam123" },
      { username: "priya", password: "priya123" }
    ]

    const user = validUsers.find(
      (u) => u.username === Username && u.password === Password
    )

    if (user) {
      localStorage.setItem("loggedUser", user.username)
      alert("Login Successful ✅")
      navigate("/dashboard") 
    } else {
      alert("Invalid Username or Password ❌")
    }
  }

  return (
    <>
      <Topbar />
      <Navbar />

      <h1 className='myaccount-header'>My Account</h1>

      <div className="myaccount-container">
        <div className="myaccount-content">
          <div className="login-card">
            <h3>Login</h3>

            <form onSubmit={handleLogin}>
              <label>Username or email address *</label>
              <input
                type="text"
                value={Username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <label>Password *</label>
              <input
                type="password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="login-options">
                <div>
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember">Remember Me</label>
                </div>

                <span className="forgot">Forget Password?</span>
              </div>

              <button type="submit" className="login-btn">
                Log In
              </button>
            </form>

          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}