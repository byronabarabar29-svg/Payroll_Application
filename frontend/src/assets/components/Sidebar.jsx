import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { IoLogOutSharp } from "react-icons/io5";



const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null)

  const toggleMenu = (event, menu) => {
    event.preventDefault()
    setOpenMenu((currentMenu) => currentMenu === menu ? null : menu)
  }

  return (
    <div className='fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col overflow-y-auto border-r border-base-300 bg-base-200 p-5'>
        <div className='flex flex-row justify-between border-b border-base-300 p-3'>
          <h1 className=' text-3xl font-bold tracking-tight text-center justify-center self-center'>LOGO</h1>
          <IoLogOutSharp className='self-center items-center' color='red' size={20}/>
      </div>

      <ul className='menu mt-4 w-full gap-2 p-0 text-lg [&_summary]:rounded-lg [&_summary]:px-4 [&_summary]:py-3 [&_summary]:font-semibold [&_a]:rounded-lg [&_a]:px-4 [&_a]:py-2.5 [&_a]:text-base [&_a.active]:bg-primary [&_a.active]:font-medium [&_a.active]:text-primary-content'>
        <summary className='border mb-1 hover:bg-base-300 hover:cursor-pointer active:bg-black active:text-white transition-all' onClick={(event) => toggleMenu(event, 'menu-0')}>Dashboard</summary>
        <li>
          <details open={openMenu === 'menu-1'}>
            <summary className='border mb-1' onClick={(event) => toggleMenu(event, 'menu-1')}>Admin</summary>
            <ul>
            <li><NavLink to='/admin/employees'>Employee List</NavLink></li>
            <li><NavLink to='/menu-1/item-2'>Employee Details</NavLink></li>
            <li><NavLink to='/menu-1/item-3'>Employee Options</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details open={openMenu === 'menu-2'}>
            <summary className='border mb-1' onClick={(event) => toggleMenu(event, 'menu-2')}>Employees</summary>
            <ul>
            <li><NavLink to='/menu-2/item-1'>Item 1</NavLink></li>
            <li><NavLink to='/menu-2/item-2'>Item 2</NavLink></li>
            <li><NavLink to='/menu-2/item-3'>Item 3</NavLink></li>
            <li><NavLink to='/menu-2/item-4'>Item 4</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details open={openMenu === 'menu-3'}>
            <summary className='border mb-1' onClick={(event) => toggleMenu(event, 'menu-3')}>Payroll</summary>
            <ul>
            <li><NavLink to='/menu-3/item-1'>Item 1</NavLink></li>
            <li><NavLink to='/menu-3/item-2'>Item 2</NavLink></li>
            <li><NavLink to='/menu-3/item-3'>Item 3</NavLink></li>
            <li><NavLink to='/menu-3/item-4'>Item 4</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details open={openMenu === 'menu-4'}>
            <summary className='border mb-1' onClick={(event) => toggleMenu(event, 'menu-4')}>Settings</summary>
            <ul>
            <li><NavLink to='/menu-4/item-1'>Item 1</NavLink></li>
            <li><NavLink to='/menu-4/item-2'>Item 2</NavLink></li>
            <li><NavLink to='/menu-4/item-3'>Item 3</NavLink></li>
            <li><NavLink to='/menu-4/item-4'>Item 4</NavLink></li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar