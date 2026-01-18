import React, { useEffect ,useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getChannelDetails, getRelatedVideos, getVideoDetails } from '../api/youtube'
import { SlDislike, SlLike } from 'react-icons/sl'
import { RiDownloadLine, RiShareForwardLine } from 'react-icons/ri'
import { FaRegSave } from 'react-icons/fa'
import { HiDotsHorizontal } from 'react-icons/hi'
import { formatDistanceToNowStrict } from 'date-fns'
import SmallVideoCard from '../components/SmallVideoCard'

const VideoPage = () => {
    const {videoId}=useParams()
    const [video,setVideo]=useState(null)
    const [channel,setChannel]=useState(null)
    const [isVideoLoading,setIsVideoLoading]=useState(true)
    const [isChannelLoading,setIsChannelLoading]=useState(true)
    const [isCommentsLoading,setIsCommentsLoading]=useState(true)
    const [isDescriptionOpen,setIsDescriptionOpen]=useState(false)
    const [relatedVideos,setRelatedVideos]=useState([])
    const navigate=useNavigate()
    function formatDate(isoString) {
        return new Date(isoString).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
        }

    function formatDescription(text) {
        if (!text) return "";

        // Convert URLs to clickable links
        let formatted = text.replace(
            /(https?:\/\/[^\s]+)/g,
            '<a href="$1" target="_blank" class="text-blue-400 hover:underline">$1</a>'
        );

        // Convert hashtags to YouTube search links
        formatted = formatted.replace(
            /#(\w+)/g,
            '<a href="https://www.youtube.com/hashtag/$1" target="_blank" class="text-blue-400 hover:underline">#$1</a>'
        );

        // Preserve line breaks
        formatted = formatted.replace(/\n/g, "<br/>");

        return formatted;
    }

    useEffect(()=>{
        const fetchVideoDetails=async()=>{
           const response= await getVideoDetails(videoId)
           console.log(response)
           setVideo(response)
           setIsVideoLoading(false)
        }
        fetchVideoDetails()
    },[videoId])
    useEffect(()=>{
        if(!isVideoLoading ){
            const fetchChannel=async()=>{
            const response=await getChannelDetails(video.snippet?.channelId)
            console.log(response)
            setChannel(response)
            const rVideos=await getRelatedVideos({videoId:videoId,channelId:video.snippet?.channelId,categoryId:video.snippet?.categoryId,tags:video.snippet?.title})
            setRelatedVideos(rVideos)
            console.log(rVideos)
            setIsChannelLoading(false)
        }
        fetchChannel()}
    },[isVideoLoading,video])
    function formatNumber(number) {
        if (number >= 1_000_000_000_000) {
            return (number / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") + "T" ; // Trillions
        } else if (number >= 1_000_000_000) {
            return (number / 1_000_000_000).toFixed(1).replace(/\.0$/, "")+ "B" ; // Billions
        } else if (number >= 1_000_000) {
            return (number / 1_000_000).toFixed(1).replace(/\.0$/, "")+ "M" ; // Millions
        } else if (number >= 1_000) {
            return (number / 1_000).toFixed(1).replace(/\.0$/, "") + "K"; // Thousands
        } else {
            return number ;
        }
    }
  return (
    <div className='mt-12 w-full bg-black flex overflow-x-hidden overflow-y-scroll'>
        {!isVideoLoading &&
        <div className='flex flex-col w-[68vw]  overflow-x-hidden'>
            <div className='w-full pl-[12vh] pt-6'>
                <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    className='w-[60vw] aspect-video'
                />
                <p className='text-white font-bold text-xl py-3'>{video.snippet?.title}</p>
                {!isChannelLoading &&
                <div className='flex justify-between pr-6'>
                    <div className='flex w-[30vw]'>
                        <div className='min-w-10 h-10 bg-black rounded-full cursor-pointer'
                        onClick={(e)=>{
                            e.stopPropagation()
                            navigate(`/channel/${channel.id}`)
                        }}>
                            <img
                                src={channel.snippet?.thumbnails.default.url}
                                className='object-cover h-10 w-10 rounded-full'
                            />
                        </div>
                        <div className='flex-col justify-center pl-2'>
                            <p className='text-white text-md font-semibold cursor-pointer'
                                onClick={(e)=>{
                                e.stopPropagation()
                                navigate(`/channel/${channel.id}`)
                            }}>{channel.snippet?.title}</p>
                            <p className='text-gray-400 text-xs'>{formatNumber(channel.statistics?.subscriberCount)} subscribers</p>
                        </div>
                        <div className='bg-white ml-5 hover:bg-gray-100 cursor-pointer active:bg-gray-300 rounded-full w-24 h-8 font-semibold flex items-center justify-center p-2'>
                            Subscribe
                        </div>
                    </div>
                    <div className='flex gap-2'>
                        <div className='flex max-w-34 h-8 bg-[#262626] rounded-full'>
                            <div className='pl-1 cursor-pointer hover:bg-gray-700/60 flex gap-1  active:bg-gray-600/80 rounded-l-full w-24 h-full justify-between items-center'>
                                <SlLike size={18} color='white'className='cursor-pointer ml-2'/>
                                <p className='text-white font-semibold text-sm'>{formatNumber(video.statistics?.likeCount)}</p>
                                <hr className='h-6 w-[1px] bg-gray-400'></hr>
                            </div>
                            <div className='cursor-pointer hover:bg-gray-700/60 flex gap-1  active:bg-gray-600/80 rounded-r-full w-10 h-full justify-center items-center'>
                                <SlDislike size={18} color='white'/>
                            </div>   
                        </div>
                        <div className='flex rounded-full h-8 w-22 px-1 text-sm items-center justify-center cursor-pointer bg-[#262626] hover:bg-gray-700/60 gap-1  active:bg-gray-600/80'>
                            <RiShareForwardLine size={22} color='white'/>
                            <p className='text-white font-semibold'>Share</p>
                        </div>
                        <div className='flex rounded-full h-8 w-28 px-1 text-sm items-center justify-center bg-[#262626]'>
                            <RiDownloadLine size={22} color='gray'/>
                            <p className='text-gray-500 font-semibold'>Download</p>
                        </div>
                        <div className='flex rounded-full h-8 w-20 px-1 text-sm items-center justify-center cursor-pointer bg-[#262626] hover:bg-gray-700/60 gap-1  active:bg-gray-600/80'>
                            <FaRegSave size={22} color='white'/>
                            <p className='text-white font-semibold'>Save</p>
                        </div>
                        <div className='flex rounded-full w-8 h-8 items-center justify-center bg-[#262626] cursor-pointer hover:bg-gray-700/60 gap-1  active:bg-gray-600/80'>
                            <HiDotsHorizontal size={20} color='white'/>
                        </div>

                    </div>
                </div>}
            </div>
            <div className={`${isDescriptionOpen?"h-auto":"h-auto hover:bg-indigo-950"}  bg-[#262626] w-[60vw] ml-[12vh] mt-4 rounded-lg`}
            onClick={()=>(setIsDescriptionOpen(true))}>
                <div className='flex gap-4'>
                    <p className='text-white font-semibold pl-2 pt-2'>{formatNumber(video.statistics?.viewCount)} views</p>
                    <p className='text-white font-semibold pt-2'>{isDescriptionOpen? formatDate(video.snippet?.publishedAt):formatDistanceToNowStrict(new Date(video.snippet?.publishedAt))+" ago"}</p>
                </div>
                
                {isDescriptionOpen?
                <div
                    className="text-gray-200 p-2 font-semibold"
                    dangerouslySetInnerHTML={{ __html: formatDescription(video.snippet?.description) }}
                />
                :
                <div
                    className="text-gray-200 p-2 font-semibold"
                    dangerouslySetInnerHTML={{ __html: formatDescription(video.snippet?.description.slice(0,90)+"...more") }}
                />}
                {isDescriptionOpen && 
                <p className="text-white font-semibold ml-2 cursor-pointer w-18" 
                onClick={(e)=>{
                    e.stopPropagation()
                    setIsDescriptionOpen(false)
                }}>Show less</p>}
            </div>
        </div>}
        <div className='flex flex-col w-[32vw]'>
                {relatedVideos.map((video,index)=>(
                <div key={index}>
                    <SmallVideoCard
                        videoId={video.id.videoId||video.id}
                        thumbnail={video.snippet?.thumbnails?.medium?.url}
                        duration={0}
                        title={video.snippet?.title}
                        channel={video.snippet?.channelTitle}
                        channelId={video.snippet?.channelId}
                        views={video.statistics?.viewCount || "N/A"}
                        time={video.snippet?.publishedAt}
                    />
                </div>
            ))}
        </div>
    </div>
  )
}

export default VideoPage