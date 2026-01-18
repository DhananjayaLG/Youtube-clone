import React, { useEffect, useState,useRef } from 'react'
import { formatDistanceToNowStrict } from "date-fns";
import { IoPlayCircleSharp } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { getChannelDetails } from '../api/youtube';

const VideoCard = ({videoId,thumbnail,duration,title,channel,channelId,views,time}) => {
    const [isHovered,setIsHovered]=useState(false)
    const [channelThumbnail,setChannelThumbnail]=useState(null)
    const [loading,setLoading]=useState(true)
    const navigate=useNavigate()
    function formatYouTubeDuration(duration) {
        const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

        const hours = parseInt(match[1] || 0, 10);
        const minutes = parseInt(match[2] || 0, 10);
        const seconds = parseInt(match[3] || 0, 10);

        if (hours > 0) {
            return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
        }
        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    }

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
    <div className="bg-black flex flex-col rounded-lg m-2 transition-normal duration-500 active:bg-gray-600 active:shadow-[inset_0_0_0_1px_#6b7280]  cursor-pointer"
        onMouseEnter={()=>(setIsHovered(true))}
        onMouseLeave={()=>(setIsHovered(false))} 
        onClick={()=>(navigate(`/video/${videoId}`))}
    > 
        <div className='relative'>
            <div className='absolute inset-0 bg-transparent'>
                <div className='text-white text-xs font-semibold absolute bottom-2 right-2 bg-black/70 rounded-sm px-1'>{formatYouTubeDuration(duration||0)}</div>
            </div>
            <img
                src={thumbnail}
                className=' object-cover aspect-video w-full rounded-lg p-1'
            />
            {
                isHovered &&
                <div className='absolute inset-0 bg-black/20 z-10 w-full h-full flex items-center justify-center'>
                    <IoPlayCircleSharp size={60} color='white' className='opacity-45'/>
                </div>
            }
        
        </div>
        <div className='flex gap-5 p-2' >
            <div className='min-w-10 h-10 bg-black rounded-full'
            onClick={(e)=>{
                e.stopPropagation()
                navigate(`/channel/${channelId}`)
            }}>
                {!loading && 
                <img
                    src={channelThumbnail}
                    className='object-cover h-10 w-10 rounded-full'
                />}
            </div>
            
            <div className='flex flex-col'>
                <p className='text-white font-semibold'>{title}</p>
                <p className='text-gray-400 text-sm font-semibold hover:text-white'
                    onClick={(e)=>{
                    e.stopPropagation()
                    navigate(`/channel/${channelId}`)
                }}>{channel}</p>
                <p className='text-gray-400 text-sm font-semibold'>{formatViews(views)} • {formatDistanceToNowStrict(new Date(time))} ago</p>
                    
            </div>
        </div>
    </div>
  )
}

export default VideoCard

// completed Video card for local videos
// import React, { useEffect, useState,useRef } from 'react'
// import { PiSpeakerHigh, PiSpeakerSlash } from 'react-icons/pi'

// const VideoCard = ({thumbnail,videoUrl,title,channel,views,time}) => {
//     const [isHovered,setIsHovered]=useState(false)
//     const videoRef=useRef(null)
//     const [currentProgress,setCurrentProgress]=useState(0)
//     const [duration,setDuration]=useState(0)
//     const [isMuted,setIsMuted]=useState(true)
//     const [isActive,setIsActive]=useState(false)
//     const [showTooltip,setShowTooltip]=useState(false)

//     useEffect(()=>{
//         const video=videoRef.current
//         if(!video) return;

//         const handleProgress=()=>{
//             setCurrentProgress((video.currentTime/video.duration)*100)
//         }
//         const handleDuration=()=>{
//             setDuration(video.duration)
//         }

//         video.addEventListener("timeupdate", handleProgress);
//         video.addEventListener("loadedmetadata", handleDuration);


//         return()=>{
//             video.removeEventListener("timeupdate", handleProgress);
//             video.removeEventListener("loadedmetadata", handleDuration);
//         }

