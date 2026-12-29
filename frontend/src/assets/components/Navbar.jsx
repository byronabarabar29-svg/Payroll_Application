import React from 'react'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='navbar bg-base-100 shadow-sm px-4 md:px-10'>
      <div className='navbar-start'>
        <NavLink to="#" className='text-2xl font-bold text-primary'>Logo</NavLink>
      </div>
      <div className='navbar-center gap-4 md:gap-10 font-medium'>
        <NavLink to="#" className='link link-hover hover:text-primary'>Home</NavLink>
        <NavLink to="#" className='link link-hover hover:text-primary'>About</NavLink>
        <NavLink to="#" className='link link-hover hover:text-primary'>Contact</NavLink>
      </div>
      <div className='navbar-end'>
        <NavLink to="#" className='btn btn-primary btn-sm px-6'>Login</NavLink>
      </div>
    </nav>
  )
}

export default Navbar