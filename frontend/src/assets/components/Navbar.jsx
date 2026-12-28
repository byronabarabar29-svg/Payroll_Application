import React from 'react'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
        <nav className='navbar'>
                  <div className='navbar-start ml-70'>
                    <NavLink to="/">Logo</NavLink>
                  </div>
                <div className='navbar-end gap-10 mr-70'>
                  <NavLink to="/">Home</NavLink>
                  <NavLink to="/">About</NavLink>
                  <NavLink to="/">Login</NavLink>
                  <NavLink to="/">Contact</NavLink>
                </div>

        </nav>
  )
}

export default Navbar
