import React from 'react'
import Navbar from './../components/Navbar.jsx'
import Footer from './../components/Footer.jsx'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div>  

      <div>
        <Navbar/>
      </div>

      <Outlet/>

      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default RootLayout
