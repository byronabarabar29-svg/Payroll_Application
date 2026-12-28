import React from 'react'
import { Outlet } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

const hasAuth = true
// SOON WILL HAVE AUTHENTICATION
const App = () => {
  if(hasAuth === false) return <Navigate to="/index" replace/>
  
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default App
