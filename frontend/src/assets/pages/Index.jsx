import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'

const Index = () => {
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className={`drawer ${showSidebar ? 'lg:drawer-open' : ''}`}>
      <input id='sidebar-drawer' type='checkbox' className='drawer-toggle' />

      <div className='drawer-content p-6'>
        <label htmlFor='sidebar-drawer' className='btn btn-ghost drawer-button lg:hidden' aria-label='Open menu'>
          ☰
        </label>
        <button
          type='button'
          className='btn btn-ghost hidden lg:inline-flex'
          aria-label='Toggle sidebar'
          aria-expanded={showSidebar}
          onClick={() => setShowSidebar(!showSidebar)}
        >
          ☰
        </button>
        <h1 className='text-2xl font-bold'>INDEX</h1>
      </div>

      <div className='drawer-side z-10'>
        <label htmlFor='sidebar-drawer' aria-label='Close menu' className='drawer-overlay'></label>
        <Sidebar />
      </div>
    </div>
  )
}

export default Index