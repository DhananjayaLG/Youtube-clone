import React, { useEffect, useState,useRef } from 'react'
import { formatDistanceToNowStrict } from "date-fns";
import { IoPlayCircleSharp } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { getChannelDetails } from '../api/youtube';

const SmallVideoCard = ({videoId,thumbnail,duration,title,channel,channelId,views,time}) => {
    const [isHovered,setIsHovered]=useState(false)
    const [channelThumbnail,setChannelThumbnail]=useState(null)
    const [loading,setLoading]=useState(true)
    const navigate=useNavigate()
    // function formatYouTubeDuration(duration) {
    //     const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

    //     const hours = parseInt(match[1] || 0, 10);
    //     const minutes = parseInt(match[2] || 0, 10);
    //     const seconds = parseInt(match[3] || 0, 10);

    //     if (hours > 0) {
    //         return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    //     }
    //     return `${minutes}:${String(seconds).padStart(2, "0")}`;
    // }

    function formatViews(views) {
        if (views >= 1_000_000_000_000) {
            return (views / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") + "T views"; // Trillions
        } else if (views >= 1_000_000_000) {
            return (views / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B views"; // Billions
        } else if (views >= 1_000_000) {
            return (views / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M views"; // Millions
        } else if (views >= 1_000) {
            return (views / 1_000).toFixed(1).replace(/\.0$/, "") + "K views"; // Thousands
        } else {
            return views + " views";
        }
    }

    useEffect(()=>{
        const fetchData=async()=>{
            try {
                const data=await getChannelDetails(channelId)
                setChannelThumbnail(data.snippet?.thumbnails.default.url)
                console.log(data)
                setLoading(false)
            } catch (error) {
                console.log(error)
            }
            
        }
        fetchData()
    },[])
    
  return (
    <div className="bg-black flex rounded-lg m-2 transition-normal duration-500 active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280]  cursor-pointer"
        onMouseEnter={()=>(setIsHovered(true))}
        onMouseLeave={()=>(setIsHovered(false))} 
        onClick={()=>{
            console.log(videoId)
            navigate(`/video/${videoId}`)
        }}
    > 
        <div className='relative'>
            <div className='absolute inset-0 bg-transparent'>
                <div className='text-white text-xs font-semibold absolute bottom-2 right-2 bg-black/70 rounded-sm px-1'>{0}</div>
            </div>
            <img
                src={thumbnail}
                className=' object-cover aspect-video min-w-[12vw] w-[12vw] rounded-lg p-1'
            />
            {
                isHovered &&
                <div className='absolute inset-0 bg-black/20 z-10 w-full h-full flex items-center justify-center'>
                    <IoPlayCircleSharp size={60} color='white' className='opacity-45'/>
                </div>
            }
        
        </div>
        <div className='flex gap-5 p-2' >
            
            
            <div className='flex flex-col'>
                <p className='text-white text-sm font-semibold'>{title.slice(0,50)}</p>
                <p className='text-gray-400 text-xs font-semibold hover:text-white'>{channel}</p>
                <p className='text-gray-400 text-xs font-semibold'>{formatViews(views)} • {formatDistanceToNowStrict(new Date(time))} ago</p>
                    
            </div>
        </div>
    </div>
  )
}

export default SmallVideoCard