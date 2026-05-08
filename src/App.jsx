import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './pages/home/home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Aboutus from './pages/Aboutus/Aboutus'
import Contactus from './pages/Contactus/Contactus'
import Myaccount from './pages/Myaccount/Myaccount'
import Menu from './pages/Menu/Menu'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import MenuDetails from './pages/Menu/MenuDetails'
import Cart from './pages/Cart/Cart'
import Dashboard from './pages/Myaccount/Dashboard'

function App() {
  return (
    <>
    <Provider store={store}>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about-us' element={<Aboutus/>}/>
      <Route path='/contact-us' element={<Contactus/>}/>
      <Route path='/my-account' element={<Myaccount/>}/>
      <Route path='/menu' element={<Menu/>} />
      <Route path='/menu/:id' element={<MenuDetails/>} />
      <Route path='/cart' element={<Cart/>} />
      <Route path="/" element={<Myaccount />} />
      <Route path="/account" element={<Myaccount />} />
      <Route path="/dashboard" element={<Dashboard />} />
     </Routes>
    </BrowserRouter>
    </Provider>
    </>
  )
}

export default App
