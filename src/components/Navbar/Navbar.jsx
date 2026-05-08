import React, { useState } from 'react'
import { FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa'
import logo from '../../assets/Pops-kitchen.png'
import './Navbar.css'
import { useNavigate } from 'react-router-dom'
import { useSelector } from "react-redux"

export default function Navbar({ onSearch }) {

  const navigate = useNavigate()
  const cartItems = useSelector((state) => state.cart.items)

  const [query, setQuery] = useState("")

  const totalQty = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  )

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)
    onSearch && onSearch(value)
  }

  return (
    <>
    <nav className='navbar'>

      {/* LEFT MENU */}
      <ul className='nav-left'>
        <li onClick={() => navigate('/home')}>Home</li>
        <li onClick={() => navigate('/about-us')}>About Us</li>
        <li onClick={() => navigate('/contact-us')}>ContactUs</li>
        <li onClick={() => navigate('/my-account')}>MyAccount</li>
      </ul>

      {/* LOGO */}
      <div className='nav-logo'>
        <img src={logo} alt='Logo' />
      </div>

      {/* RIGHT SIDE */}
      <ul className='nav-right'>

        {/* SEARCH BOX */}
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search food..."
            value={query}
            onChange={handleSearch}
          />
        </div>

        <FaUser onClick={() => navigate('/my-account')} />

        <li className="cart-icon" onClick={() => navigate("/cart")}>
          <FaShoppingCart />
          {totalQty > 0 && (
            <span className="cart-count">{totalQty}</span>
          )}
        </li>

      </ul>
    </nav>
    </>
  )
}