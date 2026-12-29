import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'

const Index = () => {
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className="drawer lg:drawer-open">
      <input id='sidebar-drawer' type='checkbox' className='drawer-toggle' />

      <div className='drawer-content flex flex-wrap content-start items-center gap-2 p-6 pb-32'>
        <label htmlFor='sidebar-drawer' className='btn btn-ghost btn-square drawer-button lg:hidden' aria-label='Open menu'>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <h1 className='text-2xl font-bold'>INDEX</h1>
      </div>

      <div className='drawer-side z-10'>
        <label htmlFor='sidebar-drawer' aria-label='Close menu' className='drawer-overlay'></label>
        <Sidebar showSidebar={showSidebar} onToggle={() => setShowSidebar((prev) => !prev)} />
      </div>
    </div>
  )
}

export default Index