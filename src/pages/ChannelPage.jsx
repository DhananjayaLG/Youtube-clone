import React, { useEffect,useState } from 'react'
import { useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import useAppStore from '../store/useAppStore'
import { getChannelDetails } from '../api/youtube'
import { formatNumber } from '../utils/customFunctions'

const ChannelPage = () => {
    const {channelId}=useParams()
    const {isSidebarOpened}=useAppStore()
    const [channel,setChannel]=useState(null)
    const [loading,setLoading]=useState(true)
    useEffect(()=>{
        const fetchData=async()=>{
            try {
                const data=await getChannelDetails(channelId)
                setChannel(data)
                console.log(data)
                setLoading(false)
            } catch (error) {
                console.log(error)
            }
            
        }
        fetchData()
    },[])
    return (
        <div className='flex bg-black/95 h-full'>
            <div className='fixed z-10'>
                <Sidebar/>
            </div>
            <div className={`${isSidebarOpened?"pl-68":"pl-18"} mt-16`}>
                {loading?
                <div>

                </div>
                :
                <div className={`${isSidebarOpened?"w-[82vw]":"w-[95vw]"} flex flex-col items-center`}>
                    <div className={`${isSidebarOpened?"w-[79vw] h-[25vh]":"w-[85vw] h-[30vh]"} flex items-center justify-center`}>
                        <img
                        src={channel.brandingSettings?.image?.bannerExternalUrl+"=w1707"}
                        className='w-[100%] h-[95%] object-cover aspect-auto rounded-xl'
                        />
                    </div>
                    <div className={`flex gap-2 ${isSidebarOpened?"w-[79vw]":"w-[85vw]"}`}>
                        <img
                        src={channel.snippet?.thumbnails.medium.url}
                        className='w-40 h-40 rounded-full my-4'
                        />
                        <div className='flex flex-col gap-3 justify-center'>
                            <p className='text-4xl text-white font-bold'>{channel.snippet?.title}</p>
                            <div className='flex gap-2'>
                                <p className='text-white font-bold text-xs'>{channel.snippet?.customUrl}</p>
                                <p className='text-gray-300/60 text-xs font-semibold'>•</p>
                                <p className='text-gray-300/60 text-xs font-semibold'>{formatNumber(channel.statistics?.subscriberCount)} subscribers</p>
                                <p className='text-gray-300/60 text-xs font-semibold'>•</p>
                                <p className='text-gray-300/60 text-xs font-semibold'>{channel.statistics?.videoCount} videos</p>
                            </div>
                            <div className='flex gap-1'>
                                <p className='text-gray-300/60 text-xs font-semibold'>{channel.snippet?.description.slice(0,70)}</p>
                                <p className='text-white text-xs font-semibold'>...more</p>
                            </div>
                            <div className='bg-white hover:bg-gray-100 cursor-pointer active:bg-gray-300 rounded-full w-24 h-9 font-semibold flex items-center justify-center'>
                                Subscribe
                            </div>
                            
                        </div>
                        

                    </div>
                </div>
                }
            </div>
        </div>
    )
}

export default ChannelPage