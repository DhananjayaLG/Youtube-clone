import React from 'react'
import { useNavigate } from 'react-router-dom'
import useAppStore from '../store/useAppStore'

const SidebarIcon = ({activeIcon:ActiveIcon,passiveIcon:PassiveIcon,navPath,name,option}) => {
  const {sideBarSelectedOption}=useAppStore()
  const navigation=useNavigate()
  return (
    <div className={` hover:bg-gray-700/70 gap-1 rounded-xl  flex items-center active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280] 
      ${option==="vertical"?"flex-col w-16 justify-center h-18":`${sideBarSelectedOption===name ? "bg-gray-700/70 hover:bg-gray-700/90":"hover:bg-gray-700/70"} ${name==="Home"? "mt-5":""} font-semibold w-64 gap-7 pl-4  ml-2 h-11 `}`}
    onClick={()=>(navigation(`${navPath}`))}>
        {sideBarSelectedOption===name ?
        <ActiveIcon size={24} color='white'/>
        :
        <PassiveIcon size={24} color='white'/>
        }
        <p className={`${option==="vertical"?"text-xs":"text-sm"} text-white`}>{`${name}`}</p>
    </div>
  )
}

export default SidebarIcon