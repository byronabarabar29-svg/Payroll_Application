import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const AdminLayout = () => {
  return (
    <div className="min-h-screen pl-72">
      <Sidebar/>  
      <Outlet/>
    </div>
  )
}

export default AdminLayout