//     },[videoUrl,isHovered])
//     const formatTime=(time)=>{
//         const minutes=Math.floor((time%3600)/60)
//         const seconds=Math.floor((time%3600)%60)
//         const hours=Math.floor(time/3600)
//         if (hours>0){
//             return `${hours}:${minutes<10?"0":""}${minutes}:${seconds<10?"0":""}${seconds}`
//         }
//         else if(minutes>0){
//             return `${minutes}:${seconds<10?"0":""}${seconds}`
//         }
//         return `0:${seconds<10?"0":""}${seconds}`
//     }
//   return (
//     <div className={`bg-black flex flex-col rounded-lg m-2 duration-500 cursor-pointer ${isActive ? "bg-gray-600/60 shadow-[inset_0_0_0_1px_#6b7280]" :""}`}
//         onMouseEnter={()=>(setIsHovered(true))}
//         onMouseLeave={()=>(setIsHovered(false))}
        
//     >
//         <div className='relative'>
//             <video
//                 ref={videoRef}
//                 src={videoUrl}
//                 muted={isMuted}
//                 loop
//                 autoPlay
//                 preload='metadata'
//                 className={`aspect-video overflow-hidden rounded-lg hover:rounded-none p-1 ${isHovered?"":"hidden"}`}
//             />
//             <div className='absolute top-5 right-5 bg-black/50 rounded-full p-2 ' onClick={()=>(setIsMuted(!isMuted))}
//             onMouseEnter={()=>{
//                 setTimeout(()=>setShowTooltip(true),500)
//             }}
//             onMouseLeave={()=>(setShowTooltip(false))}>
//                     {isMuted?
//                     <PiSpeakerSlash size={20} color='white'/>
//                     :
//                     <PiSpeakerHigh size={20} color='white'/>
//                     }
//                     { showTooltip &&
//                         <div className='absolute top-9 w-full -right-5 bg-black flex z-20'>
//                             {
//                                 isMuted?
//                                 <div className='text-gray-200 w-14 text-xs p-1 bg-black border-2 border-gray-500'>Unmute</div>
//                                 :
//                                 <div className='text-gray-200 text p-1 text-xs bg-black border-2 border-gray-500'>Mute</div>
//                             }
//                     </div>}
//                 </div>
//         </div>
        
//         {isHovered?
//         <div className='relative'>
//             <div className='absolute inset-0 bg-transparent'>
                
//                 <div className='text-white text-xs font-semibold absolute bottom-2 right-2 bg-black/50 rounded-sm px-1'>{formatTime(videoRef.current?.duration-videoRef.current?.currentTime ||0)}</div>
//                 <div className='bottom-0 absolute h-1 bg-gray-400 w-full'></div>
//                 <div className="bottom-0 absolute h-1  bg-red-600 z-10 transition-all duration-300 ease-linear" style={{width:`${currentProgress}%`}}></div>
//             </div>
            
//         </div>
//         :
//         <div className='relative'>
//             <div className='absolute inset-0 bg-transparent'>
//                 <div className='text-white text-xs font-semibold absolute bottom-2 right-2 bg-black/70 rounded-sm px-1'>{formatTime(duration||0)}</div>
//             </div>
//             <img
//                 src={thumbnail}
//                 className=' object-cover aspect-video rounded-lg p-1'
//             />
        
//         </div>}
//         <div className='flex gap-5 p-2' 
//         onClick={()=>{
//             setIsActive(true)
//             setTimeout(()=>setIsActive(false),250)
//         }}>
//             <img
//                 src={thumbnail}
//                 className='w-10 h-10 rounded-full object-cover'
//             />
//             <div className='flex flex-col'>
//                 <p className='text-white font-semibold'>{title}</p>
//                 <p className='text-gray-400 text-sm font-semibold hover:text-white'>{channel}</p>
//                 <p className='text-gray-400 text-sm font-semibold'>{views} views • 2 hours ago</p>
                    
//             </div>
//         </div>
//     </div>
//   )
// }

// export default VideoCard