import React, { useState,useEffect, useRef } from 'react'
import youtubeImg from '../assets/youtube.jpg'
import { LuSearch } from 'react-icons/lu'
import { HiBars3 } from 'react-icons/hi2'
import { IoMdMic } from 'react-icons/io'
import { GoPlug, GoPlus } from 'react-icons/go'
import { HiOutlineBell, HiOutlineDotsVertical } from 'react-icons/hi'
import { RxCross1, RxDotsVertical } from 'react-icons/rx'
import { BiDotsVertical } from 'react-icons/bi'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { FaRegCircleUser } from 'react-icons/fa6'
import useAppStore from '../store/useAppStore'
const Navbar = () => {
    const {toggleSidebar}=useAppStore()
    const [isSearchOpened,setIsSearchOpened]=useState(false)
    const searchBarRef=useRef(null)
    const [searchText,setSearchText]=useState("")
    const handleSearchClick=()=>{
        setIsSearchOpened(true)
        console.log(isSearchOpened)
    }
    useEffect(() => {
    function handleClickOutside(event) {
      // If click is outside the menu element, close it
      if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
        setIsSearchOpened(false);
      }
    }

    // Add listener when menu is open
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup when component unmounts
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className='bg-black/95 w-full h-14 p-2 flex fixed top-0 z-20'>
        <div className='flex items-center gap-2' onClick={toggleSidebar}>
            <div className='p-1 hover:bg-[#262626] rounded-full w-9 flex items-center justify-center transition-normal duration-500 active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <HiBars3 color='white' size={28} className='z-10'/>
            </div>
            <img src={youtubeImg} className='w-28 h-6'/>
        </div>
        <div className='flex items-center absolute right-2/7'>
            <div className='relative flex items-center rounded-l-full' ref={searchBarRef}>
                <div className='absolute pl-4'>
                    <LuSearch hidden={!isSearchOpened} color='white'/>
                </div>
                
                <input
                    type='text'
                    placeholder='Search'
                    value={searchText}
                    onChange={(e)=>(setSearchText(e.target.value))}
                    className={`text-white rounded-l-full border-1 outline-0 h-10 ${isSearchOpened? "w-130 pl-13 border-blue-500":"w-120 border-gray-600  pl-3"}`}
                    onClick={handleSearchClick}
                />
                {
                searchText &&
                <div className='w-9 h-9 rounded-full hover:bg-gray-300/30 flex items-center justify-center absolute right-1 transition-normal duration-100 active:bg-gray-600/95 active:shadow-[inset_0_0_0_1px_#6b7280] '
                    onClick={()=>(setSearchText(""))}>
                    <RxCross1 color='white' size={24}/>
                </div>
                }
            </div>
            
            <div className='pl-6 rounded-r-full border-1 border-gray-600 h-10 flex items-center pr-4 bg-[#262626]'>
                <LuSearch color='white' size={24}/>
            </div>
            <div className='ml-3 hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition-normal duration-200 bg-[#262626] active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <IoMdMic color='white' size={20}/>
            </div>
        </div>
        <div className='absolute right-5 flex'>
            {/* <div className='hover:bg-gray-700 rounded-full w-28 h-9 flex  items-center justify-center transition-normal duration-200 bg-[#262626] active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <GoPlus color='white' size={26}/>
                <p className='text-white font-semibold pl-2'>Create</p>
            </div>
            <div className='ml-3 hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition-normal duration-200 active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <HiOutlineBell color='white' size={24}/>
            </div> */}
            <div className='ml-3 hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition-normal duration-200  active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <BsThreeDotsVertical color='white' size={24}/>
            </div>
            <div className='hover:bg-gray-700 rounded-full w-26 h-9 flex border-1 border-gray-700 items-center justify-center gap-2 transition-normal duration-200 active:bg-blue-300/40 cursor-pointer active:shadow-[inset_0_0_0_1px_#6b7280] '>
                <FaRegCircleUser  size={22} className='text-[#5daafc]'/>
                <p className='text-[#5daafc] font-semibold text-sm'>Sign in</p>
            </div>
        </div>
        
        
    </div>
  )
}

export default Navbar