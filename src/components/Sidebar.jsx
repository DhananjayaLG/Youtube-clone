import React from 'react'
import useAppStore from '../store/useAppStore'
import { ImHome } from 'react-icons/im'
import { SlHome } from 'react-icons/sl'
import { SiYoutubegaming, SiYoutubeshorts } from 'react-icons/si'
import { useNavigate } from 'react-router-dom'
import SidebarIcon from './SidebarIcon'
import { MdOutlineSubscriptions, MdSubscriptions } from 'react-icons/md'
import { FaCircleUser, FaRegCircleUser } from 'react-icons/fa6'
import { GrHistory } from 'react-icons/gr'
import { PiMusicNoteFill, PiMusicNoteLight } from 'react-icons/pi'
import { BsTrophy, BsTrophyFill } from 'react-icons/bs'
import { IoFlagOutline, IoFlagSharp, IoHelpCircleOutline, IoHelpCircleSharp, IoSettingsOutline, IoSettingsSharp } from 'react-icons/io5'
import { TbMessageReport, TbMessageReportFilled } from 'react-icons/tb'
import '../scrollbar.css'

const Sidebar = () => {
    const {isSidebarOpened,sideBarSelectedOption}=useAppStore()
    console.log(isSidebarOpened)
    console.log(sideBarSelectedOption)
    
  return (
    isSidebarOpened?
    <div className='pt-14 bg-black/95 w-68 transition-transform delay-150 h-screen overflow-y-scroll overflow-x-hidden'>
        <SidebarIcon activeIcon={ImHome} passiveIcon={SlHome} navPath='/' name="Home" option="horizontol"/>
        <SidebarIcon activeIcon={SiYoutubeshorts} passiveIcon={SiYoutubeshorts} navPath='/shorts' name="Shorts" option="horizontol"/>
        <SidebarIcon activeIcon={MdSubscriptions} passiveIcon={MdOutlineSubscriptions} navPath='/subscription' name="Subscription" option="horizontol"/>
        <hr className="border-gray-700 my-2" />
        <SidebarIcon activeIcon={FaCircleUser} passiveIcon={FaRegCircleUser} navPath='/you' name="You" option="horizontol"/> 
        <SidebarIcon activeIcon={GrHistory} passiveIcon={GrHistory} navPath='/history' name="History" option="horizontol"/>
        <hr className="border-gray-700 my-2" />
        <p className='text-white ml-6 text-sm font-semibold'>Sign in to like videos</p>
        <p className='text-white ml-6 text-sm font-semibold'>comment, and subscribe.</p>
        <div className='hover:bg-gray-700 rounded-full ml-6 mt-2 w-26 h-9 mb-4 flex border-1 border-gray-700 items-center justify-center gap-2 transition-normal duration-200 active:bg-blue-300/40 cursor-pointer active:shadow-[inset_0_0_0_1px_#6b7280] '>
            <FaRegCircleUser  size={22} className='text-[#5daafc]'/>
            <p className='text-[#5daafc] font-semibold text-sm'>Sign in</p>
        </div>
        <hr className="border-gray-700 my-2" />
        <p className='text-white ml-6 text-lg font-semibold'>Explore</p>
        <SidebarIcon activeIcon={PiMusicNoteFill} passiveIcon={PiMusicNoteLight} navPath='/music' name="Music" option="horizontol"/>
        <SidebarIcon activeIcon={SiYoutubegaming} passiveIcon={SiYoutubegaming} navPath='/gaming' name="Gaming" option="horizontol"/>
        <SidebarIcon activeIcon={BsTrophyFill} passiveIcon={BsTrophy} navPath='/sports' name="Sports" option="horizontol"/>
        <hr className="border-gray-700 my-2" />
        <SidebarIcon activeIcon={IoSettingsSharp} passiveIcon={IoSettingsOutline} navPath='/settings' name="Settings" option="horizontol"/>
        <SidebarIcon activeIcon={IoFlagSharp} passiveIcon={IoFlagOutline} navPath='/report' name="Report history" option="horizontol"/>
        <SidebarIcon activeIcon={IoHelpCircleSharp} passiveIcon={IoHelpCircleOutline} navPath='/help' name="Help" option="horizontol"/>
        <SidebarIcon activeIcon={TbMessageReportFilled} passiveIcon={TbMessageReport} navPath='/feedback' name="Send feedback" option="horizontol"/>
        
    </div>
    :
    <div className='pt-18 bg-black/95 w-18 gap-5 transition-transform delay-150 h-screen flex flex-col items-center'>
        <SidebarIcon activeIcon={ImHome} passiveIcon={SlHome} navPath='/' name="Home" option="vertical"/>
        <SidebarIcon activeIcon={SiYoutubeshorts} passiveIcon={SiYoutubeshorts} navPath='/shorts' name="Shorts" option="vertical"/>
        <SidebarIcon activeIcon={MdSubscriptions} passiveIcon={MdOutlineSubscriptions} navPath='/subscription' name="Subscription" option="vertical"/>
        <SidebarIcon activeIcon={FaCircleUser} passiveIcon={FaRegCircleUser} navPath='/you' name="You" option="vertical"/> 
        <SidebarIcon activeIcon={GrHistory} passiveIcon={GrHistory} navPath='/history' name="History" option="vertical"/>
    </div>
  )
}

export default Sidebar