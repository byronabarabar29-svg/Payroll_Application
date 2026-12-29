import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='footer footer-center fixed bottom-0 left-0 w-full bg-base-200 text-base-content/70 gap-3 p-6'>
      <nav className='flex gap-6'>
        <NavLink to="#" className='link link-hover'>About</NavLink>
        <NavLink to="#" className='link link-hover'>Contact</NavLink>
        <NavLink to="#" className='link link-hover'>Privacy</NavLink>
      </nav>
      <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
    </footer>
  )
}

export default Footer