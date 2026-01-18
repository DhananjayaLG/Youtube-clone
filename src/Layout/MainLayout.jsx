import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <>  <div className='fixed z-20'>
            <Navbar/>
        </div>
        
        <main className=''>
            <Outlet/>
        </main>
    </>
  )
}

export default MainLayout