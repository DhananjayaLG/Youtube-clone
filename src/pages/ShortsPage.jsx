import React, { useEffect } from 'react'
import useAppStore from '../store/useAppStore'
import Sidebar from '../components/Sidebar'

const ShortsPage = () => {
    const {setSideBarSelectedOption,sideBarSelectedOption}=useAppStore()
    useEffect(()=>{
        setSideBarSelectedOption("Shorts")
    },[])
  return (
    <div>
        <Sidebar/>
    </div>
  )
}

export default ShortsPage